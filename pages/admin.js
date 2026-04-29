import { useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'

export default function Admin(){
  const [file, setFile] = useState(null)
  const [loggedIn, setLoggedIn] = useState(false)
  const [secret, setSecret] = useState('')

  useEffect(()=>{
    async function check(){
      const res = await fetch('/api/admin/status')
      const j = await res.json()
      setLoggedIn(!!j.loggedIn)
    }
    check()
  },[])

  async function handleUpload(e){
    e.preventDefault()
    if(!loggedIn) return alert('请先以管理员身份登录后再上传。')
    const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
    const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if(!SUPABASE_URL || !SUPABASE_ANON_KEY) return alert('Supabase 未配置。请在 .env.local 中设置 NEXT_PUBLIC_SUPABASE_URL 与 NEXT_PUBLIC_SUPABASE_ANON_KEY。')
    const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    if(!file) return alert('请选择文件')
    try{
      const { data, error } = await supabase.storage.from('music').upload(`uploads/${file.name}`, file)
      if(error) return alert('Upload error: ' + error.message)
      alert('Uploaded: ' + data.path)
    }catch(err){
      alert('上传失败：' + err.message)
    }
  }

  async function login(){
    if(!secret) return alert('请输入管理员密钥')
    const res = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ secret }) })
    if(res.ok){ setLoggedIn(true); alert('登录成功') }
    else { alert('登录失败：密钥错误') }
  }

  async function logout(){
    const res = await fetch('/api/admin/logout')
    if(res.ok){ setLoggedIn(false); alert('已登出') }
  }

  return (
    <div>
      <h1 className="text-2xl text-neon mb-4">管理员面板（音乐上传/删除）</h1>

      {loggedIn ? (
        <div className="mb-4">
          <div className="mb-2">当前状态：<strong>已登录（管理员）</strong></div>
          <button onClick={logout} className="px-4 py-2 bg-[#ff6b6b] text-black rounded">登出</button>
        </div>
      ) : (
        <div className="mb-4">
          <div className="mb-2">当前状态：<strong>未登录</strong></div>
          <input value={secret} onChange={e=>setSecret(e.target.value)} placeholder="管理员密钥" className="p-2 rounded bg-[#021428] mb-2" />
          <div>
            <button onClick={login} className="px-4 py-2 bg-neon text-black rounded">登录</button>
          </div>
        </div>
      )}

      <form onSubmit={handleUpload} className="space-y-3">
        <input type="file" accept="audio/*" onChange={e=>setFile(e.target.files?.[0]||null)} />
        <button className="px-4 py-2 bg-neon text-black rounded" type="submit">上传</button>
      </form>
      <p className="mt-4 opacity-80">注意：需要在 Supabase 中创建 `music` 存储桶并配置权限。</p>
    </div>
  )
}
