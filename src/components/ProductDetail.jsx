import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, useNavigate } from 'react-router-dom'
import { setSelectedCar, getAllCars, toggleFavorite } from '../redux/slices/CarSlice' // toggleFavorite import olundu

const carImages = {
    "Mitsubishi": "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1200&auto=format&fit=crop&q=90",
    "Volkswagen": "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=1200&auto=format&fit=crop&q=90",
    "Saturn": "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&auto=format&fit=crop&q=90",
    "Jeep": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&auto=format&fit=crop&q=90",
    "Chevrolet": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&auto=format&fit=crop&q=90",
    "Dodge": "https://images.unsplash.com/photo-1615887023516-9b6bcd559e87?w=1200&auto=format&fit=crop&q=90",
    "Isuzu": "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&auto=format&fit=crop&q=90",
    "BMW": "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&auto=format&fit=crop&q=90",
    "Audi": "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?w=1200&auto=format&fit=crop&q=90",
    "Mercedes-Benz": "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&auto=format&fit=crop&q=90"
}
const defaultCarImage = "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&auto=format&fit=crop&q=90"

function ProductDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const dispatch = useDispatch()
    
    // Redux store-dan həm də 'favorites' massivini çəkirik
    const { cars, selectedCar, favorites, loading } = useSelector((store) => store.car)

    useEffect(() => {
        if (cars && cars.length > 0) {
            const foundCar = cars.find((car) => car.id === Number(id));
            if (foundCar) {
                dispatch(setSelectedCar(foundCar));
            }
        } else if (!loading) {
            dispatch(getAllCars());
        }
    }, [id, cars, loading, dispatch]);

    // Hazırda baxılan maşının favori siyahısında olub-olmadığını yoxlayırıq
    const isFavorite = selectedCar && favorites.some(car => car.id === selectedCar.id);

    const currentImage = selectedCar ? (carImages[selectedCar.car] || defaultCarImage) : defaultCarImage;

    // "Al" düyməsinə klikləyəndə işləyəcək funksiya
    const handleBuy = () => {
        alert(`🎉 Təbriklər! ${selectedCar.car} ${selectedCar.car_model} üçün alış sorğunuz qəbul edildi. Satış menecerimiz tezliklə sizinlə əlaqə saxlayacaq!`);
    }

    if (loading) {
        return <h2 style={{ textAlign: 'center', marginTop: '50px', color: '#666' }}>Məlumatlar yüklənir...</h2>
    }

    return (
        <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto', fontFamily: 'sans-serif' }}>
            
            <button 
                onClick={() => navigate(-1)} 
                style={{
                    padding: '10px 20px',
                    marginBottom: '20px',
                    border: 'none',
                    backgroundColor: '#f0f0f0',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                }}
            >
                ← Siyahıya Qayıt
            </button>

            {selectedCar && selectedCar.car ? (
                <div style={{
                    backgroundColor: '#fff',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
                }}>
                    
                    {/* BÖYÜK MAŞIN ŞƏKLİ */}
                    <div style={{ width: '100%', height: '450px', overflow: 'hidden', position: 'relative' }}>
                        <img 
                            src={currentImage} 
                            alt={selectedCar.car} 
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        <div style={{
                            position: 'absolute',
                            bottom: '20px',
                            right: '20px',
                            backgroundColor: '#2ecc71',
                            color: '#fff',
                            padding: '12px 25px',
                            borderRadius: '12px',
                            fontSize: '24px',
                            fontWeight: 'bold',
                            boxShadow: '0 4px 15px rgba(46, 204, 113, 0.4)'
                        }}>
                            {selectedCar.price}
                        </div>
                    </div>

                    {/* MƏLUMATLAR HİSSƏSİ */}
                    <div style={{ padding: '40px' }}>
                        
                        <h1 style={{ margin: '0 0 10px 0', fontSize: '32px', color: '#2c3e50' }}>
                            {selectedCar.car} <span style={{ color: '#7f8c8d', fontWeight: '300' }}>{selectedCar.car_model}</span>
                        </h1>
                        <p style={{ color: '#95a5a6', margin: '0 0 30px 0', fontSize: '14px' }}>ID: #00{selectedCar.id}</p>

                        {/* ==================== DÜYMƏLƏR PANELİ ==================== */}
                        <div style={{ display: 'flex', gap: '15px', marginBottom: '35px' }}>
                            
                            {/* "AL" DÜYMƏSİ */}
                            <button 
                                onClick={handleBuy}
                                style={{
                                    flex: 2,
                                    padding: '16px',
                                    backgroundColor: '#2980b9',
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: '10px',
                                    fontSize: '18px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    boxShadow: '0 4px 15px rgba(41, 128, 185, 0.3)',
                                    transition: 'all 0.2s'
                                }}
                            >
                                🛒 İndi Satın Al
                            </button>

                            {/* FAVORİLƏRƏ ƏLAVƏ ET DÜYMƏSİ */}
                            <button 
                                onClick={() => dispatch(toggleFavorite(selectedCar.id))}
                                style={{
                                    flex: 1,
                                    padding: '16px',
                                    backgroundColor: isFavorite ? '#fff' : '#fff',
                                    color: isFavorite ? '#e74c3c' : '#7f8c8d',
                                    border: isFavorite ? '2px solid #e74c3c' : '2px solid #bdc3c7',
                                    borderRadius: '10px',
                                    fontSize: '16px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '8px',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {/* Əgər favoridirsə dolu ürək, deyilsə boş ürək çıxır */}
                                {isFavorite ? '❤️ Seçilmişlərdə' : '🤍 Favorilərə Əlavə Et'}
                            </button>
                        </div>
                        {/* ========================================================= */}

                        <h3 style={{ borderBottom: '2px solid #f0f0f0', paddingBottom: '10px', color: '#34495e' }}>
                            Texniki Göstəricilər
                        </h3>

                        {/* MƏLUMATLARIN DÜZÜLÜŞÜ (GRID) */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                            gap: '20px',
                            marginTop: '20px'
                        }}>
                            <div style={infoBlockStyle}>
                                <span style={labelStyle}>Marka</span>
                                <span style={valueStyle}>{selectedCar.car}</span>
                            </div>

                            <div style={infoBlockStyle}>
                                <span style={labelStyle}>Model</span>
                                <span style={valueStyle}>{selectedCar.car_model}</span>
                            </div>

                            <div style={infoBlockStyle}>
                                <span style={labelStyle}>Buraxılış İli</span>
                                <span style={valueStyle}>{selectedCar.car_model_year}</span>
                            </div>

                            <div style={infoBlockStyle}>
                                <span style={labelStyle}>Rəng</span>
                                <span style={valueStyle}>
                                    <span style={{
                                        display: 'inline-block',
                                        width: '12px',
                                        height: '12px',
                                        backgroundColor: selectedCar.car_color?.toLowerCase(),
                                        borderRadius: '50%',
                                        marginRight: '8px',
                                        border: '1px solid #ccc'
                                    }}></span>
                                    {selectedCar.car_color}
                                </span>
                            </div>

                            <div style={infoBlockStyle}>
                                <span style={labelStyle}>VIN Kod</span>
                                <span style={{...valueStyle, fontSize: '14px', color: '#e74c3c'}}>{selectedCar.car_vin}</span>
                            </div>

                            <div style={infoBlockStyle}>
                                <span style={labelStyle}>Sürətlər Qutusu</span>
                                <span style={valueStyle}>{selectedCar.car_gearbox || "Avtomat"}</span>
                            </div>
                        </div>

                    </div>
                </div>
            ) : (
                <p style={{ textAlign: 'center', color: '#999' }}>Avtomobil tapılmadı.</p>
            )}
        </div>
    )
}

const infoBlockStyle = {
    backgroundColor: '#f8f9fa',
    padding: '15px 20px',
    borderRadius: '10px',
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    border: '1px solid #f1f2f6'
}

const labelStyle = {
    fontSize: '13px',
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
}

const valueStyle = {
    fontSize: '18px',
    fontWeight: '600',
    color: '#2c3e50',
    display: 'flex',
    alignItems: 'center'
}

export default ProductDetail;