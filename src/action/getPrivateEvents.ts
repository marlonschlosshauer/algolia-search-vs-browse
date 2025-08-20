import { getAlgoliaAdminClient } from "@/lib/client/private";
import { AlgoliaEntry } from "@/type/algolia";

export const getPrivateEvents = async () => {
  const client = getAlgoliaAdminClient();
  const hits = [];

  let cursor = undefined;
  let ttl = 3;

  do {
    const data = await client.browse<AlgoliaEntry>({
      indexName: "prod_toubiz-entries",
      browseParams: {
        filters: `type: event AND language:de`,
        cursor: cursor,
      },
    });

    cursor = data.cursor;

    hits.push(data);

    ttl--;
  } while (cursor && ttl > 0);

  return hits;
};
