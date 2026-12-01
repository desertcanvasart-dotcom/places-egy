import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { projectPageCounts } from "@/lib/project-pages";

/**
 * Slugs of the projects that have their own page right now (offices listed).
 * Light query: only each listing's project + city (~40 KB), cached 5 minutes.
 * Empty until loaded, so links appear once we know the page exists.
 */
export function useProjectPages(): Set<string> {
  const { data } = useQuery<Set<string>>({
    queryKey: ["project-pages"],
    staleTime: 5 * 60_000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from<{ project: string | null; location: string | null }>("listings")
        .select("project,location")
        .eq("is_test", false)
        .eq("property_type", "admin");
      if (error) throw error;
      return new Set(projectPageCounts(data ?? []).keys());
    },
  });
  return data ?? new Set();
}
