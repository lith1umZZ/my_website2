import Player from '../components/Player'

export default function Home() {
  return (
    <section>
      <h1 className="text-4xl font-bold mb-4 text-neon">Welcome — Cool Music Site</h1>
      <p className="opacity-80 mb-6">深蓝风格示例主页，带悬停发光效果与平滑滚动。</p>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="p-6 rounded-xl bg-gradient-to-br from-[#08102a] to-[#021428] shadow-neon-lg hover:scale-[1.01] transition-transform reveal">
          <div className="card-accent p-1 rounded">
            <h2 className="text-2xl text-neon mb-2">博客</h2>
            <p className="opacity-80">查看最新文章与动态。</p>
          </div>
        </div>

        <div className="p-6 rounded-xl bg-gradient-to-br from-[#08102a] to-[#021428] shadow-neon-lg reveal">
          <div className="card-accent p-1 rounded">
            <h2 className="text-2xl text-neon mb-2">关于</h2>
            <p className="opacity-80">关于本站与作者简介。</p>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <Player />
      </div>
    </section>
  )
}
