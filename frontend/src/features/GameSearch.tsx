import { useEffect, useRef, useState } from 'react'
import { loadPicks, type Game } from '../api/games'

const moods = ['全部', '放松', '放空', '治愈', '合作', '探索', '发泄', '挑战']
const labels = ['随便逛逛','下班放松','不想动脑','寻求治愈','一起玩','去探索','痛快发泄','来点挑战']
const icons = ['✦','🌿','☁️','🌻','🎮','🏕️','🔥','🏆']
const topics = [
  ['放松','今晚，慢一点','在山顶看风景，或者在田里种点什么。'],
  ['合作','两个人的快乐','一起分工，或是一起闯祸。'],
  ['发泄','把烦恼打散','让节奏和连击带走一天的疲惫。'],
  ['挑战','专注到忘记时间','想给大脑换个频道，试试这些难题。'],
]

function Cover({game}: {game: Game}) {
  const [attempt, retry] = useState(0)
  const host = ['shared.fastly','shared.akamai'][attempt]
  return <div className={'cover tone'+game.id%4}>
    <span>{game.english}</span>
    {host && <img src={'https://'+host+'.steamstatic.com/store_item_assets/steam/apps/'+game.id+'/header.jpg'}
      alt="" loading="lazy" onError={()=>retry(attempt+1)}/>}
  </div>
}

function Detail({game, close, next}: {game: Game; close: ()=>void; next?: ()=>void}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(()=>{dialog.current?.showModal()},[])
  return <dialog ref={dialog} onCancel={close} aria-label={game.title}
    onClick={e=>{if(e.target===dialog.current) close()}}>
    <article>
      <Cover key={game.id} game={game}/>
      <button className="close" onClick={close} aria-label="关闭">×</button>
      <section>
        <small>{game.platforms}　·　{game.tags}</small>
        <h2>{game.title}</h2>
        <strong>为什么推荐</strong><p>{game.reason}</p>
        <strong>玩之前想一想</strong><p>{game.caution}</p>
        <small>编辑示例 · 暂未采集玩家评论。价格和评价请查看商店。手机、主机版本请在对应商店搜索「{game.english}」，以所在地区为准。</small>
        <div className="actions">
          <a className="solid" href={'https://store.steampowered.com/app/'+game.id+'/?l=schinese'} target="_blank" rel="noreferrer">Steam 获取与评价 ↗</a>
          {next && <button onClick={next}>再挑一款</button>}
        </div>
      </section>
    </article>
  </dialog>
}

