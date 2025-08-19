import { getAlgoliaAdminClient } from "@/lib/client/private";
import { AlgoliaEntry } from "@/type/algolia";

export const getPrivateEvents = async () => {
  const client = getAlgoliaAdminClient();
  const hits = [];

  let cursor = undefined;
  let ttl = 3;

  do {
    // @ts-expect-error I don't even know
    const data = await client.browse<AlgoliaEntry>({
      indexName: "prod_toubiz-entries",
      browseParams: {
        cursor: cursor,
      },
    });

    cursor = data.cursor;

    hits.push(data);

    ttl--;
  } while (cursor && ttl > 0);

  return hits;
};
