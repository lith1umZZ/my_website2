import { supabase } from '../../lib/supabaseClient'

function getCookie(cookies, name){
  if(!cookies) return null
  const m = cookies.split(';').map(s=>s.trim()).find(s=>s.startsWith(name+'='))
  return m ? decodeURIComponent(m.split('=')[1]) : null
}

export default async function handler(req, res){
  if(req.method === 'GET'){
    try{
      // list objects in storage bucket 'music'
      const { data, error } = await supabase.storage.from('music').list('uploads')
      if(error) {
        // if in dev, optionally return a sample track for testing
        if(process.env.DEV_SAMPLE_TRACKS === 'true'){
          const sample = [{ id: 'sample-1', title: 'Sample Track', author: 'Demo', publicUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', path: 'uploads/sample-1.mp3' }]
          return res.status(200).json(sample)
        }
        return res.status(500).json({ error: error.message })
      }

      // If no items but DEV_SAMPLE_TRACKS enabled, return sample for local testing
      if(Array.isArray(data) && data.length === 0 && process.env.DEV_SAMPLE_TRACKS === 'true'){
        const sample = [{ id: 'sample-1', title: 'Sample Track', author: 'Demo', publicUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', path: 'uploads/sample-1.mp3' }]
        return res.status(200).json(sample)
      }

      const items = await Promise.all(data.map(async item=>{
        const { publicURL } = supabase.storage.from('music').getPublicUrl(item.name)
        return {
          id: item.id || item.name,
          title: item.name.replace(/^uploads\//, ''),
          author: 'Unknown',
          publicUrl: publicURL,
          path: item.name
        }
      }))

      return res.status(200).json(items)
    }catch(err){
      return res.status(500).json({ error: err.message })
    }
  }

  if(req.method === 'DELETE'){
    const adminSecret = process.env.ADMIN_SECRET || ''
    const provided = req.headers['x-admin-secret'] || ''
    const cookieAdmin = getCookie(req.headers.cookie, 'admin')
    if(!(adminSecret && (provided === adminSecret || cookieAdmin === '1'))){
      return res.status(401).json({ error: 'unauthorized' })
    }

    const id = req.query.id
    if(!id) return res.status(400).json({ error: 'missing id' })
    try{
      // If in dev sample mode and trying to delete sample id, simulate success
      if(process.env.DEV_SAMPLE_TRACKS === 'true' && String(id).startsWith('sample-')){
        return res.status(200).json({ ok: true })
      }
      const { data, error } = await supabase.storage.from('music').remove([`uploads/${id}`])
      if(error) return res.status(500).json({ error: error.message })
      return res.status(200).json({ ok: true })
    }catch(err){
      return res.status(500).json({ error: err.message })
    }
  }

  res.setHeader('Allow', ['GET','DELETE'])
  res.status(405).end(`Method ${req.method} Not Allowed`)
}
