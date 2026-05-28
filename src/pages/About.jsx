import React from 'react'

function About() {
    return (
        <div style={containerStyle}>
            
            {/* ŞİRKƏTİN LOQOSU */}
            <div style={logoContainerStyle}>
                <div style={logoIconStyle}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M12 22V12" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M12 12L4 7.5" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M12 12l8-4.5" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </div>
                <h1 style={logoTextStyle}>AUTO<span style={{ color: '#10b981' }}>SPHERE</span></h1>
            </div>

            <hr style={hrStyle} />

            {/* KREATİV VƏ SAXTA MƏLUMATLAR HİSSƏSİ */}
            <div style={contentStyle}>
                <h2 style={titleStyle}>Gələcəyin Avtomobil Platforması</h2>
                <p style={textStyle}>
                    <strong>AutoSphere</strong>, rəqəmsal eranın ən son nöqtəsində — <strong>2026-cı ilin əvvəlində</strong> Bakıda, 
                    tamamilə süni intellekt alqoritmləri üzərində qurulmuş premium avtomobil ekosistemidir. Biz sadəcə maşın satmırıq, 
                    kosmik sürətlə sizin xarakterinizə uyğun olan dörd təkərli dostunuzu tapırıq.
                </p>

                <div style={gridStyle}>
                    <div style={cardStyle}>
                        <div style={cardIconStyle}>🚀</div>
                        <h4 style={cardTitleStyle}>Quruluş İli</h4>
                        <p style={cardTextStyle}>2026-cı ildə kibernetik və avtomobil mühəndisləri tərəfindən yaradılıb.</p>
                    </div>

                    <div style={cardStyle}>
                        <div style={cardIconStyle}>🤖</div>
                        <h4 style={cardTitleStyle}>AI Filtrləmə</h4>
                        <p style={cardTextStyle}>1000+ avtomobil arasından sizə ən uyğun olanını 0.003 saniyədə tapan kvant sistemi.</p>
                    </div>

                    <div style={cardStyle}>
                        <div style={cardIconStyle}>🌍</div>
                        <h4 style={cardTitleStyle}>Qlobal Şəbəkə</h4>
                        <p style={cardTextStyle}>Bakıdan Marsa qədər (yaxın gələcəkdə) uzanan logistika və sürətli çatdırılma xidməti.</p>
                    </div>
                </div>

                <blockquote style={quoteStyle}>
                    "Biz 2026-cı ildə fəaliyyətə başlayanda hər kəs bizə 'bu qədər sürətli və mükəmməl yukselis ola bilməz' deyirdi. 
                    Amma biz bunu bacardıq. Çünki maşınlar sadəcə metal deyil, bir ehtirasdır." <br />
                    <span style={{ fontSize: '13px', color: '#94a3b8' }}>— Saday Ibrahimov</span>
                </blockquote>
            </div>
        </div>
    )
}

// ================= MODERN STİLLƏR =================
const containerStyle = {
    maxWidth: '800px',
    margin: '60px auto',
    padding: '40px',
    backgroundColor: '#ffffff',
    borderRadius: '24px',
    boxShadow: '0 20px 40px -15px rgba(0,0,0,0.05)',
    border: '1px solid #f1f5f9',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    textAlign: 'center'
}

const logoContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    marginBottom: '20px'
}

const logoIconStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
}

const logoTextStyle = {
    fontSize: '28px',
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: '1px',
    margin: 0
}

const hrStyle = {
    border: 0,
    height: '1px',
    backgroundColor: '#f1f5f9',
    margin: '25px 0'
}

const contentStyle = {
    textAlign: 'left',
    marginTop: '30px'
}

const titleStyle = {
    fontSize: '24px',
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: '15px',
    textAlign: 'center'
}

const textStyle = {
    fontSize: '16px',
    color: '#475569',
    lineHeight: '1.7',
    textAlign: 'center',
    marginBottom: '40px'
}

const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '20px',
    marginBottom: '40px'
}

const cardStyle = {
    padding: '25px 20px',
    backgroundColor: '#f8fafc',
    borderRadius: '16px',
    border: '1px solid #f1f5f9',
    textAlign: 'center'
}

const cardIconStyle = {
    fontSize: '32px',
    marginBottom: '12px'
}

const cardTitleStyle = {
    fontSize: '16px',
    fontWeight: '700',
    color: '#0f172a',
    margin: '0 0 8px 0'
}

const cardTextStyle = {
    fontSize: '13px',
    color: '#64748b',
    margin: 0,
    lineHeight: '1.5'
}

const quoteStyle = {
    margin: '30px 0 0 0',
    padding: '20px',
    borderLeft: '4px solid #10b981',
    backgroundColor: '#f8fafc',
    borderRadius: '0 16px 16px 0',
    fontStyle: 'italic',
    color: '#334155',
    lineHeight: '1.6',
    fontSize: '15px'
}

export default About;