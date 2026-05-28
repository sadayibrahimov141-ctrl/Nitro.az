import React, { useState } from 'react'
import { IoMdSearch } from "react-icons/io";
import logo from '../../shekiller/logo.png'
import '../../css/header.css'
import { IoMenu } from "react-icons/io5";
import { CiLight } from "react-icons/ci";
import { FcLike } from "react-icons/fc";
import { IoMoonOutline } from "react-icons/io5";
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {
  const { favorites } = useSelector((store) => store.car);
  const [theme, setTheme] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false) 
  const navigate = useNavigate()

  const popularBrands = ["BMW", "Mercedes-Benz", "Audi", "Mitsubishi", "Volkswagen", "Chevrolet", "Jeep"]

  const changeTheme = () => {
    const root = document.getElementById("root")
    setTheme(!theme)
    if (!theme) {
      root.style.backgroundColor = "#121212"
      root.style.color = "#ffffff"
    } else {
      root.style.backgroundColor = "#ffffff"
      root.style.color = "#121212"
    }
  }

  const handleBrandClick = (brandName) => {
    setDropdownOpen(false) 
    if (brandName === 'all') {
      navigate('/product') 
    } else {
      navigate(`/product?brand=${brandName}`) 
    }
  }

  
  const dropdownMenuStyle = {
    position: 'absolute',
    top: '100%', 
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: theme ? '#1e1e1e' : '#ffffff', 
    borderRadius: '10px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
    padding: '6px 0',
    minWidth: '160px',
    border: theme ? '1px solid #333' : '1px solid #e2e8f0',
    
    paddingTop: '8px', 
    zIndex: 9999
  }

  const dropdownItemStyle = {
    padding: '10px 16px',
    color: theme ? '#ffffff' : '#334155', 
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
    textAlign: 'left',
    transition: 'background 0.2s ease'
  }

  return (
    <header className={`header-container ${theme ? 'dark' : 'light'}`}>
      
    
      <div className='logo-cont' style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
        <img className='logo' src={logo} alt="Nitro Logo" />
        <h2 className='brand-name'>Nitro<span>.az</span></h2>
      </div>

     
      <nav className='navigation-bar'>
        <Link className='links' to='/' >HOME</Link>
        <Link className='links' to='/about' >ABOUT</Link>
        
      
        <div 
          onMouseEnter={() => setDropdownOpen(true)} 
          onMouseLeave={() => setDropdownOpen(false)}
          style={{ 
            position: 'relative', 
            display: 'inline-block',
            paddingBottom: '15px',   
            marginBottom: '-15px'    
          }}
        >
          <span 
            onClick={() => handleBrandClick('all')} 
            className='links' 
            style={{ cursor: 'pointer', color: dropdownOpen ? '#10b981' : '', display: 'inline-block' }}
          >
            CARS ▾
          </span>

          {dropdownOpen && (
            <div style={dropdownMenuStyle}>
              <div onClick={() => handleBrandClick('all')} style={dropdownItemStyle}>
                ✨ Bütün Markalar
              </div>
              <hr style={{ border: 0, height: '1px', backgroundColor: theme ? '#333' : '#e2e8f0', margin: '4px 0' }} />
              {popularBrands.map(brand => (
                <div 
                  key={brand} 
                  onClick={() => handleBrandClick(brand)} 
                  style={dropdownItemStyle}
                  onMouseEnter={(e) => e.target.style.backgroundColor = theme ? '#2d2d2d' : '#f1f5f9'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                >
                  {brand}
                </div>
              ))}
            </div>
          )}
        </div>
      </nav>

     
      <div className='action-area'>
        
        <div className='search-box-wrapper'>
          <IoMdSearch className='search-bar-icon' />
          <input type="text" placeholder='Model və ya marka axtar...' />
        </div>
        
        <div className='icons-group'>
          <Link to='/favorites' className='like-wrapper'>
            <FcLike className='like-icon' />
            {favorites.length > 0 && (
              <span className='favorite-count'>{favorites.length}</span>
            )}
          </Link>

          <div className='theme-toggle-btn'>
            {theme ? 
                <IoMoonOutline className='moon-icon' onClick={changeTheme} /> : 
                <CiLight className='sun-icon' onClick={changeTheme} /> 
            }
          </div>
          
          <IoMenu className='menu-icon' />
        </div>

      </div>
    </header>
  )
}

export default Header