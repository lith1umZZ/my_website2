export default function handler(req, res){
  // clear admin cookie
  const cookie = `admin=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax`
  res.setHeader('Set-Cookie', cookie)
  res.status(200).json({ ok: true })
}
