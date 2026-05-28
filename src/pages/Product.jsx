import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { getAllCars, toggleFavorite } from '../redux/slices/CarSlice'

// Şəkillər lüğəti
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

function Product() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { cars, favorites, loading } = useSelector((store) => store.car)

    // ================= FILTR STATE-LƏRİ =================
    const [selectedBrand, setSelectedBrand] = useState('')
    const [selectedModel, setSelectedModel] = useState('')
    const [selectedColor, setSelectedColor] = useState('')
    const [minYear, setMinYear] = useState('')
    const [maxYear, setMaxYear] = useState('')
    const [minPrice, setMinPrice] = useState('')
    const [maxPrice, setMaxPrice] = useState('')

    useEffect(() => {
        if (cars.length === 0) {
            dispatch(getAllCars())
        }
    }, [dispatch, cars])

    // ================= DİNAMİK DROPDOWN DATALARI =================
    // 1000 maşının içindən təkrarlanmayan Markaları çıxarırıq
    const brands = [...new Set(cars.map(c => c.car))].sort()
    
    // Yalnız seçilmiş markaya uyğun gələn təkrarlanmayan Modelləri çıxarırıq
    const models = selectedBrand 
        ? [...new Set(cars.filter(c => c.car === selectedBrand).map(c => c.car_model))].sort() 
        : []

    // 1000 maşının içindən təkrarlanmayan Rəngləri çıxarırıq
    const colors = [...new Set(cars.map(c => c.car_color))].sort()

    // ================= FİLTRLƏMƏ MƏNTİQİ =================
    const filteredCars = cars.filter(car => {
        // Qiyməti təmiz rəqəmə çevirmək (Əgər API-dan dollar işarəsi ilə gəlirsə)
        const carPrice = typeof car.price === 'string' 
            ? Number(car.price.replace(/[^0-9.-]+/g, "")) 
            : car.price;

        const matchesBrand = selectedBrand ? car.car === selectedBrand : true;
        const matchesModel = selectedModel ? car.car_model === selectedModel : true;
        const matchesColor = selectedColor ? car.car_color === selectedColor : true;
        const matchesMinYear = minYear ? car.car_model_year >= Number(minYear) : true;
        const matchesMaxYear = maxYear ? car.car_model_year <= Number(maxYear) : true;
        const matchesMinPrice = minPrice ? carPrice >= Number(minPrice) : true;
        const matchesMaxPrice = maxPrice ? carPrice <= Number(maxPrice) : true;

        return matchesBrand && matchesModel && matchesColor && matchesMinYear && matchesMaxYear && matchesMinPrice && matchesMaxPrice;
    })

    // Bütün filtrləri sıfırlamaq üçün funksiya
    const handleResetFilters = () => {
        setSelectedBrand('')
        setSelectedModel('')
        setSelectedColor('')
        setMinYear('')
        setMaxYear('')
        setMinPrice('')
        setMaxPrice('')
    }

    if (loading) return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Avtomobillər yüklənir...</h2>

    return (
        <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif' }}>
            
            {/* ================= TURBO.AZ STİLİNDƏ FİLTR PANELİ ================= */}
            <div style={filterPanelStyle}>
                <h3 style={{ margin: '0 0 15px 0', color: '#2c3e50', gridColumn: '1 / -1' }}>🔍 Ətraflı Axtarış</h3>
                
                {/* Marka Seçimi */}
                <div style={inputGroupStyle}>
                    <label style={labelStyle}>Marka</label>
                    <select value={selectedBrand} onChange={(e) => { setSelectedBrand(e.target.value); setSelectedModel(''); }} style={selectStyle}>
                        <option value="">Bütün markalar</option>
                        {brands.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                </div>

                {/* Model Seçimi (Marka seçilməyibsə disabled olur) */}
                <div style={inputGroupStyle}>
                    <label style={labelStyle}>Model</label>
                    <select value={selectedModel} onChange={(e) => setSelectedModel(e.target.value)} disabled={!selectedBrand} style={selectStyle}>
                        <option value="">Bütün modellər</option>
                        {models.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                </div>

                {/* Rəng Seçimi */}
                <div style={inputGroupStyle}>
                    <label style={labelStyle}>Rəng</label>
                    <select value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)} style={selectStyle}>
                        <option value="">Bütün rənglər</option>
                        {colors.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>

                {/* İl Aralığı */}
                <div style={inputGroupStyle}>
                    <label style={labelStyle}>İl (Min / Max)</label>
                    <div style={{ display: 'flex', gap: '5px' }}>
                        <input type="number" placeholder="Min" value={minYear} onChange={(e) => setMinYear(e.target.value)} style={halfInputStyle} />
                        <input type="number" placeholder="Max" value={maxYear} onChange={(e) => setMaxYear(e.target.value)} style={halfInputStyle} />
                    </div>
                </div>

                {/* Qiymət Aralığı */}
                <div style={inputGroupStyle}>
                    <label style={labelStyle}>Qiymət (Min / Max)</label>
                    <div style={{ display: 'flex', gap: '5px' }}>
                        <input type="number" placeholder="Min" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} style={halfInputStyle} />
                        <input type="number" placeholder="Max" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} style={halfInputStyle} />
                    </div>
                </div>

                {/* Sıfırla Düyməsi */}
                <div style={{ ...inputGroupStyle, justifyContent: 'flex-end', flexDirection: 'row', alignItems: 'flex-end' }}>
                    <button onClick={handleResetFilters} style={resetBtnStyle}>Filtrləri Sıfırla</button>
                </div>
            </div>

            {/* Tapılan Maşın Sayı */}
            <p style={{ color: '#7f8c8d', marginBottom: '20px', fontWeight: 'bold' }}>
                Tapılan avtomobil sayı: {filteredCars.length}
            </p>

            {/* ================= MAŞINLARIN SİYAHISI (GRID) ================= */}
            {filteredCars.length === 0 ? (
                <h3 style={{ textAlign: 'center', color: '#95a5a6', marginTop: '40px' }}>Axtarışınıza uyğun avtomobil tapılmadı.</h3>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' }}>
                    {filteredCars.map((car) => {
                        const isFav = favorites.some(f => f.id === car.id)
                        const carImg = carImages[car.car] || defaultCarImage

                        return (
                            <div key={car.id} style={cardStyle}>
                                <div style={{ height: '180px', overflow: 'hidden', position: 'relative' }}>
                                    <img src={carImg} alt={car.car} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    <button onClick={() => dispatch(toggleFavorite(car.id))} style={favBtnStyle}>
                                        {isFav ? '❤️' : '🤍'}
                                    </button>
                                </div>
                                <div style={{ padding: '15px' }}>
                                    <h3 style={{ margin: '0 0 5px 0', color: '#2c3e50' }}>{car.car} {car.car_model}</h3>
                                    <p style={{ margin: '0 0 15px 0', color: '#7f8c8d', fontSize: '14px' }}>İl: {car.car_model_year} | Rəng: {car.car_color}</p>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#2ecc71' }}>{car.price}</span>
                                        <button onClick={() => navigate(`/product-detail/${car.id}`)} style={detailBtnStyle}>
                                            Bax →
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

// ================= STİLLƏR (CSS IN JS) =================
const filterPanelStyle = {
    backgroundColor: '#f8f9fa',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    padding: '20px',
    marginBottom: '30px',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '15px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.02)'
}

const inputGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px'
}

const labelStyle = {
    fontSize: '13px',
    fontWeight: '600',
    color: '#4a5568'
}

const selectStyle = {
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #cbd5e0',
    outline: 'none',
    backgroundColor: '#fff',
    fontSize: '14px'
}

const halfInputStyle = {
    width: '50%',
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #cbd5e0',
    outline: 'none',
    fontSize: '14px'
}

const resetBtnStyle = {
    padding: '10px 15px',
    backgroundColor: '#e74c3c',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontWeight: 'bold',
    cursor: 'pointer',
    width: '100%',
    transition: 'background 0.2s'
}

const cardStyle = {
    backgroundColor: '#fff',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    border: '1px solid #eaeded'
}

const favBtnStyle = {
    position: 'absolute',
    top: '10px',
    right: '10px',
    backgroundColor: '#fff',
    border: 'none',
    borderRadius: '50%',
    width: '32px',
    height: '32px',
    cursor: 'pointer',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
}

const detailBtnStyle = {
    padding: '8px 15px',
    backgroundColor: '#34495e',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold'
}

export default Product;