import { useMutation } from "@tanstack/react-query";
import { announcementService } from "app/services/announcement";
import { useRevalidator } from "react-router";

export const useAnnouncement = () => {

  const revalidator = useRevalidator();

  const actions = {
    create:
      useMutation({
        mutationFn: async (message: string) => {
          return await announcementService.create(message);
        },
        onSuccess: () => {
          revalidator.revalidate();
        }
      }),
    remove: useMutation({
      mutationFn: async (payload: { value: string; metafieldId: string; messages: string[] }) => {
        const res = await fetch("/app/api/announcement/delete", {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        return res.json();
      },
      onSuccess: () => {
        revalidator.revalidate();
      },
      onError: (e) => {
        console.log("error is: ", e.message)
      }
    })
  }

  return actions;
}
