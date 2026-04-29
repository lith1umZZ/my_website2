(async ()=>{
  try{
    const r = await fetch("http://localhost:3001/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: "devsecret" })
    })
    console.log('status', r.status)
    console.log('set-cookie', r.headers.get('set-cookie'))
    console.log('text', await r.text())
  }catch(e){
    console.error('err', e && e.message)
  }
})()
