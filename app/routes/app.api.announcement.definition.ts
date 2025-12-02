import { authenticate } from "app/shopify.server";
import type { ActionFunctionArgs } from "react-router";

export async function action({ request }: ActionFunctionArgs) {
  const { admin } = await authenticate.admin(request);

  const { message } = await request.json();

  const shopQuery = `#graphql
    query {
      shop {
        id
      }
    }
  `;

  const shopRes = await admin.graphql(shopQuery);
  const shopJson = await shopRes.json();
  const shopId = shopJson.data.shop.id;

  const checkQuery = `#graphql
    query CheckDefinition(
      $ownerType: MetafieldOwnerType!
      $namespace: String!
      $key: String!
    ) {
      metafieldDefinitions(
        ownerType: $ownerType,
        namespace: $namespace,
        key: $key,
        first: 1
      ) {
        nodes { id }
      }
    }
  `;

  const checkRes = await admin.graphql(checkQuery, {
    variables: {
      ownerType: "SHOP",
      namespace: "custom",
      key: "announcement_message",
    },
  });

  const checkJson = await checkRes.json();
  const exists = checkJson.data.metafieldDefinitions.nodes.length > 0;

  if (!exists) {
    const createDefinitionMutation = `#graphql
      mutation CreateMetafieldDefinition($definition: MetafieldDefinitionInput!) {
        metafieldDefinitionCreate(definition: $definition) {
          createdDefinition { id }
          userErrors { field message }
        }
      }
    `;

    const definitionInput = {
      name: "Announcement Message",
      key: "announcement_message",
      namespace: "custom",
      type: "json",
      description: "Store announcement message array",
      ownerType: "SHOP",
    };

    const createRes = await admin.graphql(createDefinitionMutation, {
      variables: { definition: definitionInput },
    });

    await createRes.json();
  }

  const loadQuery = `#graphql
    query LoadAnnouncement($namespace: String!, $first: Int!) {
      shop {
        metafields(namespace: $namespace, first: $first) {
          nodes {
            key
            value
          }
        }
      }
    }
  `;

  const loadRes = await admin.graphql(loadQuery, {
    variables: {
      namespace: "custom",
      first: 10,
    },
  });

  const loadJson = await loadRes.json();
  const currentField = loadJson.data.shop.metafields.nodes.find(
    (m: any) => m.key === "announcement_message"
  );

  let currentArray: string[] = [];

  if (currentField?.value) {
    try {
      currentArray = JSON.parse(currentField.value);
    } catch {
      currentArray = [];
    }
  }

  currentArray.push(message);

  const saveMutation = `#graphql
    mutation SaveAnnouncement($value: String!, $ownerId: ID!) {
      metafieldsSet(
        metafields: [
          {
            ownerId: $ownerId
            namespace: "custom"
            key: "announcement_message"
            type: "json"
            value: $value
          }
        ]
      ) {
        metafields {
          id
          key
          value
        }
        userErrors {
          field
          message
        }
      }
    }
  `;

  const saveRes = await admin.graphql(saveMutation, {
    variables: {
      value: JSON.stringify(currentArray),
      ownerId: shopId,
    },
  });

  const saveJson = await saveRes.json();
  return { data: saveJson.data };
}
