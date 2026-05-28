import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { getAllCars, toggleFavorite } from '../redux/slices/CarSlice'

const brandDescriptions = {
    "BMW": "Bayerische Motoren Werke AG (BMW) 1916-cı ildə Almaniyada yaradılıb. Yüksək performanslı, idman üslublu mühərrikləri və lüks idarəetmə dinamikası ilə dünya şöhrəti qazanmış premium brenddir.",
    "Mercedes-Benz": "1926-cı ildə Almaniyada qurulan Mercedes-Benz, 'Hər şeydən ən yaxşısı' (The best or nothing) fəlsəfəsi ilə tanınır. Komfort, təhlükəsizlik, texnoloji innovasiya və lüksün qlobal simvoludur.",
    "Audi": "1909-cu ildə qurulan və dörd halqalı loqosu ilə tanınan Audi, 'Texnologiya vasitəsilə tərəqqi' şüarı altında fəaliyyət göstərir. Xüsusilə 'Quattro' tam ötürücülü sistemi və modern işıq texnologiyaları ilə məşhurdur.",
    "Mitsubishi": "1870-ci ildə Yaponiyada əsası qoyulan Mitsubishi, mühəndislik dözümlülüyü, ralli keçmişi (Lancer Evolution) və etibarlı tam ötürücülü SUV modelləri (Pajero) ilə tanınan nəhəng sənaye brendidir.",
    "Volkswagen": "1937-ci ildə Almaniyada 'Xalqın avtomobili' olaraq qurulub. Dünyanın ən böyük avtomobil qruplarından biridir; keyfiyyət standartları, dözümlülük və praktikliyi kütpələrə çatdırması ilə seçilir.",
    "Chevrolet": "1911-ci ildə ABŞ-da qurulan Chevrolet, General Motors-un ürəyidir. Güclü V8 'muscle' avtomobilləri (Camaro, Corvette) və dözümlü böyük pikap-SUV modelləri ilə Amerika mədəniyyətinin ayrılmaz hissəsidir.",
    "Jeep": "1941-ci ildə İkinci Dünya Müharibəsi üçün hərbi məqsədlərlə yaranan əfsanəvi ABŞ brendidir. Dünyada ofroad dözümlülüyünün, azadlığın və macəranın rəsmi simvolu hesab olunur."
}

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

