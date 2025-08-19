import { getPublicEvents } from "@/action/getPublicEvents";

export default async function PublicPage() {
  const results = await getPublicEvents();
  return (
    <ul>
      {results.map((result, key) => (
        <li key={key} className="border-2 border-light-500">
          {key}. hits: {result.hits.length}
          <br />
          <div>
            <p>First three:</p>
            <ul>
              {result.hits
                .slice(0, 3)
                .map((hit) => hit.objectID)
                .map((id, key) => (
                  <li key={key}>{id}</li>
                ))}
            </ul>
          </div>
          <div>
            <p>Last three:</p>
            <ul>
              {result.hits
                .slice(-3)
                .map((hit) => hit.objectID)
                .map((id, key) => (
                  <li key={key}>{id}</li>
                ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  );
}
