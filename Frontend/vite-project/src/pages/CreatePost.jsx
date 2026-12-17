import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createPost } from '../api/posts'

const CreatePost = () => {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)

  const [imageFile, setImageFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [caption, setCaption] = useState('')
  const [isDragging, setIsDragging] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!previewUrl) return undefined
    return () => URL.revokeObjectURL(previewUrl)
  }, [previewUrl])

  const handleSelectedFile = (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (PNG, JPG, WebP, etc.).')
      return
    }
    setError('')
    setImageFile(file)
    setPreviewUrl(URL.createObjectURL(file))
  }

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]
    handleSelectedFile(file)
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragging(false)
    const file = event.dataTransfer.files?.[0]
    handleSelectedFile(file)
  }

  const handleClearImage = () => {
    setImageFile(null)
    setPreviewUrl('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!imageFile) {
      setError('Please choose an image to upload.')
      return
    }
    if (!caption.trim()) {
      setError('Please enter a caption for your post.')
      return
    }

    setError('')
    setIsSubmitting(true)

    try {
      await createPost({ image: imageFile, caption })
      navigate('/posts')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong while creating the post.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="create-post-section">
      <div className="create-card">
        <div className="create-card-header">
          <h1>Create Post</h1>
          <p className="subtitle">Upload an image and share a caption with the feed.</p>
        </div>

        <form className="create-form" onSubmit={handleSubmit} noValidate>
          <div
            className={`upload-zone${isDragging ? ' dragging' : ''}${previewUrl ? ' has-preview' : ''}`}
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => !previewUrl && fileInputRef.current?.click()}
            role={previewUrl ? undefined : 'button'}
            tabIndex={previewUrl ? undefined : 0}
            onKeyDown={(e) => {
              if (!previewUrl && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault()
                fileInputRef.current?.click()
              }
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              name="img1"
              accept="image/*"
              onChange={handleFileChange}
              className="sr-only-input"
              aria-label="Choose an image file"
            />

            {previewUrl ? (
              <div className="preview-container">
                <img src={previewUrl} alt="Selected upload preview" className="preview-image" />
                <div className="preview-actions">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isSubmitting}
                  >
                    Change image
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={handleClearImage}
                    disabled={isSubmitting}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <div className="upload-placeholder">
                <div className="upload-icon" aria-hidden="true">
                  +
                </div>
                <p className="upload-title">Click to choose an image or drag and drop</p>
                <p className="upload-hint">PNG, JPG, GIF, WebP</p>
              </div>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="caption-input" className="field-label">
              Caption
            </label>
            <textarea
              id="caption-input"
              name="caption"
              rows={3}
              maxLength={300}
              placeholder="Write a caption for your post..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              disabled={isSubmitting}
              required
            />
            <span className="char-count">{caption.length}/300</span>
          </div>

          {error && (
            <div className="alert-error" role="alert">
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-full" disabled={isSubmitting}>
            {isSubmitting ? 'Uploading post...' : 'Publish Post'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default CreatePost
