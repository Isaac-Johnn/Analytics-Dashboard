export default function PostCard({ title, body }) {
  return (
    <article className="rounded-lg border p-4 space-y-2 shadow-sm hover:shadow-md transition">
      <h2 className="font-semibold text-lg">{title}</h2>
      <p className="text-sm text-gray-600">{body}</p>
    </article>
  )
}