(async ()=>{
  try{
    const base = 'http://localhost:3001'
    // login
    let r = await fetch(`${base}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: 'devsecret' })
    })
    console.log('login status', r.status)
    const setCookie = r.headers.get('set-cookie')
    console.log('set-cookie', setCookie)

    // prepare cookie header
    const cookieHeader = setCookie ? setCookie.split(';')[0] : ''

    // delete sample track using cookie
    r = await fetch(`${base}/api/tracks?id=sample-1`, {
      method: 'DELETE',
      headers: { 'Cookie': cookieHeader }
    })
    console.log('delete status', r.status)
    console.log('delete body', await r.text())
  }catch(e){
    console.error('err', e && e.message)
  }
})()
