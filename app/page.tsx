'use client'

import { useEffect, useState } from 'react'
import { fetchPosts } from '../lib/api'
import AnalyticsPanel from '../components/AnalyticsPanel'
import PostCard from '../components/PostCard'

type Post = {
  userId: number
  id: number
  title: string
  body: string
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchPosts()
        setPosts(data)
      } catch (err) {
        setError('Failed to load posts')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) {
    return <p className="p-6">Loading dashboard...</p>
  }

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>
  }

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Analytics Dashboard</h1>

      <input
        type="search"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        placeholder="Search posts"
        className="mb-4 w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="mb-6">
        <AnalyticsPanel posts={posts} />
      </div>

      <p className="text-sm text-gray-500 mb-2">
        Showing {filteredPosts.length} results
      </p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.length === 0 ? (
          <p className="text-gray-500">No posts match your search</p>
        ) : (
          filteredPosts.map((post) => (
            <PostCard key={post.id} title={post.title} body={post.body} />
          ))
        )}
      </div>
    </div>
  )
}