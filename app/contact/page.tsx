'use client';

import Image from 'next/image';
import Footer from '../components/Footer';

export default function ContactPage() {
  return (
    <div style={pageStyle}>

      {/* ===== HEADER ===== */}
      <div style={headerStyle}>
        <h1 style={titleStyle}>Contact</h1>
        <p style={subtitleStyle}>
          Artisanat raffiné à Sousse • Beauté lumineuse • Accessoires élégants
        </p>
      </div>

      {/* ===== CARD ===== */}
      <div style={cardStyle}>

        {/* OWNER */}
        <div style={ownerStyle}>
          <Image
            src="/theMtouch.png"
            alt="The M Touch"
            width={180}
            height={75}
            style={{ objectFit: 'contain' }}
          />
          <h2 style={ownerName}>Fondatrice</h2>
          <p style={ownerValue}>Manel Saidane</p>
        </div>

        {/* CONTACT LINKS */}
        <div style={linksContainer}>

          {/* INSTAGRAM */}
          <a
            href="https://www.instagram.com/the__m__touch/"
            target="_blank"
            rel="noopener noreferrer"
            style={linkCard}
          >
            📸 Instagram — @the__m__touch
          </a>

          {/* FACEBOOK */}
          <a
            href="https://www.facebook.com/profile.php?id=61578417427767"
            target="_blank"
            rel="noopener noreferrer"
            style={linkCard}
          >
            📘 Facebook
          </a>

          {/* WHATSAPP */}
          <a
            href="https://wa.me/21699043314"
            target="_blank"
            rel="noopener noreferrer"
            style={linkCard}
          >
            💬 WhatsApp — +216 99 043 314
          </a>

        </div>
      </div>
       
              <div style={{ height: "100px" }} />{" "}
      {/* ← AJOUTE ÇA : espace de 100px (tu peux ajuster : 80px, 120px...) */}
      <Footer />
    </div>
  );
}

/* ================= STYLES ================= */

const pageStyle = {
  minHeight: '100vh',
  paddingTop: '140px',
  background: 'linear-gradient(180deg, #FFF5F8, #FFFFFF)',
  fontFamily: 'Poppins, sans-serif'
};

const headerStyle = {
  textAlign: 'center' as const,
  marginBottom: '3rem'
};

const titleStyle = {
  fontSize: '2.9rem',
  fontWeight: 800,
  color: '#FF1493',
  marginBottom: '0.8rem'
};

const subtitleStyle = {
  color: '#FF69B4',
  fontSize: '1.15rem'
};

const cardStyle = {
  maxWidth: '650px',
  margin: '0 auto',
  background: 'white',
  borderRadius: '28px',
  padding: '3.2rem 2.8rem',
  boxShadow: '0 25px 50px rgba(255,20,147,0.18)',
  textAlign: 'center' as const
};

const ownerStyle = {
  marginBottom: '2.8rem'
};

const ownerName = {
  fontSize: '1.25rem',
  fontWeight: 600,
  marginTop: '1.2rem'
};

const ownerValue = {
  fontSize: '1.25rem',
  fontWeight: 800,
  color: '#FF1493'
};

const linksContainer = {
  display: 'flex',
  flexDirection: 'column' as const,
  gap: '1.4rem'
};

const linkCard = {
  padding: '1.2rem',
  borderRadius: '20px',
  textDecoration: 'none',
  fontSize: '1.15rem',
  fontWeight: 600,
  color: '#FF1493',
  background: '#FFF0F6',
  boxShadow: '0 10px 25px rgba(255,20,147,0.2)',
  transition: 'all 0.3s ease'
};
