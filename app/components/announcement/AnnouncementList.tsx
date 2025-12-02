import { Card } from "@shopify/polaris";

interface AnnouncementListProps {
    messages: string[];
}

export function AnnouncementList({ messages }: AnnouncementListProps) {
    return (
        <Card>
            <p>
                <strong>Existing Announcements:</strong>
            </p>

            {messages.length > 0 ? (
                <ul style={{ paddingLeft: "20px", listStyle: "disc" }}>
                    {messages.map((msg, i) => (
                        <li key={i} style={{ marginBottom: "10px" }}>
                            {msg}
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No announcements saved yet.</p>
            )}
        </Card>
    );
}
