import { useEffect, useState } from 'react'
import TrackList from '../components/TrackList'

export default function Tracks(){
  const [tracks, setTracks] = useState([])

  useEffect(()=>{
    async function load(){
      const res = await fetch('/api/tracks')
      const data = await res.json()
      setTracks(data)
    }
    load()
  },[])

  return (
    <div>
      <h1 className="text-3xl text-neon mb-4">Music Library</h1>
      <p className="opacity-80 mb-6">从 Supabase 存储读取的示例音乐列表。</p>
      <TrackList tracks={tracks} />
    </div>
  )
}
