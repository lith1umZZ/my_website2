import { useEffect, useRef, useState } from 'react'

export default function Player(){
  const [queue, setQueue] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.9)
  const audioRef = useRef(typeof Audio !== 'undefined' ? new Audio() : null)

  useEffect(()=>{
    async function load(){
      try{
        const res = await fetch('/api/tracks')
        const data = await res.json()
        setQueue(data || [])
      }catch(e){/* ignore */}
    }
    load()
  },[])

  useEffect(()=>{
    const audio = audioRef.current
    if(!audio) return
    audio.volume = volume

    function onTime(){
      setProgress(audio.currentTime)
      setDuration(audio.duration || 0)
    }
    function onEnd(){
      handleNext()
    }
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('ended', onEnd)
    return ()=>{
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('ended', onEnd)
    }
  },[volume, currentIndex, queue])

  useEffect(()=>{
    const audio = audioRef.current
    if(!audio) return
    if(queue.length === 0) return
    const track = queue[currentIndex]
    if(!track) return
    if(audio.src !== track.publicUrl){
      audio.src = track.publicUrl
    }
    if(playing) audio.play()
  },[currentIndex, queue, playing])

  function handlePlayPause(){
    const audio = audioRef.current
    if(!audio) return
    if(playing){ audio.pause(); setPlaying(false) }
    else { audio.play(); setPlaying(true) }
  }

  function handleNext(){
    setCurrentIndex(i => (i+1) % Math.max(1, queue.length))
    setPlaying(true)
  }

  function handlePrev(){
    setCurrentIndex(i => (i-1 + queue.length) % Math.max(1, queue.length))
    setPlaying(true)
  }

  function seekTo(ev){
    const audio = audioRef.current
    if(!audio) return
    const rect = ev.currentTarget.getBoundingClientRect()
    const x = ev.clientX - rect.left
    const pct = x / rect.width
    const t = pct * (audio.duration || 0)
    audio.currentTime = t
    setProgress(t)
  }

  return (
    <div className="p-4 rounded-xl bg-gradient-to-br from-[#071228] to-[#021428] shadow-neon-lg">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-[#021428] rounded flex items-center justify-center">🎧</div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-neon font-semibold">{queue[currentIndex]?.title || '未选曲目'}</div>
              <div className="opacity-80 text-sm">{queue[currentIndex]?.author || 'Unknown'}</div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={handlePrev} className="px-3 py-1 bg-[#0b2738] rounded">上一曲</button>
              <button onClick={handlePlayPause} className="px-4 py-2 bg-neon text-black rounded">{playing? '暂停':'播放'}</button>
              <button onClick={handleNext} className="px-3 py-1 bg-[#0b2738] rounded">下一曲</button>
            </div>
          </div>

          <div className="mt-3">
            <div onClick={seekTo} className="h-2 bg-[#021428] rounded cursor-pointer relative">
              <div className="absolute left-0 top-0 h-2 bg-neon rounded" style={{ width: `${duration? (progress/duration*100):0}%` }} />
            </div>
            <div className="flex items-center justify-between text-sm opacity-80 mt-1">
              <div>{new Date((progress||0)*1000).toISOString().substr(14,5)}</div>
              <div>{duration? new Date(duration*1000).toISOString().substr(14,5): '--:--'}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <label className="opacity-80">音量</label>
        <input type="range" min="0" max="1" step="0.01" value={volume} onChange={e=>{ setVolume(parseFloat(e.target.value)); if(audioRef.current) audioRef.current.volume = parseFloat(e.target.value) }} />
      </div>
    </div>
  )
}
