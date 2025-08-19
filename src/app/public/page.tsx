import { getPublicEvents } from "@/action/getPublicEvents";

export default async function PublicPage() {
  const results = await getPublicEvents();
  return (
    <ul>
      {results.map((result, key) => (
        <li key={key}>
          {key}. hits: {result.hits.length}
        </li>
      ))}
    </ul>
  );
}
