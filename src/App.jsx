import { useState, useEffect, useRef } from "react";

const heroImages = Array.from({ length: 35 }, (_, i) => `/ezgif-frame-${String(i + 1).padStart(3, "0")}.png`);

const amenidades = [
  { icon: "🏊", title: "Piscina Coberta", desc: "Raia de 25m com vista para o jardim" },
  { icon: "🌊", title: "Piscina Descoberta", desc: "Adults e infantil com deck e paisagismo tropical" },
  { icon: "💆", title: "SPA & Sauna", desc: "Ambiente de silêncio e contemplação" },
  { icon: "🏋️", title: "Fitness", desc: "Equipamentos premium com vista panorâmica" },
  { icon: "🎾", title: "Quadra de Tênis", desc: "Saibro com lounge exclusivo" },
  { icon: "🎉", title: "Salão de Festas", desc: "Espaço nobre com jardim integrado" },
  { icon: "🍽️", title: "Gourmet", desc: "Ambiente gastronômico de alto padrão" },
  { icon: "🎨", title: "Galeria de Arte", desc: "Espaço cultural curado no coração do condomínio" },
  { icon: "🧒", title: "Brinquedoteca", desc: "Espaço lúdico e encantador para crianças" },
  { icon: "🚗", title: "Port Cochere", desc: "Chegada privativa iluminada e sofisticada" },
  { icon: "💄", title: "Beauty Room", desc: "Espaço de cuidado e bem-estar" },
  { icon: "🐾", title: "Pet Place", desc: "Área dedicada aos seus companheiros" },
];

const plantas = [
  {
    tipo: "Apartamento",
    metragem: "283 m²",
    suites: "4 suítes",
    torre: "Torre 2 · Final 01",
    destaques: ["Hall privativo com 2 elevadores", "Persiana automatizada", "Banho máster com banheira", "Sala íntima"],
    img: "/planta_283.jpg",
  },
  {
    tipo: "Apartamento",
    metragem: "345 m²",
    suites: "4 suítes",
    torre: "Torre 2 · Final 02",
    destaques: ["Closet amplo", "Sala de almoço", "Sala íntima", "Banho Sr/Sra independentes"],
    img: "/planta_345.jpg",
  },
  {
    tipo: "Apartamento",
    metragem: "416 m²",
    suites: "4 suítes",
    torre: "Torre 1 · Final 01",
    destaques: ["Terraço íntimo", "Antessala para máster", "Office", "Sala ampliada"],
    img: "/planta_416.jpg",
  },
  {
    tipo: "Duplex",
    metragem: "527 m²",
    suites: "4 suítes",
    torre: "Torre 2 · Final 01",
    destaques: ["Previsão para piscina privativa", "Elevador privativo", "2 dorms. de serviço", "Copa noturna"],
    img: "/planta_527.jpg",
  },
  {
    tipo: "Duplex",
    metragem: "649 m²",
    suites: "4 suítes",
    torre: "Torre 2 · Final 02",
    destaques: ["Piscina privativa", "Terraço íntimo duplo", "Closet amplo", "Roupeiro Walk-In"],
    img: "/planta_649.jpg",
  },
  {
    tipo: "Duplex",
    metragem: "770 m²",
    suites: "4 suítes",
    torre: "Torre 1 · Final 01",
    destaques: ["Maior unidade do empreendimento", "Gourmet com churrasqueira", "Vestiário piscina", "Sala de almoço"],
    img: "/planta_770.jpg",
  },
  {
    tipo: "Casa",
    metragem: "442 m²",
    suites: "4 suítes",
    torre: "Torre 2 · 3º e 4º Pav.",
    destaques: ["Piscina entregue", "Vestiário privativo", "Plataforma privativa", "Churrasqueira"],
    img: "/planta_442.jpg",
  },
  {
    tipo: "Casa",
    metragem: "569 m²",
    suites: "4 suítes",
    torre: "Torre 2 · 2º e 3º Pav.",
    destaques: ["Piscina privativa", "Terraço descoberto", "Closet Sr/Sra", "Plataforma privativa"],
    img: "/planta_569.jpg",
  },
];

