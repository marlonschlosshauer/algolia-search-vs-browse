import { algoliasearch } from "algoliasearch";

export const getAlgoliaClient = () =>
  algoliasearch(
    process.env.NEXT_PUBLIC_ALGOLIA_ID ?? "",
    process.env.NEXT_PUBLIC_ALGOLIA_KEY ?? "",
  );
