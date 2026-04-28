export default function AnalyticsPanel({ posts }) {
  if (!posts.length) {
    return (
      <div className="rounded-lg border p-4">
        <p className="text-sm text-gray-500">No analytics data available</p>
      </div>
    )
  }

  const postCountsByUser = posts.reduce((counts, post) => {
    counts[post.userId] = (counts[post.userId] || 0) + 1
    return counts
  }, {})

  const userPostCounts = Object.entries(postCountsByUser).sort(
    ([firstUserId], [secondUserId]) => Number(firstUserId) - Number(secondUserId)
  )

  return (
    <section className="rounded-lg border p-4 space-y-4">
      <div>
        <div className="flex justify-between items-center">
          <h2 className="font-semibold text-lg">Analytics</h2>
          <span className="text-sm text-gray-600">
            Total: {posts.length}
          </span>
        </div>
      </div>

      <ul className="space-y-2">
        {userPostCounts.map(([userId, count]) => (
          <li key={userId} className="flex justify-between rounded border px-3 py-2">
            <span>User {userId}</span>
            <span>{count} posts</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
