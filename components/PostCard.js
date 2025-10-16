import Link from 'next/link'
export default function PostCard({post}){
  return (
    <article className="group">
      <Link href={`/posts/${post.slug}`}>
        <a className="block overflow-hidden rounded-xl">
          <div className="transform group-hover:scale-105 transition duration-500 overflow-hidden rounded-xl">
            <img src={`/images/${post.image}`} alt={post.title} className="w-full h-56 object-cover" />
          </div>
        </a>
      </Link>
      <div className="mt-4">
        <div className="text-sm text-gray-400">{post.date} • {post.category}</div>
        <h3 className="text-2xl font-semibold mt-1">{post.title}</h3>
        <p className="mt-2 text-gray-700">{post.excerpt}</p>
      </div>
    </article>
  )
}
