import React, { useState, useEffect, useRef } from 'react'
import { FaSearch, FaBell, FaBars } from 'react-icons/fa'
import SearchBar from './SearchBar'
import ProfileDropdown from './ProfileDropdown'
import NotificationsDropdown from './NotificationsDropdown'
import './Header.css'

const Header = () => {
  const [showBackground, setShowBackground] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const [showProfileDropdown, setShowProfileDropdown] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const profileRef = useRef(null)
  const notificationsRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowBackground(true)
      } else {
        setShowBackground(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleProfileClick = () => {
    setShowProfileDropdown(!showProfileDropdown)
    setShowNotifications(false)
  }

  const handleNotificationsClick = () => {
    setShowNotifications(!showNotifications)
    setShowProfileDropdown(false)
  }

  return (
    <>
      <header className={`header ${showBackground ? 'header-black' : ''}`}>
        <div className="header-content">
          <div className="header-left">
            <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <span className="logo-text">NETFLIX</span>
            </div>
            <nav className="header-nav">
              <a href="#home" className="nav-link active" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Home</a>
              <a href="#tv" className="nav-link" onClick={(e) => e.preventDefault()}>TV Shows</a>
              <a href="#movies" className="nav-link" onClick={(e) => e.preventDefault()}>Movies</a>
              <a href="#new" className="nav-link" onClick={(e) => e.preventDefault()}>New & Popular</a>
              <a href="#list" className="nav-link" onClick={(e) => e.preventDefault()}>My List</a>
            </nav>
          </div>
          <div className="header-right">
            <button 
              className="icon-button" 
              aria-label="Search"
              onClick={() => setShowSearch(true)}
            >
              <FaSearch />
            </button>
            <div className="notifications-wrapper" ref={notificationsRef}>
              <button 
                className="icon-button" 
                aria-label="Notifications"
                onClick={handleNotificationsClick}
              >
                <FaBell />
                {showNotifications && <span className="notification-badge"></span>}
              </button>
              <NotificationsDropdown 
                isOpen={showNotifications} 
                onClose={() => setShowNotifications(false)} 
              />
            </div>
            <div className="profile-menu-wrapper" ref={profileRef}>
              <div className="profile-menu" onClick={handleProfileClick}>
                <div className="profile-avatar">
                  <img src="https://i.pravatar.cc/150?img=12" alt="Profile" />
                </div>
                <div className="profile-dropdown-arrow">
                  <div className="dropdown-arrow"></div>
                </div>
              </div>
              <ProfileDropdown 
                isOpen={showProfileDropdown} 
                onClose={() => setShowProfileDropdown(false)} 
              />
            </div>
            <button 
              className="mobile-menu-button" 
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              aria-label="Menu"
            >
              <FaBars />
            </button>
          </div>
        </div>
        {showMobileMenu && (
          <div className="mobile-menu">
            <a href="#home" className="mobile-nav-link" onClick={(e) => { e.preventDefault(); setShowMobileMenu(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Home</a>
            <a href="#tv" className="mobile-nav-link" onClick={(e) => { e.preventDefault(); setShowMobileMenu(false) }}>TV Shows</a>
            <a href="#movies" className="mobile-nav-link" onClick={(e) => { e.preventDefault(); setShowMobileMenu(false) }}>Movies</a>
            <a href="#new" className="mobile-nav-link" onClick={(e) => { e.preventDefault(); setShowMobileMenu(false) }}>New & Popular</a>
            <a href="#list" className="mobile-nav-link" onClick={(e) => { e.preventDefault(); setShowMobileMenu(false) }}>My List</a>
          </div>
        )}
      </header>
      {showSearch && <SearchBar onClose={() => setShowSearch(false)} />}
    </>
  )
}

export default Header

