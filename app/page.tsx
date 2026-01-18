// app/page.tsx
"use client";

import Link from "next/link";
import { useEffect } from "react";
import Footer from "./components/Footer";

export default function Home() {
  // CHARGE FEATHER ICONS (couleur rose/or, glow)
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://unpkg.com/feather-icons";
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

  useEffect(() => {
    // Charge le script Instagram une seule fois, APRÈS hydratation
    if (!document.getElementById("instagram-embed-script")) {
      const script = document.createElement("script");
      script.id = "instagram-embed-script";
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []); // ← Exécuté une seule fois après montage

  return (
    <div
      style={{
        paddingTop: "80px",
        minHeight: "100vh",
        background: "#FFF0F6",
        fontFamily: "Poppins, sans-serif"
      }}
    >
      {/* HERO TUNISIENNE */}
      <section
        style={{
          padding: "6rem 1rem",
          background: "linear-gradient(to bottom, #FFF0F6, #FFE4E1)"
        }}
      >
        <div
          style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}
        >
          <div
            style={{
              marginBottom: "2.5rem",
              display: "flex",
              justifyContent: "center",
              gap: "1.8rem"
            }}
          >
            <i
              data-feather="zap"
              style={{
                width: "50px",
                height: "50px",
                color: "#FF1493",
                filter: "drop-shadow(0 0 10px rgba(255,20,147,0.6))"
              }}
            ></i>
            <i
              data-feather="heart"
              style={{
                width: "70px",
                height: "70px",
                color: "#DFBD69",
                filter: "drop-shadow(0 0 12px rgba(255,215,0,0.7))"
              }}
            ></i>
            <i
              data-feather="zap"
              style={{
                width: "50px",
                height: "50px",
                color: "#FF1493",
                filter: "drop-shadow(0 0 10px rgba(255,20,147,0.6))"
              }}
            ></i>
          </div>

          <h1
            style={{
              fontSize: "6rem",
              fontWeight: "900",
              background: "linear-gradient(135deg, #FF1493, #FF69B4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1.5rem",
              textShadow: "0 4px 15px rgba(255,20,147,0.3)"
            }}
          >
            The M Touch
          </h1>

          <p
            style={{
              fontSize: "1.6rem",
              color: "#D81B60",
              marginBottom: "3rem",
              maxWidth: "800px",
              margin: "0 auto 3rem",
              fontWeight: "600"
            }}
          >
            Bijoux faits main • Maquillage glowy • Accessoires adorables
          </p>

          <Link
            href="/login"
            style={{
              fontSize: "1.4rem",
              padding: "1.4rem 4rem",
              background: "linear-gradient(135deg, #FF1493, #FF69B4)",
              color: "white",
              textDecoration: "none",
              borderRadius: "50px",
              display: "inline-flex",
              alignItems: "center",
              gap: "1rem",
              boxShadow: "0 10px 30px rgba(255,20,147,0.5)",
              fontWeight: "bold"
            }}
          >
            <i data-feather="zap" style={{ width: "28px", height: "28px" }}></i>
            Découvrir la boutique
            <i data-feather="zap" style={{ width: "28px", height: "28px" }}></i>
          </Link>
        </div>
      </section>

      {/* CATÉGORIES */}
      <section style={{ padding: "5rem 1rem" }}>
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gap: "3rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))"
          }}
        >
          <Link href="/login?category=bijoux" style={{ textDecoration: "none" }}>
            <div
              style={{
                border: "3px solid #FF1493",
                borderRadius: "32px",
                padding: "3rem",
                background: "white",
                boxShadow: "0 10px 30px rgba(255,20,147,0.1)",
                textAlign: "center",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-8px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }
            >
              <i
                data-feather="gift"
                style={{
                  width: "100px",
                  height: "100px",
                  color: "#FF1493",
                  marginBottom: "1.5rem"
                }}
              ></i>
              <h3
                style={{
                  fontSize: "2.5rem",
                  fontWeight: "bold",
                  color: "#FF1493",
                  marginBottom: "0.8rem"
                }}
              >
                Bijoux
              </h3>
              <p
                style={{
                  color: "#D81B60",
                  fontSize: "1.2rem",
                  fontWeight: "500"
                }}
              >
                Colliers • Boucles • Bracelets • Bagues • Charms
              </p>
            </div>
          </Link>

          <Link
            href="/login?category=maquillage"
            style={{ textDecoration: "none" }}
          >
            <div
              style={{
                border: "3px solid #DFBD69",
                borderRadius: "32px",
                padding: "3rem",
                background: "white",
                boxShadow: "0 10px 30px rgba(255,215,0,0.15)",
                textAlign: "center",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-8px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }
            >
              <i
                data-feather="droplet"
                style={{
                  width: "100px",
                  height: "100px",
                  color: "#DFBD69",
                  marginBottom: "1.5rem"
                }}
              ></i>
              <h3
                style={{
                  fontSize: "2.5rem",
                  fontWeight: "bold",
                  color: "#DFBD69",
                  marginBottom: "0.8rem"
                }}
              >
                Maquillage
              </h3>
              <p
                style={{
                  color: "#DFBD69",
                  fontSize: "1.2rem",
                  fontWeight: "500"
                }}
              >
                Rouges • Gloss • Palettes • Highlighters • Poudres
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* VALEURS */}
      <section style={{ padding: "5rem 1rem", background: "#FFF8F0" }}>
        <div
          style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}
        >
          <h2
            style={{
              fontSize: "3rem",
              fontWeight: "bold",
              color: "#FF1493",
              marginBottom: "3rem"
            }}
          >
            Pourquoi nous choisir ?
          </h2>
          <div
            style={{
              display: "grid",
              gap: "2.5rem",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))"
            }}
          >
            {[
              {
                title: "Fait avec amour",
                desc: "Au Tunisie, par des artisanes passionnées",
                icon: "heart"
              },
              {
                title: "Livraison 48h",
                desc: "Partout au Tunisie, emballage soigné",
                icon: "truck"
              },
              {
                title: "Petits prix",
                desc: "Pour toutes les queens, sans compromis",
                icon: "tag"
              },
              {
                title: "Qualité premium",
                desc: "Matériaux nobles, finitions parfaites",
                icon: "award"
              }
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  background: "white",
                  padding: "2.5rem",
                  borderRadius: "28px",
                  boxShadow: "0 10px 30px rgba(255,105,180,0.1)",
                  border: "2px dashed #FF69B4"
                }}
              >
                <i
                  data-feather={item.icon}
                  style={{
                    width: "70px",
                    height: "70px",
                    color: "#FF1493",
                    margin: "0 auto 1.5rem",
                    display: "block"
                  }}
                ></i>
                <h3
                  style={{
                    fontWeight: "bold",
                    color: "#FF1493",
                    marginBottom: "0.8rem",
                    fontSize: "1.4rem"
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    color: "#D81B60",
                    fontWeight: "500",
                    fontSize: "1.1rem"
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TÉMOIGNAGES */}
      <section style={{ padding: "5rem 1rem", background: "white" }}>
        <div
          style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}
        >
          <h2
            style={{
              fontSize: "3rem",
              fontWeight: "bold",
              color: "#FF1493",
              marginBottom: "3rem"
            }}
          >
            Elles adorent
          </h2>
          <div
            style={{
              display: "grid",
              gap: "2rem",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))"
            }}
          >
            {[
              {
                name: "Feyza",
                text: "Les bijoux sont trop mignons ! J'ai pris 3 colliers",
                stars: 5
              },
              {
                name: "Sara",
                text: "Livraison en 24h à Tunis, emballage rose trop cute",
                stars: 5
              },
              {
                name: "Manar",
                text: "Le gloss fraise est mon nouveau coup de cœur",
                stars: 5
              },
              {
                name: "Nour",
                text: "Prix doux et qualité au top, je recommande !",
                stars: 5
              }
            ].map((t, i) => (
              <div
                key={i}
                style={{
                  borderLeft: "6px solid #FF69B4",
                  padding: "2rem",
                  borderRadius: "20px",
                  background: "white"
                }}
              >
                <p
                  style={{
                    fontStyle: "italic",
                    color: "#FF1493",
                    marginBottom: "1rem",
                    fontSize: "1.1rem",
                    lineHeight: "1.6"
                  }}
                >
                  {t.text}
                </p>
                <p
                  style={{
                    fontWeight: "bold",
                    color: "#FF69B4",
                    marginBottom: "0.5rem"
                  }}
                >
                  - {t.name}
                </p>
                <div style={{ color: "#FFD700", fontSize: "1.3rem" }}>
                  {"★★★★★".substring(0, t.stars)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM */}
      {/* SECTION INSTAGRAM – 100% GRATUITE, VRAIS POSTS LUXUEUX */}
      <section
        style={{
          padding: "5rem 1rem",
          background: "#FFE4E1"
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            textAlign: "center"
          }}
        >
          <h2
            style={{
              fontSize: "3rem",
              fontWeight: "900",
              color: "#FF1493",
              marginBottom: "1rem",
              position: "relative",
              display: "inline-block"
            }}
          >
            Suis-nous sur Instagram
            <span
              style={{
                position: "absolute",
                bottom: "-12px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "200px",
                height: "6px",
                background: "linear-gradient(135deg, #FF1493, #FF69B4)",
                borderRadius: "3px"
              }}
            ></span>
          </h2>

          <p
            style={{
              color: "#D81B60",
              fontSize: "1.6rem",
              marginBottom: "2.5rem",
              fontWeight: "600"
            }}
          >
            @the__m__touch ✨ Découvrez nos dernières créations en direct !
          </p>

          {/* GRILLE DES 6 POSTS */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "2.5rem"
            }}
          >
            {/* POST 1 */}
            <div
              style={{
                borderRadius: "32px",
                overflow: "hidden",
                boxShadow: "0 15px 40px rgba(255,105,180,0.2)",
                background: "white"
              }}
            >
              <blockquote
                className="instagram-media"
                data-instgrm-captioned
                data-instgrm-permalink="https://www.instagram.com/p/DPl6yOlCDtA/"
                data-instgrm-version="14"
                style={{
                  background: "#FFF",
                  border: 0,
                  borderRadius: "3px",
                  boxShadow:
                    "0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)",
                  margin: "1px",
                  maxWidth: "540px",
                  minWidth: "326px",
                  padding: 0,
                  width: "100%"
                }}
              >
                <div style={{ padding: "16px" }}>
                  <a
                    href="https://www.instagram.com/p/DPl6yOlCDtA/"
                    style={{
                      background: "#FFFFFF",
                      lineHeight: 0,
                      padding: "0 0",
                      textAlign: "center",
                      textDecoration: "none",
                      width: "100%"
                    }}
                    target="_blank"
                  >
                    <div style={{ padding: "0" }}></div>
                  </a>
                </div>
              </blockquote>
            </div>

            {/* POST 2 */}
            <div
              style={{
                borderRadius: "32px",
                overflow: "hidden",
                boxShadow: "0 15px 40px rgba(255,105,180,0.2)",
                background: "white"
              }}
            >
              <blockquote
                className="instagram-media"
                data-instgrm-captioned
                data-instgrm-permalink="https://www.instagram.com/p/DPobaMWCChv/"
                data-instgrm-version="14"
                style={{
                  background: "#FFF",
                  border: 0,
                  borderRadius: "3px",
                  boxShadow:
                    "0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)",
                  margin: "1px",
                  maxWidth: "540px",
                  minWidth: "326px",
                  padding: 0,
                  width: "100%"
                }}
              >
                <div style={{ padding: "16px" }}>
                  <a
                    href="https://www.instagram.com/p/DPobaMWCChv/"
                    style={{
                      background: "#FFFFFF",
                      lineHeight: 0,
                      padding: "0 0",
                      textAlign: "center",
                      textDecoration: "none",
                      width: "100%"
                    }}
                    target="_blank"
                  >
                    <div style={{ padding: "0" }}></div>
                  </a>
                </div>
              </blockquote>
            </div>

            {/* POST 3 */}
            <div
              style={{
                borderRadius: "32px",
                overflow: "hidden",
                boxShadow: "0 15px 40px rgba(255,105,180,0.2)",
                background: "white"
              }}
            >
              <blockquote
                className="instagram-media"
                data-instgrm-captioned
                data-instgrm-permalink="https://www.instagram.com/p/DNIgLcuIts6/"
                data-instgrm-version="14"
                style={{
                  background: "#FFF",
                  border: 0,
                  borderRadius: "3px",
                  boxShadow:
                    "0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)",
                  margin: "1px",
                  maxWidth: "540px",
                  minWidth: "326px",
                  padding: 0,
                  width: "100%"
                }}
              >
                <div style={{ padding: "16px" }}>
                  <a
                    href="https://www.instagram.com/p/DNIgLcuIts6/"
                    style={{
                      background: "#FFFFFF",
                      lineHeight: 0,
                      padding: "0 0",
                      textAlign: "center",
                      textDecoration: "none",
                      width: "100%"
                    }}
                    target="_blank"
                  >
                    <div style={{ padding: "0" }}></div>
                  </a>
                </div>
              </blockquote>
            </div>

            {/* POST 4 */}
            <div
              style={{
                borderRadius: "32px",
                overflow: "hidden",
                boxShadow: "0 15px 40px rgba(255,105,180,0.2)",
                background: "white"
              }}
            >
              <blockquote
                className="instagram-media"
                data-instgrm-captioned
                data-instgrm-permalink="https://www.instagram.com/p/DNqBQg3o1aX/"
                data-instgrm-version="14"
                style={{
                  background: "#FFF",
                  border: 0,
                  borderRadius: "3px",
                  boxShadow:
                    "0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)",
                  margin: "1px",
                  maxWidth: "540px",
                  minWidth: "326px",
                  padding: 0,
                  width: "100%"
                }}
              >
                <div style={{ padding: "16px" }}>
                  <a
                    href="https://www.instagram.com/p/DNqBQg3o1aX/"
                    style={{
                      background: "#FFFFFF",
                      lineHeight: 0,
                      padding: "0 0",
                      textAlign: "center",
                      textDecoration: "none",
                      width: "100%"
                    }}
                    target="_blank"
                  >
                    <div style={{ padding: "0" }}></div>
                  </a>
                </div>
              </blockquote>
            </div>

            {/* POST 5 */}
            <div
              style={{
                borderRadius: "32px",
                overflow: "hidden",
                boxShadow: "0 15px 40px rgba(255,105,180,0.2)",
                background: "white"
              }}
            >
              <blockquote
                className="instagram-media"
                data-instgrm-captioned
                data-instgrm-permalink="https://www.instagram.com/p/DPLxiskCGek/"
                data-instgrm-version="14"
                style={{
                  background: "#FFF",
                  border: 0,
                  borderRadius: "3px",
                  boxShadow:
                    "0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)",
                  margin: "1px",
                  maxWidth: "540px",
                  minWidth: "326px",
                  padding: 0,
                  width: "100%"
                }}
              >
                <div style={{ padding: "16px" }}>
                  <a
                    href="https://www.instagram.com/p/DPLxiskCGek/"
                    style={{
                      background: "#FFFFFF",
                      lineHeight: 0,
                      padding: "0 0",
                      textAlign: "center",
                      textDecoration: "none",
                      width: "100%"
                    }}
                    target="_blank"
                  >
                    <div style={{ padding: "0" }}></div>
                  </a>
                </div>
              </blockquote>
            </div>

            {/* POST 6 */}
            <div
              style={{
                borderRadius: "32px",
                overflow: "hidden",
                boxShadow: "0 15px 40px rgba(255,105,180,0.2)",
                background: "white"
              }}
            >
              <blockquote
                className="instagram-media"
                data-instgrm-captioned
                data-instgrm-permalink="https://www.instagram.com/p/DPlXqvjiI7A/"
                data-instgrm-version="14"
                style={{
                  background: "#FFF",
                  border: 0,
                  borderRadius: "3px",
                  boxShadow:
                    "0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)",
                  margin: "1px",
                  maxWidth: "540px",
                  minWidth: "326px",
                  padding: 0,
                  width: "100%"
                }}
              >
                <div style={{ padding: "16px" }}>
                  <a
                    href="https://www.instagram.com/p/DPlXqvjiI7A/"
                    style={{
                      background: "#FFFFFF",
                      lineHeight: 0,
                      padding: "0 0",
                      textAlign: "center",
                      textDecoration: "none",
                      width: "100%"
                    }}
                    target="_blank"
                  >
                    <div style={{ padding: "0" }}></div>
                  </a>
                </div>
              </blockquote>
            </div>
          </div>

          {/* Bouton vers Instagram */}
          <Link
            href="https://www.instagram.com/the__m__touch/"
            target="_blank"
            style={{
              display: "inline-block",
              marginTop: "3.5rem",
              padding: "1.4rem 4rem",
              background: "linear-gradient(135deg, #FF1493, #FF69B4)",
              color: "white",
              fontSize: "1.6rem",
              fontWeight: "bold",
              borderRadius: "50px",
              textDecoration: "none",
              boxShadow: "0 12px 35px rgba(255,20,147,0.5)",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow =
                "0 18px 45px rgba(255,20,147,0.6)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow =
                "0 12px 35px rgba(255,20,147,0.5)";
            }}
          >
            <i
              data-feather="instagram"
              style={{
                width: "32px",
                height: "32px",
                marginRight: "1rem",
                verticalAlign: "middle"
              }}
            ></i>
            Voir tous nos posts sur Instagram
          </Link>
        </div>
      </section>

      {/* Script Instagram Embed – À METTRE UNE SEULE FOIS (à la fin de la page ou dans layout) */}

      {/* CTA FINAL */}
      <section
        style={{
          padding: "7rem 1rem",
          background: "linear-gradient(135deg, #FF1493, #FFD700)"
        }}
      >
        <div
          style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}
        >
          <h2
            style={{
              fontSize: "4.5rem",
              fontWeight: "900",
              color: "white",
              marginBottom: "1.5rem",
              textShadow: "0 4px 20px rgba(0,0,0,0.3)"
            }}
          >
            Prête à briller ?
          </h2>
          <p
            style={{
              fontSize: "1.8rem",
              color: "white",
              marginBottom: "3rem",
              fontWeight: "600"
            }}
          >
            Rejoins des milliers de queens qui brillent avec The M Touch
          </p>
          <Link
            href="/register"
            style={{
              background: "white",
              color: "#FF1493",
              fontSize: "1.6rem",
              padding: "1.8rem 6rem",
              boxShadow: "0 15px 40px rgba(255,20,147,0.6)",
              borderRadius: "60px",
              fontWeight: "bold",
              textDecoration: "none"
            }}
          >
            Voir toute la boutique
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
