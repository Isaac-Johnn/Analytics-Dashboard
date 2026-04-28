export async function fetchPosts() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts')

    if (!res.ok) {
      throw new Error(`Failed to fetch posts: ${res.status} ${res.statusText}`)
    }

    const data = await res.json()
    return data
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : 'Failed to fetch posts'
    )
  }
}
