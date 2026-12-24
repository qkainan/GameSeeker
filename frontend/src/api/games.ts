export type Game = {
  id: number
  title: string
  english: string
  platforms: string
  tags: string
  reason: string
  caution: string
}

export async function loadPicks(signal: AbortSignal): Promise<Game[]> {
  const res = await fetch('/api/v1/picks', {signal})
  if (!res.ok) throw new Error(String(res.status))
  return res.json()
}
