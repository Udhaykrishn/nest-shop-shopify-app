import { authenticate } from "app/shopify.server";
import { ActionFunctionArgs } from "react-router";

export async function action({ request }: ActionFunctionArgs) {
  const { admin } = await authenticate.admin(request);
  const { value, messages } = await request.json();

  const updated = messages.filter((m: string) => m !== value);

  const response = await admin.graphql(
    `#graphql
      mutation MetafieldsSet($metafields: [MetafieldsSetInput!]!) {
        metafieldsSet(metafields: $metafields) {
          metafields {
            key
            namespace
            value
            createdAt
            updatedAt
          }
          userErrors {
            field
            message
            code
          }
        }
      }
    `,
    {
      variables: {
        metafields: [
          {
            key: "announcement_message",
            namespace: "custom",
            ownerId: "gid://shopify/Shop/1",
            type: "json",
            value: JSON.stringify(updated),
          },
        ],
      },
    }
  );

  const json = await response.json();

  console.log("deleted data is: ", json.data);

  return json.data;
}
