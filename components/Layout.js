import Head from 'next/head'
export default function Layout({children}){
  return (
    <div>
      <Head>
        <title>Mohi & Ameen — Our Story</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <header className="bg-white sticky top-0 z-30 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="font-semibold text-lg">Mohi & Ameen</div>
          <nav className="space-x-4 text-sm text-gray-700">
            <a href="#" className="hover:underline">Home</a>
            <a href="#gallery" className="hover:underline">Gallery</a>
            <a href="#letters" className="hover:underline">Letters</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>
      <main className="min-h-screen bg-white">{children}</main>
      <footer className="mt-12 py-6 text-center text-sm text-gray-500">Made with love — edit content in <code>data/posts.json</code></footer>
    </div>
  )
}
