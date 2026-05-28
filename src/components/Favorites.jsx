import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { toggleFavorite } from '../redux/slices/CarSlice' 
const carImages = {
    "Mitsubishi": "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=500&auto=format&fit=crop&q=80",
    "Volkswagen": "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=500&auto=format&fit=crop&q=80",
    "Saturn": "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=500&auto=format&fit=crop&q=80",
    "Jeep": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&auto=format&fit=crop&q=80",
    "Chevrolet": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&auto=format&fit=crop&q=80",
    "Dodge": "https://images.unsplash.com/photo-1615887023516-9b6bcd559e87?w=500&auto=format&fit=crop&q=80",
    "Isuzu": "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=500&auto=format&fit=crop&q=80",
    "BMW": "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500&auto=format&fit=crop&q=80",
    "Audi": "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?w=500&auto=format&fit=crop&q=80",
    "Mercedes-Benz": "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=500&auto=format&fit=crop&q=80"
}
const defaultCarImage = "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500&auto=format&fit=crop&q=80"

function Favorites() {
   
    const { favorites } = useSelector((store) => store.car)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    return (
        <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif' }}>
            
            <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginBottom: '30px' }}>
                <h1 style={{ color: '#2c3e50', margin: 0 }}>❤️ Seçilmiş Avtomobillər</h1>
                <button 
                    onClick={() => navigate('/')}
                    style={{
                        padding: '10px 15px',
                        border: '1px solid #ccc',
                        backgroundColor: '#fff',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: 'bold'
                    }}
                >
                    🏠 Ana Səhifə
                </button>
            </div>

           
            {favorites.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '50px', backgroundColor: '#f8f9fa', borderRadius: '12px' }}>
                    <p style={{ fontSize: '18px', color: '#7f8c8d' }}>Hələ ki, heç bir avtomobili seçilmişlərə əlavə etməmisiniz.</p>
                    <button 
                        onClick={() => navigate('/')}
                        style={{
                            marginTop: '15px',
                            padding: '10px 20px',
                            backgroundColor: '#2980b9',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }}
                    >
                        Maşınlara Göz Gəzdir
                    </button>
                </div>
            ) : (
               
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '25px'
                }}>
                    {favorites.map((car) => {
                        const carImg = carImages[car.car] || defaultCarImage;
                        return (
                            <div key={car.id} style={cardStyle}>
                               
                                <div style={{ height: '180px', overflow: 'hidden', position: 'relative' }}>
                                    <img src={carImg} alt={car.car} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    
                                    
                                    <button 
                                        onClick={() => dispatch(toggleFavorite(car.id))}
                                        style={removeBtnStyle}
                                        title="Seçilmişlərdən çıxart"
                                    >
                                        ❤️
                                    </button>
                                </div>

                               
                                <div style={{ padding: '15px' }}>
                                    <h3 style={{ margin: '0 0 5px 0', color: '#2c3e50' }}>{car.car} {car.car_model}</h3>
                                    <p style={{ margin: '0 0 15px 0', color: '#7f8c8d', fontSize: '14px' }}>İl: {car.car_model_year} | Rəng: {car.car_color}</p>
                                    
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#2ecc71' }}>{car.price}</span>
                                        
                                       
                                        <button 
                                            onClick={() => navigate(`/product-detail/${car.id}`)} 
                                            style={detailBtnStyle}
                                        >
                                            Detallara Bax →
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}

const cardStyle = {
    backgroundColor: '#fff',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    border: '1px solid #eaeded',
    transition: 'transform 0.2s'
}

const removeBtnStyle = {
    position: 'absolute',
    top: '10px',
    right: '10px',
    backgroundColor: '#fff',
    border: 'none',
    borderRadius: '50%',
    width: '35px',
    height: '35px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 2px 5px rgba(0,0,0,0.15)',
    fontSize: '16px'
}

const detailBtnStyle = {
    padding: '8px 12px',
    backgroundColor: '#34495e',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: 'bold'
}

export default Favorites;