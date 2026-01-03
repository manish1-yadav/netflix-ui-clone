import React, { useState, useRef, useEffect } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import LazyImage from './LazyImage'
import MoviePreview from './MoviePreview'
import './MovieRow.css'

const MovieRow = ({ title, category, onMovieClick }) => {
  const [movies, setMovies] = useState([])
  const [scrollPosition, setScrollPosition] = useState(0)
  const [hoveredMovie, setHoveredMovie] = useState(null)
  const [hoverPosition, setHoverPosition] = useState(null)
  const rowRef = useRef(null)
  const hoverTimeoutRef = useRef(null)

  // Generate mock movie data
  useEffect(() => {
    const generateMovies = () => {
      const movieTitles = [
        "The Dark Knight", "Inception", "Interstellar", "The Matrix", "Pulp Fiction",
        "Fight Club", "Forrest Gump", "The Shawshank Redemption", "Goodfellas", "The Godfather",
        "Avatar", "Titanic", "Jurassic Park", "The Avengers", "Iron Man",
        "Spider-Man", "Batman Begins", "The Prestige", "Memento", "Dunkirk"
      ]
      
      return movieTitles.map((title, index) => ({
        id: index + 1,
        title: title,
        image: `https://picsum.photos/seed/${category}-${index}/300/450`,
        backdrop: `https://picsum.photos/seed/${category}-backdrop-${index}/1920/1080`,
        description: `An epic ${title.toLowerCase()} that will keep you on the edge of your seat.`
      }))
    }

    setMovies(generateMovies())
  }, [category])

  const scroll = (direction) => {
    const container = rowRef.current
    if (!container) return

    const scrollAmount = 600
    const newPosition = direction === 'left' 
      ? scrollPosition - scrollAmount 
      : scrollPosition + scrollAmount

    container.scrollTo({
      left: newPosition,
      behavior: 'smooth'
    })
    setScrollPosition(newPosition)
  }

  const handleScroll = () => {
    if (rowRef.current) {
      setScrollPosition(rowRef.current.scrollLeft)
    }
  }

  const handleMouseEnter = (movie, event) => {
    hoverTimeoutRef.current = setTimeout(() => {
      const rect = event.currentTarget.getBoundingClientRect()
      const containerRect = rowRef.current?.getBoundingClientRect()
      if (containerRect) {
        setHoverPosition({
          left: rect.left - containerRect.left + rect.width / 2,
          top: rect.top - containerRect.top
        })
        setHoveredMovie(movie)
      }
    }, 500)
  }

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
    }
    setHoveredMovie(null)
    setHoverPosition(null)
  }

  const handleMovieClick = (movie) => {
    if (onMovieClick) {
      onMovieClick(movie)
    }
  }

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current)
      }
    }
  }, [])

  return (
    <div className="movie-row">
      <h2 className="row-title">{title}</h2>
      <div className="row-container">
        <button 
          className="scroll-button scroll-left"
          onClick={() => scroll('left')}
          aria-label="Scroll left"
          style={{ display: scrollPosition > 0 ? 'flex' : 'none' }}
        >
          <FaChevronLeft />
        </button>
        <div 
          className="row-posters" 
          ref={rowRef}
          onScroll={handleScroll}
        >
          {movies.map((movie) => (
            <div 
              key={movie.id} 
              className="poster-container"
              onMouseEnter={(e) => handleMouseEnter(movie, e)}
              onMouseLeave={handleMouseLeave}
              onClick={() => handleMovieClick(movie)}
            >
              <LazyImage
                src={movie.image}
                alt={movie.title}
                className="row-poster"
              />
            </div>
          ))}
        </div>
        {hoveredMovie && hoverPosition && (
          <div 
            className="preview-wrapper"
            style={{
              position: 'absolute',
              left: `${hoverPosition.left}px`,
              top: `${hoverPosition.top}px`,
              transform: 'translateX(-50%)',
              zIndex: 200
            }}
          >
            <MoviePreview 
              movie={hoveredMovie} 
              position={hoverPosition}
              onPlay={(movie) => {
                if (onMovieClick) onMovieClick(movie)
              }}
              onInfoClick={onMovieClick}
            />
          </div>
        )}
        <button 
          className="scroll-button scroll-right"
          onClick={() => scroll('right')}
          aria-label="Scroll right"
          style={{ 
            display: rowRef.current && 
            scrollPosition < (rowRef.current.scrollWidth - rowRef.current.clientWidth - 50) 
              ? 'flex' 
              : 'none' 
          }}
        >
          <FaChevronRight />
        </button>
      </div>
    </div>
  )
}

export default MovieRow

