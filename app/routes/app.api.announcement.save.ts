import { authenticate } from "app/shopify.server";
import type { ActionFunctionArgs } from "react-router";

export async function action({ request }: ActionFunctionArgs) {
  const { admin } = await authenticate.admin(request);
  const form = await request.formData();
  const message = form.get("message");

  const query = `
    mutation SaveAnnouncement {
      metafieldsSet(
        metafields: [
          {
            ownerId: "gid://shopify/Shop/1"
            namespace: "custom"
            key: "announcement_message"
            type: "single_line_text_field"
            value: "${message}"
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

  const response = await admin.graphql(query);
  const json = await response.json();

  console.log("🔥 Saved value:", json);

  return Response.json(json);
}
