import React, { useState, useEffect } from 'react';
import { FiMenu, FiX, FiUser, FiHome, FiGrid, FiStar, FiInfo, FiMail, FiPlusCircle } from 'react-icons/fi';
import Login from './Login';
import SignUp from './SignUp';
import AddProperty from './AddProperty';
import AdminPanel from './Admin/AdminPanel';
import UserProfile from './UserProfile';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showAddProperty, setShowAddProperty] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        setIsLoggedIn(true);
        setIsAdmin(user.is_admin === true);
        console.log('User:', user.name);
        console.log('Is Admin:', user.is_admin);
      } catch (e) {
        console.error('Error:', e);
      }
    } else {
      setIsLoggedIn(false);
      setIsAdmin(false);
    }
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', icon: <FiHome /> },
    { name: 'Properties', href: '#properties', icon: <FiGrid /> },
    { name: 'Features', href: '#features', icon: <FiStar /> },
    { name: 'How It Works', href: '#how-it-works', icon: <FiInfo /> },
    { name: 'Contact', href: '#contact', icon: <FiMail /> },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const handleUserClick = () => {
    if (isLoggedIn) {
      // Show profile instead of logout
      setShowProfile(true);
    } else {
      setShowLogin(true);
    }
    setIsOpen(false);
  };

  // Handle Add Property - Show login if not logged in
  const handleAddPropertyClick = () => {
    console.log('Add Property button clicked');
    const token = localStorage.getItem('token');
    if (!token) {
      // Not logged in - show login modal
      alert('Please login first to add property');
      setShowLogin(true);
    } else {
      // Logged in - show add property modal
      setShowAddProperty(true);
    }
    setIsOpen(false);
  };

  // For ADMIN USERS - Admin Panel
  const handleAdminClick = () => {
    console.log('Admin button clicked');
    setShowAdminPanel(true);
    setIsOpen(false);
  };

  const handleCloseModals = () => {
    setShowLogin(false);
    setShowSignup(false);
    setShowAddProperty(false);
    setShowAdminPanel(false);
    setShowProfile(false);
  };

  const switchToSignup = () => {
    setShowLogin(false);
    setShowSignup(true);
  };

  const switchToLogin = () => {
    setShowSignup(false);
    setShowLogin(true);
  };

  // Handle logout from profile
  const handleLogout = () => {
    const confirmLogout = window.confirm('Do you want to logout?');
    if (confirmLogout) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.reload();
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="nav-container">
            <div className="logo" onClick={() => scrollToSection('#home')}>
              <img src="/logo.png" alt="Logo" className="logo-image" />
            </div>

            <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
              {navLinks.map((link) => (
                <button key={link.name} className="nav-link" onClick={() => scrollToSection(link.href)}>
                  <span className="nav-icon">{link.icon}</span>
                  {link.name}
                </button>
              ))}
            </div>

            <div className="nav-actions">
              {/* Add Property Button - Shows for EVERYONE */}
              <button className="btn-add-property" onClick={handleAddPropertyClick}>
                <FiPlusCircle className="btn-icon" />
                Add Property
              </button>
              
              {/* Admin Button - Only for admin users */}
              {isLoggedIn && isAdmin && (
                <button className="btn-admin" onClick={handleAdminClick}>
                  👑 Admin Panel
                </button>
              )}
              
              <button className="icon-btn user-btn" onClick={handleUserClick} title={isLoggedIn ? "Profile" : "Login"}>
                <FiUser />
              </button>
              
              <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <FiX /> : <FiMenu />}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Login Modal */}
      {showLogin && <Login onClose={handleCloseModals} onSwitchToSignup={switchToSignup} />}

      {/* Sign Up Modal */}
      {showSignup && <SignUp onClose={handleCloseModals} onSwitchToLogin={switchToLogin} />}

      {/* Add Property Modal */}
      {showAddProperty && <AddProperty onClose={handleCloseModals} />}

      {/* Admin Panel Modal */}
      {showAdminPanel && isAdmin && <AdminPanel onClose={handleCloseModals} />}

      {/* User Profile Modal */}
      {showProfile && (
        <UserProfile onClose={handleCloseModals} onLogout={handleLogout} />
      )}
    </>
  );
};

export default Navbar;