# Frameflow — Full-Stack Image Sharing App

A clean full-stack image-sharing web application where users can upload images with captions and browse them in a responsive card-grid feed.

## Features

- **Drag-and-Drop Image Upload**: Upload images via file picker or drag-and-drop with live image preview, change/remove controls, and file type validation.
- **Captioned Posts**: Write captions up to 300 characters with a live character counter.
- **Responsive Feed**: Displays uploaded posts (newest first) in a 4:3 card grid with skeleton loading placeholders, refresh controls, empty/error states, and broken-image fallbacks.
- **Cloud Media Storage**: Images are uploaded in memory via Multer and stored on ImageKit, with URLs and captions persisted in MongoDB.

## Tech Stack

- **Frontend**: React 19, Vite, React Router, Axios
- **Backend**: Node.js, Express 5, Multer, CORS, dotenv
- **Database & Storage**: MongoDB (Mongoose), ImageKit (`@imagekit/nodejs`)
