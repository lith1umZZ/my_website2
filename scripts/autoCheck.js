(async()=>{
  const base='http://localhost:3001';
  try{
    const resLogin = await fetch(`${base}/api/admin/login`, {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ secret: 'devsecret' })
    });
    console.log('login status', resLogin.status);
    const setCookie = resLogin.headers.get('set-cookie');
    console.log('set-cookie', setCookie);

    const statusNo = await (await fetch(`${base}/api/admin/status`)).json();
    console.log('status (no cookie):', JSON.stringify(statusNo));

    const cookie = setCookie ? setCookie.split(';')[0] : '';
    const headers = cookie ? { 'Cookie': cookie } : {};

    const statusWith = await (await fetch(`${base}/api/admin/status`, { headers })).json();
    console.log('status (with cookie):', JSON.stringify(statusWith));

    const del = await fetch(`${base}/api/tracks?id=sample-1`, { method: 'DELETE', headers });
    console.log('delete status', del.status, 'body', await del.text());

    const logout = await fetch(`${base}/api/admin/logout`, { method: 'POST', headers });
    console.log('logout status', logout.status, 'body', await logout.text());

    const final = await (await fetch(`${base}/api/admin/status`)).json();
    console.log('final status:', JSON.stringify(final));
  }catch(e){
    console.error('error', e);
    process.exitCode = 1;
  }
})();
