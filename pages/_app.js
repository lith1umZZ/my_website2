import '../styles/globals.css'
import Nav from '../components/Nav'
import RevealProvider from '../components/RevealProvider'

export default function App({ Component, pageProps }) {
  return (
    <div className="min-h-screen bg-deepblue text-white">
      <Nav />
      <main className="container mx-auto px-4 py-8">
        <Component {...pageProps} />
      </main>
      <RevealProvider />
    </div>
  )
}