const GalerieLogo = () => (
  <svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg" style={{ width: "180px", height: "auto" }}>
    <text
      x="10"
      y="22"
      fontFamily="'Cormorant Garamond', Georgia, serif"
      fontSize="13"
      letterSpacing="6"
      fill="#C9A96E"
      fontStyle="italic"
    >
      LA
    </text>
    <text
      x="10"
      y="50"
      fontFamily="'Cormorant Garamond', Georgia, serif"
      fontSize="28"
      letterSpacing="8"
      fill="#F5F0E8"
      fontWeight="300"
    >
      GALERIE
    </text>
    <line x1="10" y1="30" x2="190" y2="30" stroke="#C9A96E" strokeWidth="0.5" opacity="0.6" />
  </svg>
);

export default function LaGalerie() {
  const [currentImage, setCurrentImage] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [navVisible, setNavVisible] = useState(false);
  const [activePlanta, setActivePlanta] = useState(0);
  const [formData, setFormData] = useState({ nome: "", telefone: "", email: "", interesse: "" });
  const [formSent, setFormSent] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@200;300;400&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sy = window.scrollY;
      setScrollY(sy);
      setNavVisible(sy > 80);

      if (heroRef.current) {
        const heroH = heroRef.current.offsetHeight;
        const progress = Math.min(sy / heroH, 1);
        const idx = Math.min(Math.floor(progress * heroImages.length), heroImages.length - 1);
        setCurrentImage(idx);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleForm = (e) => {
    e.preventDefault();
    setFormSent(true);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const styles = {
    root: {
      fontFamily: "'Jost', sans-serif",
      background: "#0E0D0B",
      color: "#F5F0E8",
      overflowX: "clip",
    },
    nav: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      padding: "20px 60px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: navVisible ? "rgba(14,13,11,0.95)" : "transparent",
      borderBottom: navVisible ? "1px solid rgba(201,169,110,0.2)" : "none",
      transition: "all 0.4s ease",
      backdropFilter: navVisible ? "blur(12px)" : "none",
    },
    navLinks: {
      display: "flex",
      gap: "40px",
      listStyle: "none",
      margin: 0,
      padding: 0,
    },
    navLink: {
      color: "#D4C4A0",
      textDecoration: "none",
      fontSize: "11px",
      letterSpacing: "3px",
      fontWeight: 300,
      cursor: "pointer",
      transition: "color 0.3s",
    },
    hero: {
      height: "600vh",
      position: "relative",
    },
    heroSticky: {
      position: "sticky",
      top: 0,
      height: "100vh",
      overflow: "hidden",
    },
    heroImg: (i) => ({
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      opacity: currentImage === i ? 1 : 0,
      transition: "opacity 0.8s ease",
    }),
    heroOverlay: {
      position: "absolute",
      inset: 0,
      background: "linear-gradient(to bottom, rgba(14,13,11,0.3) 0%, rgba(14,13,11,0.1) 40%, rgba(14,13,11,0.7) 100%)",
    },
    heroContent: {
      position: "absolute",
      bottom: "10%",
      left: "8%",
      right: "8%",
    },
    heroEyebrow: {
      fontSize: "11px",
      letterSpacing: "6px",
      color: "#C9A96E",
      marginBottom: "16px",
      fontWeight: 300,
    },
    heroTitle: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "clamp(48px, 8vw, 100px)",
      fontWeight: 300,
      lineHeight: 1,
      color: "#F5F0E8",
      margin: "0 0 8px",
      letterSpacing: "2px",
    },
    heroSub: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "clamp(18px, 2.5vw, 28px)",
      fontStyle: "italic",
      color: "#C9A96E",
      margin: "0 0 32px",
    },
    heroCta: {
      display: "inline-block",
      padding: "14px 40px",
      border: "1px solid #C9A96E",
      color: "#C9A96E",
      fontSize: "10px",
      letterSpacing: "4px",
      cursor: "pointer",
      background: "transparent",
      transition: "all 0.3s",
      fontFamily: "'Jost', sans-serif",
      fontWeight: 300,
    },
    scrollIndicator: {
      position: "absolute",
      bottom: "4%",
      right: "8%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "8px",
    },
    scrollDots: {
      display: "flex",
      gap: "6px",
    },
    dot: (active) => ({
      width: active ? "20px" : "6px",
      height: "2px",
      background: active ? "#C9A96E" : "rgba(201,169,110,0.4)",
      transition: "all 0.4s",
      borderRadius: "2px",
    }),
    section: {
      padding: "120px 8%",
    },
    sectionLabel: {
      fontSize: "10px",
      letterSpacing: "5px",
      color: "#C9A96E",
      marginBottom: "24px",
      fontWeight: 300,
    },
    sectionTitle: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "clamp(36px, 5vw, 64px)",
      fontWeight: 300,
      lineHeight: 1.1,
      marginBottom: "24px",
      color: "#F5F0E8",
    },
    sectionText: {
      fontSize: "15px",
      lineHeight: 1.9,
      color: "#A89880",
      fontWeight: 300,
      maxWidth: "600px",
    },
    divider: {
      width: "60px",
      height: "1px",
      background: "#C9A96E",
      margin: "32px 0",
      opacity: 0.6,
    },
    sobreGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "80px",
      alignItems: "center",
    },
    sobreImg: {
      width: "100%",
      aspectRatio: "3/4",
      objectFit: "cover",
      filter: "brightness(0.9)",
    },
    sobreStat: {
      display: "flex",
      gap: "48px",
      marginTop: "48px",
    },
    statNum: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "48px",
      color: "#C9A96E",
      fontWeight: 300,
      lineHeight: 1,
    },
    statLabel: {
      fontSize: "10px",
      letterSpacing: "3px",
      color: "#7A6E60",
      marginTop: "6px",
      fontWeight: 300,
    },
    amenGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
      gap: "1px",
      background: "rgba(201,169,110,0.15)",
      border: "1px solid rgba(201,169,110,0.15)",
      marginTop: "60px",
    },
    amenCard: {
      padding: "36px 32px",
      background: "#0E0D0B",
      transition: "background 0.3s",
    },
    amenIcon: {
      fontSize: "24px",
      marginBottom: "16px",
    },
    amenTitle: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "20px",
      color: "#F5F0E8",
      marginBottom: "8px",
      fontWeight: 400,
    },
    amenDesc: {
      fontSize: "12px",
      color: "#7A6E60",
      lineHeight: 1.7,
      fontWeight: 300,
      letterSpacing: "0.5px",
    },
    plantasWrap: {
      marginTop: "60px",
    },
    plantasTabs: {
      display: "flex",
      gap: "0",
      flexWrap: "wrap",
      borderBottom: "1px solid rgba(201,169,110,0.2)",
      marginBottom: "0",
    },
    plantaTab: (active) => ({
      padding: "16px 28px",
      cursor: "pointer",
      fontSize: "11px",
      letterSpacing: "2px",
      fontWeight: 300,
      color: active ? "#C9A96E" : "#5A5248",
      background: "transparent",
      border: "none",
      borderBottom: active ? "2px solid #C9A96E" : "2px solid transparent",
      transition: "all 0.3s",
      fontFamily: "'Jost', sans-serif",
      marginBottom: "-1px",
    }),
    plantaContent: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "0",
      background: "rgba(201,169,110,0.05)",
      border: "1px solid rgba(201,169,110,0.15)",
    },
    plantaImgWrap: {
      background: "#141210",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "400px",
      position: "relative",
      overflow: "hidden",
    },
    plantaImg: {
      width: "100%",
      height: "100%",
      objectFit: "contain",
      padding: "24px",
    },
    plantaPlaceholder: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "12px",
      color: "#3A3530",
      fontSize: "12px",
      letterSpacing: "3px",
      height: "100%",
      minHeight: "400px",
    },
    plantaInfo: {
      padding: "60px 48px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    },
    plantaTipo: {
      fontSize: "10px",
      letterSpacing: "4px",
      color: "#C9A96E",
      marginBottom: "8px",
      fontWeight: 300,
    },
    plantaMetragem: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "64px",
      fontWeight: 300,
      color: "#F5F0E8",
      lineHeight: 1,
      marginBottom: "8px",
    },
    plantaSuites: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "20px",
      fontStyle: "italic",
      color: "#C9A96E",
      marginBottom: "4px",
    },
    plantaTorre: {
      fontSize: "11px",
      letterSpacing: "2px",
      color: "#5A5248",
      marginBottom: "40px",
      fontWeight: 300,
    },
    plantaDestList: {
      listStyle: "none",
      padding: 0,
      margin: "0 0 40px",
      display: "flex",
      flexDirection: "column",
      gap: "12px",
    },
    plantaDestItem: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      fontSize: "13px",
      color: "#A89880",
      fontWeight: 300,
    },
    plantaDot: {
      width: "4px",
      height: "4px",
      background: "#C9A96E",
      borderRadius: "50%",
      flexShrink: 0,
    },
    mapSection: {
      background: "#080807",
    },
    mapWrap: {
      position: "relative",
    },
    mapFrame: {
      width: "100%",
      height: "480px",
      border: "none",
      filter: "grayscale(80%) contrast(1.1) brightness(0.7)",
    },
    mapOverlay: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "linear-gradient(to right, rgba(14,13,11,0.9) 0%, rgba(14,13,11,0.3) 50%, transparent 100%)",
      display: "flex",
      alignItems: "center",
      padding: "0 8%",
    },
    mapInfo: {
      maxWidth: "400px",
    },
    mapAddress: {
      fontSize: "14px",
      color: "#A89880",
      lineHeight: 1.8,
      fontWeight: 300,
      marginTop: "16px",
    },
    contato: {
      background: "#080807",
      borderTop: "1px solid rgba(201,169,110,0.15)",
    },
    contatoGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "100px",
      alignItems: "start",
    },
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "20px",
    },
    input: {
      background: "transparent",
      border: "none",
      borderBottom: "1px solid rgba(201,169,110,0.3)",
      padding: "14px 0",
      color: "#F5F0E8",
      fontSize: "14px",
      fontFamily: "'Jost', sans-serif",
      fontWeight: 300,
      outline: "none",
      width: "100%",
      transition: "border-color 0.3s",
    },
    select: {
      background: "transparent",
      border: "none",
      borderBottom: "1px solid rgba(201,169,110,0.3)",
      padding: "14px 0",
      color: "#A89880",
      fontSize: "14px",
      fontFamily: "'Jost', sans-serif",
      fontWeight: 300,
      outline: "none",
      width: "100%",
      cursor: "pointer",
    },
    submitBtn: {
      padding: "16px 48px",
      background: "#C9A96E",
      border: "none",
      color: "#0E0D0B",
      fontSize: "10px",
      letterSpacing: "4px",
      cursor: "pointer",
      fontFamily: "'Jost', sans-serif",
      fontWeight: 400,
      marginTop: "8px",
      alignSelf: "flex-start",
      transition: "opacity 0.3s",
    },
    contatoInfo: {
      display: "flex",
      flexDirection: "column",
      gap: "40px",
    },
    infoBlock: {
      borderLeft: "1px solid rgba(201,169,110,0.3)",
      paddingLeft: "24px",
    },
    infoLabel: {
      fontSize: "9px",
      letterSpacing: "4px",
      color: "#C9A96E",
      marginBottom: "8px",
      fontWeight: 300,
    },
    infoValue: {
      fontSize: "15px",
      color: "#D4C4A0",
      fontWeight: 300,
      lineHeight: 1.7,
    },
    whatsBtn: {
      display: "inline-flex",
      alignItems: "center",
      gap: "10px",
      padding: "12px 28px",
      border: "1px solid #C9A96E",
      color: "#C9A96E",
      fontSize: "11px",
      letterSpacing: "3px",
      textDecoration: "none",
      marginTop: "24px",
      transition: "all 0.3s",
      fontWeight: 300,
    },
    footer: {
      padding: "40px 8%",
      borderTop: "1px solid rgba(201,169,110,0.1)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    footerText: {
      fontSize: "11px",
      color: "#3A3530",
      fontWeight: 300,
      letterSpacing: "1px",
    },
    certBadge: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "10px 20px",
      border: "1px solid rgba(201,169,110,0.2)",
    },
    certText: {
      fontSize: "9px",
      letterSpacing: "2px",
      color: "#5A5248",
      lineHeight: 1.6,
    },
  };

  const p = plantas[activePlanta];

  return (
    <div style={styles.root}>
      {/* NAV */}
      <nav style={styles.nav}>
        <GalerieLogo />
        <ul style={styles.navLinks}>
          {["sobre", "amenidades", "plantas", "localizacao", "contato", "keldya"].map((s) => (
            <li key={s}>
              <span style={styles.navLink} onClick={() => scrollTo(s)}>
                {s.toUpperCase()}
              </span>
            </li>
          ))}
        </ul>
        <a
          href="https://wa.me/5511942130909"
          target="_blank"
          rel="noopener noreferrer"
          style={{ ...styles.navLink, border: "1px solid rgba(201,169,110,0.4)", padding: "8px 18px", textDecoration: "none" }}
        >
          FALE CONOSCO
        </a>
      </nav>

      {/* HERO */}
      <section ref={heroRef} style={styles.hero} id="hero">
        <div style={styles.heroSticky}>
          {heroImages.map((src, i) => (
            <img key={i} src={src} alt="" style={styles.heroImg(i)} />
          ))}
          {/* Fallback gradient quando não há imagem */}
          <div
            style={{
              ...styles.heroImg(heroImages.length),
              opacity: 1,
              zIndex: -1,
              background: "linear-gradient(135deg, #1A1610 0%, #0E0D0B 50%, #1C180F 100%)",
            }}
          />
          <div style={styles.heroOverlay} />
          <div style={styles.heroContent}>
            <p style={styles.heroEyebrow}>LANÇAMENTO · MOEMA · SÃO PAULO</p>
            <h1 style={styles.heroTitle}>LA GALERIE</h1>
            <p style={styles.heroSub}>Uma curadoria de sensações.</p>
            <button style={styles.heroCta} onClick={() => scrollTo("contato")}>
              AGENDE SUA VISITA
            </button>
          </div>
          <div style={styles.scrollIndicator}>
            <div style={styles.scrollDots}>
              {heroImages.map((_, i) => (
                <div key={i} style={styles.dot(i === currentImage)} />
              ))}
            </div>
            <span style={{ fontSize: "9px", letterSpacing: "3px", color: "rgba(201,169,110,0.5)", marginTop: "8px" }}>
              ROLE PARA EXPLORAR
            </span>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" style={styles.section}>
        <div style={styles.sobreGrid}>
          <div>
            <p style={styles.sectionLabel}>CYRELA & NORTIS</p>
            <h2 style={styles.sectionTitle}>
              Que endereço poderia ser<br />
              <em style={{ color: "#C9A96E" }}>exposto em uma galeria de arte?</em>
            </h2>
            <div style={styles.divider} />
            <p style={styles.sectionText}>
              La Galerie nasce no cruzamento das Avenidas Lavandisca, Gaivota e Sabiá, no coração de Moema — um dos endereços mais valorizados de São Paulo.
            </p>
            <p style={{ ...styles.sectionText, marginTop: "20px" }}>
              Concebido como uma curadoria arquitetônica, cada detalhe foi escolhido com o mesmo rigor de uma obra de arte. Duas torres, múltiplas tipologias e um lazer que transcende o comum.
            </p>
            <p style={{ ...styles.sectionText, marginTop: "20px" }}>
              Em processo de certificação AQUA — o mais rigoroso padrão de Alta Qualidade Ambiental do Brasil — o empreendimento une eficiência, conforto e responsabilidade.
            </p>
            <div style={styles.sobreStat}>
              {[
                { n: "2", l: "TORRES" },
                { n: "283–770", l: "M² POR UNIDADE" },
                { n: "4", l: "SUÍTES" },
              ].map(({ n, l }) => (
                <div key={l}>
                  <div style={styles.statNum}>{n}</div>
                  <div style={styles.statLabel}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <img src="/fachada.jpg" alt="La Galerie" style={styles.sobreImg} />
          </div>
        </div>
      </section>

      {/* AMENIDADES */}
      <section id="amenidades" style={{ ...styles.section, background: "#080807", paddingBottom: "80px" }}>
        <p style={styles.sectionLabel}>INFRAESTRUTURA</p>
        <h2 style={styles.sectionTitle}>
          As melhores sensações<br />
          <em style={{ color: "#C9A96E" }}>do mundo.</em>
        </h2>
        <div style={styles.amenGrid}>
          {amenidades.map((a) => (
            <div key={a.title} style={styles.amenCard}>
              <div style={styles.amenIcon}>{a.icon}</div>
              <div style={styles.amenTitle}>{a.title}</div>
              <div style={styles.amenDesc}>{a.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PLANTAS */}
      <section id="plantas" style={styles.section}>
        <p style={styles.sectionLabel}>TIPOLOGIAS</p>
        <h2 style={styles.sectionTitle}>
          Plantas pensadas para<br />
          <em style={{ color: "#C9A96E" }}>quem vive com intenção.</em>
        </h2>
        <div style={styles.plantasWrap}>
          <div style={styles.plantasTabs}>
            {plantas.map((pl, i) => (
              <button key={i} style={styles.plantaTab(i === activePlanta)} onClick={() => setActivePlanta(i)}>
                {pl.metragem}
              </button>
            ))}
          </div>
          <div style={styles.plantaContent}>
            <div style={styles.plantaImgWrap}>
              <img
                src={p.img}
                alt={`Planta ${p.metragem}`}
                style={styles.plantaImg}
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
              <div style={{ ...styles.plantaPlaceholder, display: "none" }}>
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <rect x="4" y="4" width="32" height="32" stroke="rgba(201,169,110,0.3)" strokeWidth="1" fill="none" />
                  <rect x="4" y="4" width="14" height="18" stroke="rgba(201,169,110,0.2)" strokeWidth="0.5" fill="none" />
                  <rect x="22" y="4" width="14" height="10" stroke="rgba(201,169,110,0.2)" strokeWidth="0.5" fill="none" />
                </svg>
                <span>PLANTA {p.metragem}</span>
              </div>
            </div>
            <div style={styles.plantaInfo}>
              <p style={styles.plantaTipo}>{p.tipo.toUpperCase()}</p>
              <div style={styles.plantaMetragem}>{p.metragem}</div>
              <div style={styles.plantaSuites}>{p.suites}</div>
              <div style={styles.plantaTorre}>{p.torre}</div>
              <div style={styles.divider} />
              <ul style={styles.plantaDestList}>
                {p.destaques.map((d) => (
                  <li key={d} style={styles.plantaDestItem}>
                    <div style={styles.plantaDot} />
                    {d}
                  </li>
                ))}
              </ul>
              <button style={styles.submitBtn} onClick={() => scrollTo("contato")}>
                SOLICITAR INFORMAÇÕES
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* LOCALIZAÇÃO */}
      <section id="localizacao" style={{ ...styles.section, padding: "80px 0", background: "#080807" }}>
        <div style={{ padding: "0 8% 60px" }}>
          <p style={styles.sectionLabel}>LOCALIZAÇÃO</p>
          <h2 style={styles.sectionTitle}>
            No coração de<br />
            <em style={{ color: "#C9A96E" }}>Moema.</em>
          </h2>
        </div>
        <div style={styles.mapWrap}>
          <iframe
            style={styles.mapFrame}
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.3!2d-46.6647!3d-23.5987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDM1JzU1LjMiUyA0NsKwMzknNTMuMiJX!5e0!3m2!1spt!2sbr!4v1620000000000!5m2!1spt!2sbr&q=Av.+Gaivota,+Moema,+S%C3%A3o+Paulo"
            allowFullScreen=""
            loading="lazy"
            title="Localização La Galerie"
          />
          <div style={styles.mapOverlay}>
            <div style={styles.mapInfo}>
              <p style={styles.sectionLabel}>ENDEREÇO</p>
              <h3 style={{ ...styles.sectionTitle, fontSize: "32px", margin: 0 }}>La Galerie<br />Moema</h3>
              <div style={styles.mapAddress}>
                Av. Lavandisca com Av. Gaivota<br />
                e Av. Sabiá — Moema<br />
                São Paulo · SP
              </div>
              <div style={{ ...styles.divider, marginTop: "24px" }} />
              <p style={{ ...styles.sectionText, fontSize: "12px" }}>
                A poucos minutos do Parque Ibirapuera, restaurantes, escolas de alto padrão e do melhor da vida paulistana.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" style={{ ...styles.section, ...styles.contato }}>
        <div style={styles.contatoGrid}>
          <div>
            <p style={styles.sectionLabel}>FALE COM A 3QUADRAS</p>
            <h2 style={styles.sectionTitle}>
              Agende sua<br />
              <em style={{ color: "#C9A96E" }}>visita exclusiva.</em>
            </h2>
            <p style={styles.sectionText}>
              Nossa equipe especializada em Moema está pronta para apresentar o La Galerie com a atenção que você merece.
            </p>
            <div style={styles.divider} />
            <div style={styles.contatoInfo}>
              <div style={styles.infoBlock}>
                <div style={styles.infoLabel}>TELEFONE</div>
                <div style={styles.infoValue}>(11) 4213-0909</div>
              </div>
              <div style={styles.infoBlock}>
                <div style={styles.infoLabel}>E-MAIL</div>
                <div style={styles.infoValue}>contato@3quadras.com.br</div>
              </div>
              <div style={styles.infoBlock}>
                <div style={styles.infoLabel}>ENDEREÇO DO PLANTÃO</div>
                <div style={styles.infoValue}>
                  Alameda Jauaperi, 417<br />
                  Moema · São Paulo · SP<br />
                  04523-011
                </div>
              </div>
              <a
                href="https://wa.me/5511942130909?text=Olá!%20Tenho%20interesse%20no%20La%20Galerie%20em%20Moema."
                target="_blank"
                rel="noopener noreferrer"
                style={styles.whatsBtn}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#C9A96E">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                CONVERSAR NO WHATSAPP
              </a>
            </div>
          </div>

          <div>
            {formSent ? (
              <div
                style={{
                  padding: "60px 40px",
                  border: "1px solid rgba(201,169,110,0.3)",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "20px",
                }}
              >
                <div style={{ fontSize: "32px" }}>✦</div>
                <h3 style={{ ...styles.sectionTitle, fontSize: "28px", margin: 0 }}>Mensagem enviada</h3>
                <p style={{ ...styles.sectionText, textAlign: "center" }}>
                  Em breve nossa equipe entrará em contato para apresentar o La Galerie.
                </p>
              </div>
            ) : (
              <form onSubmit={handleForm} style={styles.form}>
                <div>
                  <input
                    style={styles.input}
                    type="text"
                    placeholder="Seu nome completo"
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <input
                    style={styles.input}
                    type="tel"
                    placeholder="Telefone / WhatsApp"
                    value={formData.telefone}
                    onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <input
                    style={styles.input}
                    type="email"
                    placeholder="E-mail"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <select
                    style={styles.select}
                    value={formData.interesse}
                    onChange={(e) => setFormData({ ...formData, interesse: e.target.value })}
                    required
                  >
                    <option value="">Tipologia de interesse</option>
                    <option>Apartamento 283 m²</option>
                    <option>Apartamento 345 m²</option>
                    <option>Apartamento 416 m²</option>
                    <option>Duplex 527 m²</option>
                    <option>Duplex 649 m²</option>
                    <option>Duplex 770 m²</option>
                    <option>Casa 442 m²</option>
                    <option>Casa 569 m²</option>
                  </select>
                </div>
                <button type="submit" style={styles.submitBtn}>
                  ENVIAR MENSAGEM
                </button>
                <p style={{ fontSize: "10px", color: "#3A3530", letterSpacing: "1px", marginTop: "8px" }}>
                  Suas informações são tratadas com total sigilo e respeito à sua privacidade.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* KELDYA */}
      <section id="keldya" style={{ ...styles.section, background: "#080807", borderTop: "1px solid rgba(201,169,110,0.15)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }}>

          {/* Foto */}
          <div style={{ position: "relative" }}>
            <img
              src="/keldya.jpg"
              alt="Keldya – Diretora da 3Quadras"
              style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", objectPosition: "top", filter: "brightness(0.92)" }}
            />
            {/* badge */}
            <div style={{
              position: "absolute", bottom: "32px", left: "32px",
              background: "rgba(14,13,11,0.85)", backdropFilter: "blur(12px)",
              border: "1px solid rgba(201,169,110,0.3)", padding: "16px 24px",
            }}>
              <div style={{ fontSize: "9px", letterSpacing: "4px", color: "#C9A96E", marginBottom: "4px", fontWeight: 300 }}>DIRETORA</div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", color: "#F5F0E8", fontWeight: 300 }}>Keldya</div>
              <div style={{ fontSize: "10px", letterSpacing: "2px", color: "#7A6E60", marginTop: "2px", fontWeight: 300 }}>3Quadras Imobiliária</div>
            </div>
          </div>

          {/* Conteúdo */}
          <div>
            <p style={styles.sectionLabel}>QUEM ESTÁ POR TRÁS</p>
            <h2 style={styles.sectionTitle}>
              A força por trás<br />
              <em style={{ color: "#C9A96E" }}>do seu próximo lar.</em>
            </h2>
            <div style={styles.divider} />

            <p style={styles.sectionText}>
              O mercado imobiliário não é feito apenas de tijolos, contratos e metros quadrados. Ele é feito de sonhos, recomeços e conquistas. Ninguém entende isso tão bem quanto Keldya, a mente estratégica e o coração pulsante por trás da 3Quadras.
            </p>

            <p style={{ ...styles.sectionText, marginTop: "20px" }}>
              Como corretora, ela aprendeu a ouvir o que não é dito: o desejo de uma família por mais espaço, a busca de um jovem empreendedor pela localização perfeita ou a necessidade de um investidor por segurança e rentabilidade. Essa sensibilidade a transformou em uma profissional de destaque.
            </p>

            {/* Quote */}
            <blockquote style={{
              margin: "40px 0",
              padding: "24px 32px",
              borderLeft: "2px solid #C9A96E",
              background: "rgba(201,169,110,0.04)",
            }}>
              <p style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "20px",
                fontStyle: "italic",
                color: "#D4C4A0",
                lineHeight: 1.7,
                fontWeight: 300,
              }}>
                "A 3Quadras não vende apenas imóveis. Nós encurtamos a distância entre onde você está hoje e onde você quer construir o seu futuro."
              </p>
              <p style={{ fontSize: "11px", letterSpacing: "3px", color: "#C9A96E", marginTop: "16px", fontWeight: 300 }}>— KELDYA</p>
            </blockquote>

            {/* Pilares */}
            <p style={{ ...styles.sectionLabel, marginBottom: "20px" }}>OS PILARES DA 3QUADRAS</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {[
                { n: "01", title: "Atendimento Sob Medida", desc: "Cada cliente é único. A equipe é treinada para entender as dores e os desejos de quem compra, vende ou aluga." },
                { n: "02", title: "Inovação e Agilidade", desc: "Processos modernos que evitam burocracias desnecessárias, garantindo segurança jurídica com rapidez." },
                { n: "03", title: "Presença Local e Conectada", desc: "O nome 3Quadras reflete essa proximidade — a certeza de estar sempre perto, conhecendo cada bairro como a palma da mão." },
              ].map((p) => (
                <div key={p.n} style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
                  <div style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "32px",
                    color: "rgba(201,169,110,0.25)",
                    fontWeight: 300,
                    lineHeight: 1,
                    flexShrink: 0,
                    width: "40px",
                  }}>{p.n}</div>
                  <div>
                    <div style={{ fontSize: "13px", letterSpacing: "1px", color: "#F5F0E8", fontWeight: 300, marginBottom: "6px" }}>{p.title}</div>
                    <div style={{ fontSize: "12px", color: "#7A6E60", lineHeight: 1.7, fontWeight: 300 }}>{p.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div>
          <GalerieLogo />
          <p style={{ ...styles.footerText, marginTop: "16px" }}>
            © 2025 La Galerie · Cyrela & Nortis · Comercialização 3Quadras Imobiliária
          </p>
          <p style={{ ...styles.footerText, marginTop: "4px" }}>
            Imagens meramente ilustrativas. Informações sujeitas a alterações sem aviso prévio.
          </p>
        </div>
        <div style={styles.certBadge}>
          <div style={{ fontSize: "20px" }}>🌿</div>
          <div style={styles.certText}>
            EM PROCESSO DE<br />
            CERTIFICAÇÃO AQUA<br />
            ALTA QUALIDADE AMBIENTAL
          </div>
        </div>
      </footer>
    </div>
  );
}