function CarsList() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [searchParams, setSearchParams] = useSearchParams() 
    const { cars, favorites, loading } = useSelector((store) => store.car)

    const brandParam = searchParams.get('brand') || '' 

  
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedBrand, setSelectedBrand] = useState(brandParam)
    const [selectedModel, setSelectedModel] = useState('')
    const [selectedColor, setSelectedColor] = useState('')
    const [minYear, setMinYear] = useState('')
    const [maxYear, setMaxYear] = useState('')
    const [minPrice, setMinPrice] = useState('')
    const [maxPrice, setMaxPrice] = useState('')

    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 50 

    useEffect(() => {
        if (cars.length === 0) {
            dispatch(getAllCars())
        }
    }, [dispatch, cars])

   
    useEffect(() => {
        setSelectedBrand(brandParam)
        setSelectedModel('')
    }, [brandParam])

    useEffect(() => {
        setCurrentPage(1)
    }, [searchQuery, selectedBrand, selectedModel, selectedColor, minYear, maxYear, minPrice, maxPrice])

    const brands = [...new Set(cars.map(c => c.car))].sort()
    const models = selectedBrand 
        ? [...new Set(cars.filter(c => c.car === selectedBrand).map(c => c.car_model))].sort() 
        : []
    const colors = [...new Set(cars.map(c => c.car_color))].sort()

  
    const handleBrandSelect = (brandName) => {
        if (brandName === '') {
            setSearchParams({})
        } else {
            setSearchParams({ brand: brandName })
        }
        setSelectedBrand(brandName)
        setSelectedModel('')
    }

    const filteredCars = cars.filter(car => {
        const carPrice = typeof car.price === 'string' ? Number(car.price.replace(/[^0-9.-]+/g, "")) : car.price;
        const fullCarName = `${car.car} ${car.car_model}`.toLowerCase();
        const searchNormalized = searchQuery.toLowerCase().trim();
        
        return (searchQuery ? fullCarName.includes(searchNormalized) : true) &&
               (selectedBrand ? car.car === selectedBrand : true) &&
               (selectedModel ? car.car_model === selectedModel : true) &&
               (selectedColor ? car.car_color === selectedColor : true) &&
               (minYear ? car.car_model_year >= Number(minYear) : true) &&
               (maxYear ? car.car_model_year <= Number(maxYear) : true) &&
               (minPrice ? carPrice >= Number(minPrice) : true) &&
               (maxPrice ? carPrice <= Number(maxPrice) : true);
    })

    const indexOfLastCar = currentPage * itemsPerPage
    const indexOfFirstCar = indexOfLastCar - itemsPerPage
    const currentCars = filteredCars.slice(indexOfFirstCar, indexOfLastCar)
    const totalPages = Math.ceil(filteredCars.length / itemsPerPage)

    const handleResetFilters = () => {
        setSearchParams({})
        setSearchQuery('')
        setSelectedBrand('')
        setSelectedModel('')
        setSelectedColor('')
        setMinYear('')
        setMaxYear('')
        setMinPrice('')
        setMaxPrice('')
        setCurrentPage(1)
    }

    if (loading) return <h2 style={{ textAlign: 'center', marginTop: '50px', color: '#666' }}>Avtomobillər yüklənir...</h2>

    return (
        <div style={{ padding: '30px 20px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
            
   
            <div style={{ marginBottom: '25px' }}>
                <label style={labelStyle}>Brendlər üzrə sürətli axtarış</label>
                <div style={brandTabsContainerStyle}>
                    <button 
                        onClick={() => handleBrandSelect('')}
                        style={{ ...brandTabButtonStyle, ...(selectedBrand === '' ? activeBrandTabStyle : {}) }}
                    >
                        ✨ Hamısı
                    </button>
                    {brands.map(brand => (
                        <button
                            key={brand}
                            onClick={() => handleBrandSelect(brand)}
                            style={{ ...brandTabButtonStyle, ...(selectedBrand === brand ? activeBrandTabStyle : {}) }}
                        >
                            {brand}
                        </button>
                    ))}
                </div>
            </div>


            {selectedBrand && brandDescriptions[selectedBrand] && (
                <div style={brandInfoBoxStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                        <span style={{ fontSize: '24px' }}>ℹ️</span>
                        <h3 style={{ margin: 0, color: '#0f172a', fontWeight: '700', fontSize: '18px' }}>{selectedBrand} Haqqında</h3>
                    </div>
                    <p style={{ margin: 0, color: '#475569', fontSize: '14px', lineHeight: '1.6' }}>
                        {brandDescriptions[selectedBrand]}
                    </p>
                </div>
            )}

            <div style={filterPanelStyle}>
                <h3 style={filterTitleStyle}>🔍 Ətraflı Filtrləmə</h3>
                
                <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={labelStyle}>Axtarış sözü</label>
                    <input 
                        type="text" 
                        placeholder="Model adı yazın..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ ...selectStyle, cursor: 'text' }}
                    />
                </div>
                
                <div style={inputGroupStyle}>
                    <label style={labelStyle}>Marka</label>
                    <select value={selectedBrand} onChange={(e) => handleBrandSelect(e.target.value)} style={selectStyle}>
                        <option value="">Bütün markalar</option>
                        {brands.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                </div>

                <div style={inputGroupStyle}>
                    <label style={labelStyle}>Model</label>
                    <select value={selectedModel} onChange={(e) => setSelectedModel(e.target.value)} disabled={!selectedBrand} style={selectStyle}>
                        <option value="">Bütün modellər</option>
                        {models.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                </div>

                <div style={inputGroupStyle}>
                    <label style={labelStyle}>Rəng</label>
                    <select value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)} style={selectStyle}>
                        <option value="">Bütün rənglər</option>
                        {colors.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>

                <div style={inputGroupStyle}>
                    <label style={labelStyle}>Buraxılış İli (Min / Max)</label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <input type="number" placeholder="Min" value={minYear} onChange={(e) => setMinYear(e.target.value)} style={halfInputStyle} />
                        <input type="number" placeholder="Max" value={maxYear} onChange={(e) => setMaxYear(e.target.value)} style={halfInputStyle} />
                    </div>
                </div>

                <div style={inputGroupStyle}>
                    <label style={labelStyle}>Qiymət Aralığı (Min / Max)</label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <input type="number" placeholder="Min" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} style={halfInputStyle} />
                        <input type="number" placeholder="Max" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} style={halfInputStyle} />
                    </div>
                </div>

                <div style={{ ...inputGroupStyle, justifyContent: 'flex-end', flexDirection: 'row', alignItems: 'flex-end' }}>
                    <button onClick={handleResetFilters} style={resetBtnStyle}>Sıfırla</button>
                </div>
            </div>

            <p style={{ color: '#64748b', marginBottom: '25px', fontSize: '15px', fontWeight: '500' }}>
                Tapılan avtomobil sayı: <span style={{ color: '#10b981', fontWeight: '700' }}>{filteredCars.length}</span> 
                {totalPages > 1 && ` (Səhifə ${currentPage} / ${totalPages})`}
            </p>

            {currentCars.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '50px 0' }}>
                    <h3 style={{ color: '#94a3b8', fontWeight: '500' }}>Axtarışınıza uyğun heç bir avtomobil tapılmadı.</h3>
                </div>
            ) : (
                <>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px' }}>
                        {currentCars.map((car) => {
                            const isFav = favorites.some(f => f.id === car.id)
                            const carImg = carImages[car.car] || defaultCarImage

                            return (
                                <div key={car.id} style={cardStyle}>
                                    <div style={{ height: '190px', overflow: 'hidden', position: 'relative' }}>
                                        <img src={carImg} alt={car.car} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        <button onClick={() => dispatch(toggleFavorite(car.id))} style={favBtnStyle}>
                                            {isFav ? '❤️' : '🤍'}
                                        </button>
                                    </div>
                                    <div style={{ padding: '20px' }}>
                                        <h3 style={{ margin: '0 0 8px 0', color: '#1e293b', fontSize: '18px', fontWeight: '700' }}>{car.car} {car.car_model}</h3>
                                        <p style={{ margin: '0 0 20px 0', color: '#64748b', fontSize: '13px', fontWeight: '500' }}>İl: {car.car_model_year} &nbsp;|&nbsp; Rəng: {car.car_color}</p>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ fontSize: '20px', fontWeight: '800', color: '#10b981' }}>{car.price}</span>
                                            <button onClick={() => navigate(`/product-detail/${car.id}`)} style={detailBtnStyle}>
                                                Ətraflı →
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>


                    {totalPages > 1 && (
                        <div style={paginationContainerStyle}>
                            <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} style={{ ...pageBtnStyle, ...(currentPage === 1 ? disabledPageBtnStyle : {}) }}>← Əvvəlki</button>
                            <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', justifyContent: 'center' }}>
                                {[...Array(totalPages)].map((_, index) => (
                                    <button key={index + 1} onClick={() => setCurrentPage(index + 1)} style={{ ...pageBtnStyle, ...(currentPage === index + 1 ? activePageBtnStyle : {}) }}>{index + 1}</button>
                                ))}
                            </div>
                            <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages} style={{ ...pageBtnStyle, ...(currentPage === totalPages ? disabledPageBtnStyle : {}) }}>Növbəti →</button>
                        </div>
                    )}
                </>
            )}
        </div>
    )
}


