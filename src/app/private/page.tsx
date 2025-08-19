import { getPrivateEvents } from "@/action/getPrivateEvents";

export default async function PrivatePage() {
  const results = await getPrivateEvents();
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
