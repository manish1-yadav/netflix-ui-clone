import React, { useRef, useEffect } from 'react'
import { FaBell } from 'react-icons/fa'
import './NotificationsDropdown.css'

const NotificationsDropdown = ({ isOpen, onClose }) => {
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const notifications = [
    { id: 1, title: 'New Episode Available', message: 'Stranger Things Season 5 is now streaming', time: '2 hours ago' },
    { id: 2, title: 'New Release', message: 'The Dark Knight is now available', time: '5 hours ago' },
    { id: 3, title: 'Continue Watching', message: 'You have 3 shows in your continue watching', time: '1 day ago' },
  ]

  return (
    <div className="notifications-dropdown" ref={dropdownRef}>
      <div className="dropdown-arrow-up"></div>
      <div className="notifications-header">
        <h3>Notifications</h3>
        <button className="mark-all-read">Mark all as read</button>
      </div>
      <div className="notifications-list">
        {notifications.length > 0 ? (
          notifications.map((notification) => (
            <div key={notification.id} className="notification-item">
              <div className="notification-icon">
                <FaBell />
              </div>
              <div className="notification-content">
                <div className="notification-title">{notification.title}</div>
                <div className="notification-message">{notification.message}</div>
                <div className="notification-time">{notification.time}</div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-notifications">
            <p>No new notifications</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default NotificationsDropdown

