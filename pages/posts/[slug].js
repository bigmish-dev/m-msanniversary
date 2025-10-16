import {useRouter} from 'next/router'
import Layout from '../../components/Layout'
import posts from '../../data/posts.json'
import Link from 'next/link'

export default function PostPage(){
  const router = useRouter()
  const {slug} = router.query
  const post = posts.find(p => p.slug === slug)
  if(!post) return <Layout><div className="max-w-3xl mx-auto p-12">Loading…</div></Layout>
  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-6 py-12">
        <Link href="/"><a className="text-sm text-gray-500">← Back</a></Link>
        <h1 className="text-4xl font-bold mt-4">{post.title}</h1>
        <div className="text-gray-400 mt-2">{post.date} • {post.category}</div>
        <img src={`/images/${post.image}`} className="w-full rounded-lg mt-6 mb-6 object-cover" />
        <div className="prose max-w-none" dangerouslySetInnerHTML={{__html: post.content}} />
      </div>
    </Layout>
  )
}
