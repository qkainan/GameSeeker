import { useEffect, useState } from 'react'
import { searchGames, type Game } from '../api/games'

export function GameSearch() {
  const [query, setQuery] = useState('')
  const [games, setGames] = useState<Game[]>([])
  const [status, setStatus] = useState('加载中…')

  useEffect(() => {
    const controller = new AbortController()
    setStatus('加载中…')
    const timer = setTimeout(async () => {
      try {
        const data = await searchGames(query, controller.signal)
        if (controller.signal.aborted) return
        setGames(data)
        setStatus(data.length ? '' : '没有匹配的游戏，试试「合作」')
      } catch {
        if (!controller.signal.aborted) setStatus('无法加载游戏，请检查后端服务')
      }
    }, 200)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query])

  return <main>
    <strong>◈ GameSeeker / 寻游</strong>
    <h1>今天想玩什么？</h1>
    <input aria-label="搜索游戏" placeholder="输入游戏名或标签，如「合作 解谜」"
      maxLength={100} value={query} onChange={e => setQuery(e.target.value)} />
    <p role="status">{status || '示例游戏 · ' + games.length + ' 款'}</p>
    {!status && games.map(game => <article key={game.title}>
      <b>{game.title}</b><span>{game.tags.join(' · ')}</span>
    </article>)}
  </main>
}
