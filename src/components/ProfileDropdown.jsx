import React, { useRef, useEffect } from 'react'
import { FaUser, FaCog, FaSignOutAlt, FaEdit } from 'react-icons/fa'
import './ProfileDropdown.css'

const ProfileDropdown = ({ isOpen, onClose }) => {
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

  const menuItems = [
    { icon: FaEdit, label: 'Manage Profiles', onClick: () => alert('Manage Profiles clicked') },
    { icon: FaUser, label: 'Account', onClick: () => alert('Account clicked') },
    { icon: FaCog, label: 'Settings', onClick: () => alert('Settings clicked') },
    { divider: true },
    { icon: FaSignOutAlt, label: 'Sign Out', onClick: () => alert('Sign Out clicked') },
  ]

  return (
    <div className="profile-dropdown-menu" ref={dropdownRef}>
      <div className="dropdown-arrow-up"></div>
      <div className="dropdown-content">
        {menuItems.map((item, index) => (
          <React.Fragment key={index}>
            {item.divider ? (
              <div className="dropdown-divider"></div>
            ) : (
              <button 
                className="dropdown-item"
                onClick={() => {
                  item.onClick()
                  onClose()
                }}
              >
                <item.icon className="dropdown-icon" />
                <span>{item.label}</span>
              </button>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

export default ProfileDropdown