export function GameSearch() {
  const [games, setGames] = useState<Game[]>([])
  const [failed, setFailed] = useState(false)
  const [reload, retry] = useState(0)
  const [page, setPage] = useState('发现')
  const [query, search] = useState('')
  const [platform, setPlatform] = useState('全部平台')
  const [mood, choose] = useState('全部')
  const [selected, select] = useState<Game>()
  const [offset, rotate] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  useEffect(()=>{
    const abort = new AbortController()
    loadPicks(abort.signal).then(setGames).catch(()=>{if(!abort.signal.aborted)setFailed(true)})
    return ()=>abort.abort()
  },[reload])

  const terms = query.toLowerCase().trim().split(/\s+/)
  const filtered = games.filter(g=>
    (mood==='全部'||g.tags.includes(mood)) &&
    (platform==='全部平台'||g.platforms.includes(platform)) &&
    terms.every(t=>[g.title,g.english,g.tags,g.platforms].join(' ').toLowerCase().includes(t)))
  const home = page==='发现' && !query && mood==='全部' && platform==='全部平台'
  const visible = home ? [...games.slice(offset),...games.slice(0,offset)].slice(0,6) : filtered
  function pick() {
    const pool = filtered.filter(g=>g.id!==selected?.id)
    select(pool[Math.floor(Math.random()*pool.length)])
  }
  function navigate(name: string) {
    setPage(name); search(''); choose('全部'); setPlatform('全部平台'); rotate(0)
    window.scrollTo(0,0)
  }
  function grid(items: Game[]) {
    return <div className="grid">{items.map(g=>
      <button key={g.id} className="card" onClick={()=>select(g)}>
        <Cover game={g}/>
        <div className="meta">
          <b>{g.title}</b><small>{g.platforms}</small>
          <div>{g.tags.split(' ').slice(0,3).map(tag=><span key={tag}>{tag}</span>)}</div>
        </div>
      </button>)}</div>
  }
  return <>
    <header><nav>
      <button className="brand" onClick={()=>navigate('发现')}>
        <svg viewBox="0 0 40 40" width="39" aria-hidden="true"><rect width="40" height="40" rx="13" fill="#247053"/><path d="M8 29 18 12l5 9 4-5 7 13H8" fill="#d6efb8"/><circle cx="28" cy="10" r="4" fill="#ffce70"/></svg>
        寻游 <i>GameSeeker</i>
      </button>
      {['发现','游戏库','专题'].map(name=><button key={name} className={page===name?'active':''} onClick={()=>navigate(name)}>{name}</button>)}
      <button className="random" disabled={!filtered.length} onClick={pick}>⚄　帮我挑一款</button>
    </nav></header>
    <main>
      {page==='发现' && <div className="hero">
        <span>✦　寻游小憩站</span>
        <h1>今天，也辛苦啦。</h1>
        <p>挑一款合心情的游戏，把今晚留给自己。</p>
        <button className="solid" onClick={()=>{navigate('游戏库');input.current?.focus()}}>逛逛游戏库　→</button>
      </div>}
      {page==='专题' ? <h1>按心情选一组</h1> : <>
        <div className="tools">
          <h2>{page==='发现'?'今天想怎么玩？':'游戏库'}</h2>
          <label>⌕<input ref={input} type="search" placeholder="搜索游戏或标签，如 合作 解谜" value={query}
            onChange={e=>search(e.target.value)} aria-label="搜索游戏或标签"/></label>
          <select aria-label="平台" value={platform} onChange={e=>setPlatform(e.target.value)}>
            {['全部平台','PC','手机','主机'].map(p=><option key={p}>{p}</option>)}
          </select>
        </div>
        <div className="moods">{moods.map((m,i)=><button key={m} aria-pressed={mood===m} onClick={()=>choose(m)}>
          {icons[i]}　{labels[i]}</button>)}</div>
      </>}
      {failed ? <p role="alert">目录加载失败，请检查后端服务。<button onClick={()=>{setFailed(false);retry(reload+1)}}>重新加载</button></p> :
        !games.length ? <p>正在打开游戏目录…</p> : <>
          {page!=='专题' && <>
            <div className="row"><h2>{home?'今日精选':'符合条件的游戏'} <small>{home?'编辑推荐':filtered.length+' 款'}</small></h2>
              {home ? <button onClick={()=>rotate((offset+6)%games.length)}>换一批 ↻</button> :
              <button onClick={()=>navigate(page)}>清空筛选</button>}</div>
            {visible.length ? grid(visible) : <p>暂时没有匹配的游戏。试试减少一个关键词，或切换平台。</p>}
          </>}
          {(home||page==='专题') && topics.map(([tag,title,desc])=>{
            const items = games.filter(g=>g.tags.includes(tag))
            return <section key={tag}>
              <div className="row"><h2>{title}</h2><button onClick={()=>{navigate('游戏库');choose(tag)}}>查看全部 →</button></div>
              <p>{desc}</p>{grid(items)}
            </section>
          })}
        </>}
      <footer>寻游 GameSeeker　·　编辑样例库，平台信息以商店为准　·　封面来自 Steam</footer>
    </main>
    {selected && <Detail game={selected} close={()=>select(undefined)} next={filtered.length>1?pick:undefined}/>}
  </>
}