const brandTabsContainerStyle = { display: 'flex', gap: '10px', overflowX: 'auto', padding: '10px 0', scrollbarWidth: 'none' }
const brandTabButtonStyle = { padding: '10px 20px', backgroundColor: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '30px', fontWeight: '600', fontSize: '14px', cursor: 'pointer', whiteSpace: 'nowrap' }
const activeBrandTabStyle = { backgroundColor: '#0f172a', color: '#ffffff' }
const brandInfoBoxStyle = { backgroundColor: '#f8fafc', borderLeft: '4px solid #10b981', borderRadius: '0 16px 16px 0', padding: '20px', marginBottom: '30px' }
const filterPanelStyle = { backgroundColor: '#ffffff', border: '1px solid #f1f5f9', borderRadius: '16px', padding: '24px', marginBottom: '35px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '20px' }
const filterTitleStyle = { margin: '0', color: '#0f172a', gridColumn: '1 / -1', fontSize: '18px', fontWeight: '700' }
const inputGroupStyle = { display: 'flex', flexDirection: 'column', gap: '8px' }
const labelStyle = { fontSize: '12px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase' }
const selectStyle = { padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0', backgroundColor: '#f8fafc', fontSize: '14px' }
const halfInputStyle = { width: '50%', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }
const resetBtnStyle = { padding: '12px 20px', backgroundColor: '#e2e8f0', color: '#334155', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', width: '100%' }
const cardStyle = { backgroundColor: '#ffffff', borderRadius: '16px', overflow: 'hidden', border: '1px solid #f1f5f9', position: 'relative' }
const favBtnStyle = { position: 'absolute', top: '12px', right: '12px', backgroundColor: 'rgba(255, 255, 255, 0.9)', border: 'none', borderRadius: '50%', width: '36px', height: '36px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }
const detailBtnStyle = { padding: '10px 18px', backgroundColor: '#f1f5f9', color: '#334155', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }
const paginationContainerStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '40px', paddingTop: '20px', borderTop: '1px solid #f1f5f9', gap: '15px', flexWrap: 'wrap' }
const pageBtnStyle = { padding: '10px 16px', border: '1px solid #e2e8f0', backgroundColor: '#ffffff', color: '#334155', borderRadius: '8px', cursor: 'pointer' }
const activePageBtnStyle = { backgroundColor: '#0f172a', color: '#ffffff', borderColor: '#0f172a' }
const disabledPageBtnStyle = { backgroundColor: '#f8fafc', color: '#94a3b8', cursor: 'not-allowed' }

export default CarsList;