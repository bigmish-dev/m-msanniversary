import Layout from '../components/Layout'
import Hero from '../components/Hero'
import PostCard from '../components/PostCard'
import posts from '../data/posts.json'

export default function Home(){
  return (
    <Layout>
      <Hero title="Ameen & Mohi — 2 Years of Love" subtitle="a digital keepsafe f=of our journey together." image="hero.jpg" />
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid gap-10 md:grid-cols-2">
          {posts.map(p => <PostCard key={p.slug} post={p} />)}
        </div>
      </section>
    </Layout>
  )
}
