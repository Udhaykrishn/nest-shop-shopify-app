export const announcementService = {
    create: async (message: string) => {
        const res = await fetch("/app/api/announcement/definition", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ message }),
        });

        return res.json();
    },
    getAll: async () => {
        const res = await fetch("/app/api/announcement/load", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });
        return res.json();
    }
}