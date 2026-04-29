import { useState } from 'react'
import { createClient } from '@supabase/supabase-js'

export default function Login(){
  const [email, setEmail] = useState('')

  async function handleMagic(){
    const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
    const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if(!SUPABASE_URL || !SUPABASE_ANON_KEY){
      return alert('Supabase 尚未配置。请在 .env.local 中设置 NEXT_PUBLIC_SUPABASE_URL 与 NEXT_PUBLIC_SUPABASE_ANON_KEY。')
    }
    try{
      const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
      await supabase.auth.signInWithOtp({ email })
      alert('如果已配置，登录链接将发送至该邮箱。')
    }catch(err){
      alert('发起登录时发生错误：' + err.message)
    }
  }

  return (
    <div className="max-w-md">
      <h1 className="text-2xl text-neon mb-4">登录</h1>
      <input className="w-full p-3 rounded bg-[#021428] mb-3" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
      <button className="px-4 py-2 bg-neon text-black rounded" onClick={handleMagic}>发送登录链接</button>
    </div>
  )
}
