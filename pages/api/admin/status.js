export default function handler(req, res){
  // simple check for HttpOnly admin cookie
  const cookie = req.headers.cookie || ''
  const loggedIn = cookie.split(';').map(s=>s.trim()).some(s=>s.startsWith('admin='))
  res.status(200).json({ loggedIn: !!loggedIn })
}
