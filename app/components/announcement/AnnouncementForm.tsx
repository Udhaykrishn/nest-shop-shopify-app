import { TextField, Button, Form, FormLayout, Box } from "@shopify/polaris";
import { useState } from "react";
import { z } from "zod";

const announcementSchema = z.object({
    message: z.string().trim().min(5).max(70),
});

interface AnnouncementFormProps {
    onSubmit: (message: string) => Promise<void>;
    isSubmitting: boolean;
}

export function AnnouncementForm({ onSubmit, isSubmitting }: AnnouncementFormProps) {
    const [message, setMessage] = useState("");
    const [error, setError] = useState<string | undefined>();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const result = announcementSchema.safeParse({ message });
        if (!result.success) {
            setError(result.error.issues[0].message);
            return;
        }

        try {
            await onSubmit(message);
            setMessage("");
            setError(undefined);
        } catch (err: any) {
            setError(err?.message || "Failed to save announcement");
        }
    };

    return (
        <Form onSubmit={handleSubmit}>
            <FormLayout>
                <Box maxWidth="400px">
                    <TextField
                        autoComplete="off"
                        label="Announcement Message"
                        value={message}
                        onChange={setMessage}
                        error={error}
                        placeholder="Enter storefront announcement..."
                    />
                </Box>

                <Button submit variant="primary" disabled={isSubmitting}>
                    {isSubmitting ? "Saving..." : "Save Announcement"}
                </Button>
            </FormLayout>
        </Form>
    );
}
