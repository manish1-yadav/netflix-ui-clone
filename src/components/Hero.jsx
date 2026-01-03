import React, { useState, useEffect } from 'react'
import { FaPlay, FaInfoCircle } from 'react-icons/fa'
import './Hero.css'

const featuredMovies = [
  {
    title: "Stranger Things",
    description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
    image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=1920&h=1080&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920&h=1080&fit=crop"
  },
  {
    title: "The Crown",
    description: "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the 20th century.",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&h=1080&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1920&h=1080&fit=crop"
  },
  {
    title: "Dark",
    description: "A missing child sets four families on a frantic hunt for answers as they unearth a mind-bending mystery that spans three generations.",
    image: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=1920&h=1080&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&h=1080&fit=crop"
  }
]

const Hero = ({ onPlay, onInfoClick }) => {
  const [currentMovie, setCurrentMovie] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMovie((prev) => (prev + 1) % featuredMovies.length)
    }, 8000)

    return () => clearInterval(interval)
  }, [])

  const movie = featuredMovies[currentMovie]

  const handlePlay = () => {
    if (onPlay) {
      onPlay(movie)
    } else {
      alert(`Playing: ${movie.title}`)
    }
  }

  const handleInfoClick = () => {
    if (onInfoClick) {
      onInfoClick(movie)
    }
  }

  return (
    <div className="hero">
      <div 
        className="hero-backdrop"
        style={{ backgroundImage: `url(${movie.backdrop})` }}
      >
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-content">
        <h1 className="hero-title">{movie.title}</h1>
        <div className="hero-buttons">
          <button className="hero-button hero-button-play" onClick={handlePlay}>
            <FaPlay /> Play
          </button>
          <button className="hero-button hero-button-info" onClick={handleInfoClick}>
            <FaInfoCircle /> More Info
          </button>
        </div>
        <p className="hero-description">{movie.description}</p>
      </div>
      <div className="hero-fade-bottom"></div>
    </div>
  )
}

export default Hero

