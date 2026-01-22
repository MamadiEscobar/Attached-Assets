import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertClick } from "@shared/routes";

export function useCreateClick() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: InsertClick) => {
      const res = await fetch(api.clicks.create.path, {
        method: api.clicks.create.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        throw new Error('Failed to register click');
      }
      
      return api.clicks.create.responses[201].parse(await res.json());
    },
    // We could invalidate queries here if we were fetching a list,
    // but for this simple app we just return the result to be displayed
    onSuccess: (data) => {
      // Optimistically we could update a list, or just let the UI handle the display of the last click
    }
  });
}
