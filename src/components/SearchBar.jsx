import React, { useState, useRef, useEffect } from 'react'
import { FaSearch, FaTimes } from 'react-icons/fa'
import './SearchBar.css'

const SearchBar = ({ onClose }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSearch = (query) => {
    setSearchQuery(query)
    // Mock search results
    if (query.length > 0) {
      const mockResults = [
        { id: 1, title: "Stranger Things", type: "TV Show", year: "2016" },
        { id: 2, title: "The Dark Knight", type: "Movie", year: "2008" },
        { id: 3, title: "Inception", type: "Movie", year: "2010" },
        { id: 4, title: "The Crown", type: "TV Show", year: "2016" },
        { id: 5, title: "Interstellar", type: "Movie", year: "2014" },
      ].filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase())
      )
      setSearchResults(mockResults)
    } else {
      setSearchResults([])
    }
  }

  return (
    <div className="search-overlay" onClick={onClose}>
      <div className="search-container" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-wrapper">
          <FaSearch className="search-icon" />
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="Titles, people, genres"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
          />
          {searchQuery && (
            <button 
              className="search-clear"
              onClick={() => {
                setSearchQuery('')
                setSearchResults([])
              }}
            >
              <FaTimes />
            </button>
          )}
        </div>
        {searchResults.length > 0 && (
          <div className="search-results">
            {searchResults.map((result) => (
              <div key={result.id} className="search-result-item">
                <div className="search-result-info">
                  <span className="search-result-title">{result.title}</span>
                  <span className="search-result-meta">{result.type} • {result.year}</span>
                </div>
              </div>
            ))}
          </div>
        )}
        {searchQuery.length > 0 && searchResults.length === 0 && (
          <div className="search-no-results">
            <p>No results found for "{searchQuery}"</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchBar

