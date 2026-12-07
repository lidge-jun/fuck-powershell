import { getCases, searchRecord } from "../lib/site";

// Compact index for the home page search box.
export async function GET() {
  const cases = await getCases();
  return new Response(JSON.stringify(cases.map(searchRecord)), { headers: { "content-type": "application/json" } });
}

