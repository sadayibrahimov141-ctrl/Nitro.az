import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Navbar() {
    const navigate = useNavigate()
    const [dropdownOpen, setDropdownOpen] = useState(false)

    const popularBrands = ["BMW", "Mercedes-Benz", "Audi", "Mitsubishi", "Volkswagen", "Chevrolet", "Jeep"]

    const handleBrandClick = (brandName) => {
        setDropdownOpen(false)
        if (brandName === 'all') {
            navigate('/cars')
        } else {
            navigate(`/cars?brand=${brandName}`)
        }
    }

    return (
        <nav style={navStyle}>
           
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }} onClick={() => navigate('/')}>
                <span style={{ fontSize: '24px' }}>🚀</span>
                <span style={{ fontWeight: '800', color: '#ffffff', letterSpacing: '1px' }}>AUTO<span style={{ color: '#10b981' }}>SPHERE</span></span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '25px', position: 'relative' }}>
                <span onClick={() => navigate('/')} style={linkStyle}>Ana Səhifə</span>
                
                
                <div 
                    onMouseEnter={() => setDropdownOpen(true)} 
                    onMouseLeave={() => setDropdownOpen(false)}
                    style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center' }}
                >
                    <span onClick={() => handleBrandClick('all')} style={{ ...linkStyle, color: dropdownOpen ? '#10b981' : '#94a3b8' }}>
                        Avtomobillər ▾
                    </span>

                    {dropdownOpen && (
                        <div style={dropdownMenuStyle}>
                            <div onClick={() => handleBrandClick('all')} style={dropdownItemStyle}>✨ Bütün Markalar</div>
                            <hr style={{ border: 0, height: '1px', backgroundColor: '#f1f5f9', margin: '4px 0' }} />
                            {popularBrands.map(brand => (
                                <div key={brand} onClick={() => handleBrandClick(brand)} style={dropdownItemStyle}>
                                    {brand}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <span onClick={() => navigate('/about')} style={linkStyle}>Haqqımızda</span>
            </div>
        </nav>
    )
}


const navStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 30px',
    height: '70px',
    backgroundColor: '#0f172a',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
}
const linkStyle = { color: '#94a3b8', fontWeight: '600', fontSize: '15px', cursor: 'pointer', transition: 'color 0.2s' }
const dropdownMenuStyle = {
    position: 'absolute',
    top: '40px',
    left: '0',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
    padding: '8px 0',
    minWidth: '180px',
    border: '1px solid #f1f5f9'
}
const dropdownItemStyle = { padding: '10px 16px', color: '#334155', fontSize: '14px', fontWeight: '600', cursor: 'pointer', transition: 'background 0.2s' }

export default Navbar