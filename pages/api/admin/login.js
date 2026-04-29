export default async function handler(req, res){
  if(req.method !== 'POST'){
    res.setHeader('Allow', ['POST'])
    return res.status(405).end(`Method ${req.method} Not Allowed`)
  }

  try{
    let body = req.body || null
    if(!body){
      // try to parse raw stream safely
      body = await new Promise((resolve, reject)=>{
        let s = ''
        req.on('data', chunk=> s += chunk)
        req.on('end', ()=>{
          if(!s) return resolve({})
          try{ resolve(JSON.parse(s)) }catch(err){ reject(new Error('Invalid JSON')) }
        })
        req.on('error', reject)
      })
    }

    const provided = body?.secret || ''
    const adminSecret = process.env.ADMIN_SECRET || ''
    if(!adminSecret || provided !== adminSecret) return res.status(401).json({ error: 'unauthorized' })

    // set HttpOnly cookie
    const cookie = `admin=1; HttpOnly; Path=/; Max-Age=${60*60}; SameSite=Lax`
    res.setHeader('Set-Cookie', cookie)
    return res.status(200).json({ ok: true })
  }catch(err){
    return res.status(500).json({ error: err.message })
  }
}
