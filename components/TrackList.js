import { useState } from 'react'

export default function TrackList({ tracks=[] }){
  const [current, setCurrent] = useState(null)
  const [audioEl] = useState(typeof Audio !== 'undefined' ? new Audio() : null)

  function play(track){
    if(!audioEl) return
    if(!track.publicUrl) return alert('该曲目无可用播放地址（Supabase 未配置或未公开）')
    if(current?.id === track.id){
      audioEl.pause(); setCurrent(null); return
    }
    try{
      audioEl.src = track.publicUrl
      audioEl.play()
      setCurrent(track)
    }catch(err){
      alert('播放出错：' + err.message)
    }
  }

  async function handleDelete(id){
    if(!confirm('确定删除吗？')) return

    // Try delete directly (cookie or header)
    let res = await fetch('/api/tracks?id='+encodeURIComponent(id), { method: 'DELETE', credentials: 'same-origin' })
    if(res.status === 401){
      const adminKey = prompt('需要管理员权限。请输入管理员密钥以登录：')
      if(!adminKey) return alert('已取消：未提供密钥')
      const login = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ secret: adminKey }), credentials: 'same-origin' })
      if(!login.ok) return alert('登录失败：密钥错误')
      // retry delete (cookie should now be set)
      res = await fetch('/api/tracks?id='+encodeURIComponent(id), { method: 'DELETE', credentials: 'same-origin' })
    }

    const j = await res.json()
    if(res.ok){
      alert('删除成功')
      location.reload()
    } else {
      alert('删除失败: ' + (j?.error || '未知错误'))
    }
  }

  return (
    <div className="space-y-4">
      {tracks.length===0 && <div className="opacity-70">暂无曲目。</div>}
      {tracks.map(t=> (
        <div key={t.id} className="p-4 rounded bg-[#021428] flex items-center justify-between">
          <div>
            <div className="text-neon font-semibold">{t.title}</div>
            <div className="opacity-80 text-sm">{t.author} · {t.duration||'--:--'}</div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={()=>play(t)} className="px-3 py-1 bg-neon text-black rounded">{current?.id===t.id? '暂停':'播放'}</button>
            <button onClick={()=>handleDelete(t.id)} className="px-3 py-1 bg-[#ff4d6d] text-black rounded">删除</button>
          </div>
        </div>
      ))}
    </div>
  )
}
