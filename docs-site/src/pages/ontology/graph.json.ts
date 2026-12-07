import graph from "../../data/graph.json";

// Slim ontology graph written by scripts/sync-ontology.mjs, served for the explorer page.
export function GET() {
  return new Response(JSON.stringify(graph), { headers: { "content-type": "application/json" } });
}

