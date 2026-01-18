// app/about/page.tsx
"use client";

import Link from 'next/link';
import { useEffect } from 'react';

export default function About() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/feather-icons';
    script.async = true;
    script.onload = () => {
      if (window.feather) window.feather.replace();
    };
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div style={{ 
      paddingTop: '80px', 
      minHeight: '100vh', 
      background: '#FFF0F6', 
      fontFamily: 'Poppins, sans-serif' 
    }}>
      {/* NOTRE HISTOIRE */}
      <section style={{ padding: '5rem 1rem', background: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ 
            display: 'grid', 
            gap: '4rem', 
            gridTemplateColumns: '1fr 1fr' 
          }}>
            <div>
              <h2 style={{ 
                fontSize: '3.5rem', 
                fontWeight: '900', 
                color: '#FF1493', 
                marginBottom: '1.5rem',
                position: 'relative',
                display: 'inline-block'
              }}>
                Qui sommes-nous ?
                <span style={{ 
                  position: 'absolute', 
                  bottom: '-12px', 
                  left: '50%', 
                  transform: 'translateX(-50%)',
                  width: '150px',
                  height: '6px',
                  background: 'linear-gradient(135deg, #FF1493, #FF69B4)',
                  borderRadius: '3px'
                }}></span>
              </h2>

              <p style={{ 
                fontSize: '1.4rem', 
                color: '#333', 
                lineHeight: '2', 
                marginBottom: '1.5rem' 
              }}>
                The M Touch est née d’un rêve simple : offrir aux femmes tunisiennes et du monde entier des bijoux, accessoires et maquillages qui durent, qui brillent, et qui restent beaux au quotidien.
              </p>

              <p style={{ 
                fontSize: '1.4rem', 
                color: '#333', 
                lineHeight: '2', 
                marginBottom: '1.5rem' 
              }}>
                Nos pièces sont inoxydables et de qualité top – que ce soit pour les bijoux, les accessoires ou même les maquillages et joujoux du quotidien. Chaque création est pensée pour briller longtemps, sans ternir, sans allergie, et avec un prix doux pour toutes les queens.
              </p>

              <p style={{ 
                fontSize: '1.6rem', 
                color: '#FF1493', 
                fontWeight: 'bold', 
                fontStyle: 'italic', 
                marginTop: '2rem' 
              }}>
                Chaque produit raconte une histoire... la vôtre commence ici ✨
              </p>
            </div>

            <div style={{ 
              position: 'relative', 
              borderRadius: '32px', 
              overflow: 'hidden', 
              boxShadow: '0 20px 50px rgba(255,105,180,0.2)' 
            }}>
              <img 
                src="/WORK.jpeg" // ← TA PHOTO ICI (place WORK.jpeg dans public/)
                alt="Manel Saidane, fondatrice The M Touch"
                style={{ width: '100%', height: 'auto', display: 'block' }} 
              />
              <div style={{
                position: 'absolute',
                bottom: '2rem',
                left: '2rem',
                background: 'rgba(255,255,255,0.9)',
                padding: '1.5rem 2rem',
                borderRadius: '20px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                textAlign: 'center'
              }}>
                <p style={{ 
                  fontSize: '2.2rem', 
                  fontWeight: '900', 
                  color: '#FF1493',
                  margin: 0 
                }}>
                  Manel Saidane
                </p>
                <p style={{ 
                  fontSize: '1.2rem', 
                  color: '#666', 
                  marginTop: '0.3rem' 
                }}>
                  Fondatrice de The M Touch
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALEURS */}
      <section style={{ padding: '5rem 1rem', background: '#FFF8F0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ 
            fontSize: '3.5rem', 
            fontWeight: '900', 
            color: '#FF1493', 
            marginBottom: '3rem',
            position: 'relative',
            display: 'inline-block'
          }}>
            Pourquoi The M Touch ?
            <span style={{ 
              position: 'absolute', 
              bottom: '-15px', 
              left: '50%', 
              transform: 'translateX(-50%)',
              width: '200px',
              height: '6px',
              background: 'linear-gradient(135deg, #FF1493, #FF69B4)',
              borderRadius: '3px'
            }}></span>
          </h2>

          <div style={{ 
            display: 'grid', 
            gap: '3rem', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' 
          }}>
            {[
              { title: "Inoxydable & Durable", desc: "Résiste à l'eau, sueur, maquillage – reste brillant longtemps", icon: "shield" },
              { title: "Qualité Premium", desc: "Matériaux nobles, finitions parfaites, sans allergie", icon: "award" },
              { title: "Prix Doux", desc: "Luxe accessible pour toutes les queens", icon: "tag" },
              { title: "Créé avec Passion", desc: "Chaque détail pensé pour te faire briller", icon: "heart" }
            ].map((item, i) => (
              <div key={i} style={{ 
                background: 'white', 
                padding: '3rem 2rem',
                borderRadius: '32px',
                boxShadow: '0 15px 40px rgba(255,105,180,0.15)'
              }}>
                <i 
                  data-feather={item.icon} 
                  style={{ 
                    width: '90px', 
                    height: '90px', 
                    color: '#FF1493',
                    marginBottom: '1.5rem'
                  }} 
                />
                <h3 style={{ 
                  fontSize: '2.2rem', 
                  fontWeight: '900', 
                  color: '#FF1493', 
                  marginBottom: '1rem' 
                }}>
                  {item.title}
                </h3>
                <p style={{ 
                  color: '#D81B60', 
                  fontSize: '1.3rem' 
                }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section style={{ 
        padding: '7rem 1rem', 
        background: 'linear-gradient(135deg, #FF1493, #FFD700)' 
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ 
            fontSize: '4.5rem', 
            fontWeight: '900', 
            color: 'white', 
            marginBottom: '1.5rem',
            textShadow: '0 4px 20px rgba(0,0,0,0.3)'
          }}>
            Prête à briller ?
          </h2>
          <p style={{ 
            fontSize: '1.8rem', 
            color: 'white', 
            marginBottom: '3rem', 
            fontWeight: '600' 
          }}>
            Rejoins les queens qui portent The M Touch tous les jours
          </p>
          <Link 
            href="/" 
            style={{ 
              background: 'white', 
              color: '#FF1493', 
              fontSize: '1.8rem', 
              padding: '1.8rem 6rem',
              boxShadow: '0 15px 40px rgba(255,20,147,0.6)',
              borderRadius: '60px',
              fontWeight: 'bold',
              textDecoration: 'none'
            }}
          >
            Découvrir la boutique
          </Link>
        </div>
      </section>
    </div>
  );
}