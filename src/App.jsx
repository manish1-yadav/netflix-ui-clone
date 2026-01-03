import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import MovieRow from './components/MovieRow'
import Footer from './components/Footer'
import MovieDetailsModal from './components/MovieDetailsModal'
import './App.css'

function App() {
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie)
    setIsModalOpen(true)
  }

  const handlePlay = (movie) => {
    alert(`Now playing: ${movie.title}`)
    // In a real app, this would navigate to the video player
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedMovie(null)
  }

  return (
    <div className="app">
      <Header />
      <Hero 
        onPlay={handlePlay}
        onInfoClick={handleMovieClick}
      />
      <MovieRow 
        title="Trending Now" 
        category="trending" 
        onMovieClick={handleMovieClick}
      />
      <MovieRow 
        title="Top Rated" 
        category="top_rated" 
        onMovieClick={handleMovieClick}
      />
      <MovieRow 
        title="Action Movies" 
        category="action" 
        onMovieClick={handleMovieClick}
      />
      <MovieRow 
        title="Comedy Movies" 
        category="comedy" 
        onMovieClick={handleMovieClick}
      />
      <MovieRow 
        title="Horror Movies" 
        category="horror" 
        onMovieClick={handleMovieClick}
      />
      <MovieRow 
        title="Romance Movies" 
        category="romance" 
        onMovieClick={handleMovieClick}
      />
      <MovieRow 
        title="Documentaries" 
        category="documentary" 
        onMovieClick={handleMovieClick}
      />
      <Footer />
      {isModalOpen && selectedMovie && (
        <MovieDetailsModal
          movie={selectedMovie}
          onClose={handleCloseModal}
          onPlay={handlePlay}
        />
      )}
    </div>
  )
}

export default App

