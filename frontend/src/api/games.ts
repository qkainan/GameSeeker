export type Game = { title: string; tags: string[] }

export async function searchGames(q: string, signal: AbortSignal): Promise<Game[]> {
  const response = await fetch('/api/v1/games?' + new URLSearchParams({ q }), { signal })
  if (!response.ok) throw new Error(String(response.status))
  return response.json()
}
