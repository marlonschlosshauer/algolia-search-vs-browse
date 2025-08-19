import { searchClient } from "@algolia/client-search";

export const getAlgoliaAdminClient = () =>
  searchClient(
    process.env.NEXT_PUBLIC_ALGOLIA_ID ?? "",
    process.env.ALGOLIA_ADMIN_API_KEY ?? "",
  );
