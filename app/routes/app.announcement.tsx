import { useAnnouncement } from "app/hooks/useAnnouncement";
import { querySchema } from "app/schema/announcement";
import { authenticate } from "app/shopify.server";
import { LoaderFunctionArgs, useLoaderData } from "react-router";
import { AnnouncementForm, AnnouncementList } from "app/components/announcement";

export async function loader({ request }: LoaderFunctionArgs) {
  const { admin } = await authenticate.admin(request);

  const response = await admin.graphql(querySchema.load, {
    variables: {
      namespace: "custom",
      first: 10,
    },
  });

  const json = await response.json();
  const item = json.data.shop.metafields.nodes.find(
    (m: any) => m.key === "announcement_message"
  );

  let messages: string[] = [];
  if (item?.value) {
    try {
      messages = JSON.parse(item.value);
    } catch { }
  }

  return {
    messages,
    metafieldId: item?.id || null,
  };
}

export default function AnnouncementPage() {
  const { messages } = useLoaderData<{
    messages: string[];
    metafieldId: string;
  }>();

  const { create } = useAnnouncement();

  const handleSubmit = async (message: string) => {
    await create.mutateAsync(message);
  };

  return (
    <s-page heading="Announcement Settings">
      <s-section heading="Storefront Announcement">
        <AnnouncementForm
          onSubmit={handleSubmit}
          isSubmitting={create.isPending}
        />
        <AnnouncementList messages={messages} />
      </s-section>
    </s-page>
  );
}
