import type { LoaderFunctionArgs } from "react-router";
import { authenticate } from "../shopify.server";

interface MetafieldValueNode {
  id: string;
  key: string;
  namespace: string;
  value: string | null;
  type: {
    name: string;
  };
}

interface ShopMetafieldsResponse {
  shop: {
    metafields: {
      nodes: MetafieldValueNode[];
    };
  };
}

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { admin } = await authenticate.admin(request);

  const query = `#graphql
    query ReadAnnouncement($namespace: String!, $first: Int!) {
      shop {
        metafields(namespace: $namespace, first: $first) {
          nodes {
            id
            key
            namespace
            value
            type
          }
        }
      }
    }
  `;

  const variables = {
    namespace: "custom",
    first: 10
  };

  const response = await admin.graphql(query, { variables });
  const json = (await response.json()) as { data: ShopMetafieldsResponse };

  const metafields = json.data.shop.metafields.nodes;

  return metafields;
};
