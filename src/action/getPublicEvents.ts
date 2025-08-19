import { getAlgoliaClient } from "@/lib/client/public";

export const getPublicEvents = async () => {
  const client = getAlgoliaClient();

  const [first, second, third] = await Promise.all([
    client.searchSingleIndex({
      indexName: "prod_toubiz-entries",
      searchParams: { filters: `type: event`, page: 0, hitsPerPage: 1000 },
    }),
    client.searchSingleIndex({
      indexName: "prod_toubiz-entries",
      searchParams: { filters: `type: event`, page: 1, hitsPerPage: 1000 },
    }),
    client.searchSingleIndex({
      indexName: "prod_toubiz-entries",
      searchParams: { filters: `type: event`, page: 2, hitsPerPage: 1000 },
    }),
  ]);

  return [first, second, third];
};
