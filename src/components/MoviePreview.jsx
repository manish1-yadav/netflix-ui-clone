import React from 'react'
import { FaPlay, FaPlus, FaThumbsUp, FaChevronDown } from 'react-icons/fa'
import './MoviePreview.css'

const MoviePreview = ({ movie, onPlay, onInfoClick, onAddToList }) => {
  if (!movie) return null

  const handlePlay = (e) => {
    e.stopPropagation()
    if (onPlay) onPlay(movie)
  }

  const handleInfo = (e) => {
    e.stopPropagation()
    if (onInfoClick) onInfoClick(movie)
  }

  const handleAddToList = (e) => {
    e.stopPropagation()
    if (onAddToList) onAddToList(movie)
    else alert(`Added ${movie.title} to My List`)
  }

  const handleLike = (e) => {
    e.stopPropagation()
    alert(`Liked ${movie.title}`)
  }

  return (
    <div className="movie-preview">
      <div className="preview-image-container">
        <img src={movie.backdrop || movie.image} alt={movie.title} className="preview-image" />
      </div>
      <div className="preview-content">
        <div className="preview-buttons">
          <button className="preview-button preview-play" title="Play" onClick={handlePlay}>
            <FaPlay />
          </button>
          <button className="preview-button preview-add" title="Add to My List" onClick={handleAddToList}>
            <FaPlus />
          </button>
          <button className="preview-button preview-like" title="Like" onClick={handleLike}>
            <FaThumbsUp />
          </button>
          <button className="preview-button preview-info" title="More Info" onClick={handleInfo}>
            <FaChevronDown />
          </button>
        </div>
        <div className="preview-info">
          <div className="preview-match">98% Match</div>
          <div className="preview-rating">TV-MA</div>
          <div className="preview-duration">2h 15m</div>
        </div>
        <div className="preview-genres">
          <span>Action</span>
          <span>Thriller</span>
          <span>Drama</span>
        </div>
      </div>
    </div>
  )
}

export default MoviePreview

