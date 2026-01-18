// components/Footer.tsx
import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(to top, #FF1493, #FF69B4)',
      color: 'white',
      padding: '4rem 2rem 2rem',
      marginTop: 'auto',
      boxShadow: '0 -10px 40px rgba(255,20,147,0.3)'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '3rem',
        textAlign: 'left'
      }}>
        {/* COLONNE 1 - LOGO & DESCRIPTION */}
        <div>
          <h3 style={{
            fontSize: '2.5rem',
            fontWeight: '900',
            marginBottom: '1rem'
          }}>
            The M Touch
          </h3>
          <p style={{
            fontSize: '1.1rem',
            opacity: 0.9,
            lineHeight: '1.7',
            maxWidth: '300px'
          }}>
            Bijoux, accessoires et maquillages glowy • Créés avec passion pour toutes les queens ✨
          </p>
        </div>

        {/* COLONNE 2 - LIENS RAPIDES */}
        <div>
          <h4 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            marginBottom: '1.2rem'
          }}>
            Liens rapides
          </h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '0.8rem' }}>
              <Link href="/" style={{ color: 'white', textDecoration: 'none', opacity: 0.9 }}>
                Accueil
              </Link>
            </li>
            <li style={{ marginBottom: '0.8rem' }}>
              <Link href="/register" style={{ color: 'white', textDecoration: 'none', opacity: 0.9 }}>
                Boutique
              </Link>
            </li>
            <li style={{ marginBottom: '0.8rem' }}>
              <Link href="/about" style={{ color: 'white', textDecoration: 'none', opacity: 0.9 }}>
                À propos
              </Link>
            </li>
            <li style={{ marginBottom: '0.8rem' }}>
              <Link href="/contact" style={{ color: 'white', textDecoration: 'none', opacity: 0.9 }}>
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* COLONNE 3 - CONTACT & SOCIAL */}
        <div>
          <h4 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            marginBottom: '1.2rem'
          }}>
            Contact
          </h4>
          <p style={{ opacity: 0.9, marginBottom: '0.8rem' }}>
            Email : saidaneemanel@gmail.com
          </p>
          <p style={{ opacity: 0.9, marginBottom: '1.5rem' }}>
            Téléphone : +216 99 043 314
          </p>

          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="https://instagram.com/the__m__touch" target="_blank" rel="noopener noreferrer" style={{ color: 'white' }}>
              <i data-feather="instagram" style={{ width: '32px', height: '32px' }}></i>
            </a>
            <a href="https://facebook.com/themtouch" target="_blank" rel="noopener noreferrer" style={{ color: 'white' }}>
              <i data-feather="facebook" style={{ width: '32px', height: '32px' }}></i>
            </a>
            <a href="https://tiktok.com/@themtouch" target="_blank" rel="noopener noreferrer" style={{ color: 'white' }}>
              <i data-feather="music" style={{ width: '32px', height: '32px' }}></i>
            </a>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div style={{
        marginTop: '4rem',
        paddingTop: '2rem',
        borderTop: '1px solid rgba(255,255,255,0.25)',
        fontSize: '1rem',
        opacity: 0.8,
        textAlign: 'center'
      }}>
        © {new Date().getFullYear()} The M Touch • Créé à Sousse avec amour 💖 • Tous droits réservés
      </div>
    </footer>
  );
}