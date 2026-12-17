import axios from 'axios'

const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '')

const apiClient = axios.create({
  baseURL: API_BASE,
})

function toError(err, fallback) {
  if (axios.isCancel(err)) {
    return err
  }
  if (axios.isAxiosError(err)) {
    const serverMessage = err.response?.data?.message
    const status = err.response?.status
    return new Error(serverMessage || (status ? `${fallback} (HTTP ${status})` : err.message || fallback))
  }
  return err instanceof Error ? err : new Error(fallback)
}

/**
 * Fetch all posts from the backend.
 * @param {AbortSignal} [signal]
 */
export async function fetchPosts(signal) {
  try {
    const { data } = await apiClient.get('/posts', {
      signal,
      headers: { Accept: 'application/json' },
    })
    return Array.isArray(data?.posts) ? data.posts : []
  } catch (err) {
    throw toError(err, 'Failed to load posts')
  }
}

/**
 * Create a new post with an image file and caption.
 * Backend multer expects file field name "img1" and text field "caption".
 * @param {{ image: File, caption: string }} payload
 */
export async function createPost({ image, caption }) {
  const formData = new FormData()
  formData.append('img1', image)
  formData.append('caption', caption.trim())

  try {
    const { data } = await apiClient.post('/create-post', formData)
    return data?.post ?? null
  } catch (err) {
    throw toError(err, 'Failed to create post')
  }
}
