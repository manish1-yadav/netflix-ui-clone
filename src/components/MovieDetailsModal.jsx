import React, { useEffect } from 'react'
import { FaTimes, FaPlay, FaPlus, FaThumbsUp, FaVolumeMute, FaVolumeUp } from 'react-icons/fa'
import './MovieDetailsModal.css'

const MovieDetailsModal = ({ movie, onClose, onPlay }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [onClose])

  if (!movie) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div 
          className="modal-backdrop"
          style={{ backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.8), rgba(0,0,0,0.9)), url(${movie.backdrop})` }}
        >
          <button className="modal-close" onClick={onClose}>
            <FaTimes />
          </button>
        </div>
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="modal-title">{movie.title}</h1>
            <div className="modal-actions">
              <button className="modal-action-button play-button" onClick={() => {
                onPlay(movie)
                onClose()
              }}>
                <FaPlay /> Play
              </button>
              <button className="modal-action-button icon-button" title="Add to My List">
                <FaPlus />
              </button>
              <button className="modal-action-button icon-button" title="Like">
                <FaThumbsUp />
              </button>
            </div>
          </div>
          <div className="modal-info">
            <div className="modal-match">98% Match</div>
            <div className="modal-year">2023</div>
            <div className="modal-rating">TV-MA</div>
            <div className="modal-duration">2h 15m</div>
          </div>
          <div className="modal-description">
            <p>{movie.description || "A thrilling adventure that will keep you on the edge of your seat. Experience the journey of a lifetime."}</p>
          </div>
          <div className="modal-details">
            <div className="modal-detail-item">
              <span className="detail-label">Cast:</span>
              <span className="detail-value">Actor 1, Actor 2, Actor 3</span>
            </div>
            <div className="modal-detail-item">
              <span className="detail-label">Genres:</span>
              <span className="detail-value">Action, Thriller, Drama</span>
            </div>
            <div className="modal-detail-item">
              <span className="detail-label">This show is:</span>
              <span className="detail-value">Suspenseful, Exciting, Emotional</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetailsModal

