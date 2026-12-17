//also wee need npm i cors
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchPosts } from '../api/posts'

const PostCard = ({ post }) => {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <article className="post-card">
      <div className="post-image-wrap">
        {imgFailed || !post.image ? (
          <div className="post-image-fallback">Image unavailable</div>
        ) : (
          <img
            src={post.image}
            alt={post.caption || 'Post image'}
            className="post-image"
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        )}
      </div>
      <div className="post-body">
        <p className="post-caption">{post.caption || 'No caption'}</p>
      </div>
    </article>
  )
}

const Feed = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  const handleRefresh = () => {
    setLoading(true)
    setError('')
    setReloadKey((prev) => prev + 1)
  }

  useEffect(() => {
    const controller = new AbortController()

    fetchPosts(controller.signal)
      .then((fetched) => {
        setPosts([...fetched].reverse())
        setError('')
        setLoading(false)
      })
      .catch((err) => {
        if (axios.isCancel(err)) return
        setError(err instanceof Error ? err.message : 'Unable to fetch posts.')
        setLoading(false)
      })

    return () => controller.abort()
  }, [reloadKey])

  return (
    <section className="feed-section">
      <div className="feed-header">
        <div>
          <h1>Feed</h1>
          <p className="subtitle">
            {loading ? 'Loading recent posts...' : `${posts.length} ${posts.length === 1 ? 'post' : 'posts'} shared`}
          </p>
        </div>

        <div className="feed-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleRefresh}
            disabled={loading}
          >
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
          <Link to="/" className="btn btn-primary">
            + New Post
          </Link>
        </div>
      </div>

      {loading && (
        <div className="feed-grid" aria-busy="true" aria-label="Loading posts">
          {[1, 2, 3].map((item) => (
            <div key={item} className="post-card skeleton-card">
              <div className="skeleton-media" />
              <div className="skeleton-line" />
            </div>
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="state-box" role="alert">
          <h2>Could not load posts</h2>
          <p>{error}</p>
          <button type="button" className="btn btn-primary" onClick={handleRefresh}>
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && posts.length === 0 && (
        <div className="state-box">
          <h2>No posts yet</h2>
          <p>Be the first to share an image and caption.</p>
          <Link to="/" className="btn btn-primary">
            Create First Post
          </Link>
        </div>
      )}

      {!loading && !error && posts.length > 0 && (
        <div className="feed-grid">
          {posts.map((post, index) => (
            <PostCard key={post._id || `${post.image}-${index}`} post={post} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Feed
