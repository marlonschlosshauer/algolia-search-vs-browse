import { getAlgoliaClient } from "@/lib/client/public";
import { AlgoliaEntry } from "@/type/algolia";

export const getPublicEvents = async () => {
  const client = getAlgoliaClient();

  const [first, second, third] = await Promise.all([
    client.searchSingleIndex<AlgoliaEntry>({
      indexName: "prod_toubiz-entries",
      searchParams: {
        filters: `type: event AND language:de`,
        page: 0,
        hitsPerPage: 1000,
      },
    }),
    client.searchSingleIndex<AlgoliaEntry>({
      indexName: "prod_toubiz-entries",
      searchParams: {
        filters: `type: event AND language:de`,
        page: 1,
        hitsPerPage: 1000,
      },
    }),
    client.searchSingleIndex<AlgoliaEntry>({
      indexName: "prod_toubiz-entries",
      searchParams: {
        filters: `type: event AND language:de`,
        page: 2,
        hitsPerPage: 1000,
      },
    }),
  ]);

  return [first, second, third];
};
