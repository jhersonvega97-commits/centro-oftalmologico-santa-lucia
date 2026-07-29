"use client";

import { type FormEvent, useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  Baby,
  Building2,
  CalendarDays,
  Check,
  CircleCheck,
  Clock3,
  Eye,
  Glasses,
  HeartPulse,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Microscope,
  Phone,
  ScanEye,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  X,
} from "lucide-react";

const phoneDisplay = "099 849 1526";
const phoneInternational = "593998491526";
const whatsappUrl =
  "https://wa.me/593998491526?text=Hola%20Centro%20Oftalmol%C3%B3gico%20Santa%20Luc%C3%ADa%2C%20deseo%20agendar%20una%20cita.";

const navItems = [
  { label: "Servicios", href: "#servicios" },
  { label: "Sobre nosotros", href: "#nosotros" },
  { label: "Puntos de venta", href: "#puntos" },
  { label: "Campañas", href: "#campanas" },
  { label: "Contáctanos", href: "#contacto" },
];

const services = [
  {
    icon: Stethoscope,
    title: "Consulta oftalmológica",
    description:
      "Evaluación médica para detectar, tratar y dar seguimiento a enfermedades oculares.",
  },
  {
    icon: ScanEye,
    title: "Optometría y exámenes visuales",
    description:
      "Medición precisa de la visión y valoración para una corrección adecuada.",
  },
  {
    icon: Activity,
    title: "Cirugías oculares",
    description:
      "Valoración quirúrgica especializada y acompañamiento antes y después de cada procedimiento.",
  },
  {
    icon: Eye,
    title: "Vítreo y retina",
    description:
      "Atención de patologías que afectan la retina, la mácula y las estructuras posteriores del ojo.",
  },
  {
    icon: Sparkles,
    title: "Oculoplastia",
    description:
      "Diagnóstico y procedimientos especializados en párpados, órbita y vías lagrimales.",
  },
  {
    icon: Microscope,
    title: "Cirugía refractiva",
    description:
      "Valoración integral para opciones de corrección visual de acuerdo con cada caso.",
  },
  {
    icon: CircleCheck,
    title: "Contactología",
    description:
      "Adaptación y seguimiento de lentes de contacto con orientación profesional.",
  },
  {
    icon: Glasses,
    title: "Óptica y laboratorio",
    description:
      "Lentes, armazones y laboratorio óptico para completar tu atención en un solo lugar.",
  },
  {
    icon: HeartPulse,
    title: "Medicina familiar",
    description:
      "Atención integral para acompañar el bienestar general del paciente y su familia.",
  },
  {
    icon: Baby,
    title: "Oftalmología pediátrica",
    description:
      "Evaluación visual especializada para cuidar la visión desde los primeros años.",
  },
];

const doctors = [
  {
    initials: "PR",
    name: "Dr. Pavel Ricardo",
    specialty: "Cirujano oftalmólogo",
  },
  {
    initials: "LR",
    name: "Dr. Libardo Rodríguez",
    specialty: "Cirujano oculoplástico",
  },
  {
    initials: "YC",
    name: "Dra. Yasim Collazo",
    specialty: "Cirujana oftalmóloga",
  },
  {
    initials: "JI",
    name: "Dr. Juan Iturralde",
    specialty: "Retinólogo",
  },
  {
    initials: "RM",
    name: "Dr. Raúl Morales",
    specialty: "Especialista en medicina familiar",
  },
  {
    initials: "ED",
    name: "Dra. Emilda Dib",
    specialty: "Oftalmóloga pediatra",
  },
];

const cities = [
  "Atacames",
  "Babahoyo",
  "Bahía de Caráquez",
  "Balzar",
  "Buena Fe",
  "Calceta",
  "Caluma",
  "Chome",
  "El Carmen",
  "Esmeraldas",
  "La Concordia",
  "Las Golondrinas",
  "Manta",
  "Milagro",
  "Mocache",
  "Pedernales",
  "Pedro Vicente Maldonado",
  "Portoviejo",
  "Quevedo",
  "Quinindé",
  "Quinsaloma",
  "San Vicente",
  "Santo Domingo",
  "Tosagua",
  "Ventanas",
  "Vinces",
];

const locations = [
  {
    number: "01",
    name: "Matriz",
    label: "Centro oftalmológico",
    address: "Av. Quito y Río Chimbo",
    detail: "Frente al Banco del Austro",
    action: "Ver ubicación",
    href: "https://www.google.com/maps/search/?api=1&query=Av.+Quito+y+R%C3%ADo+Chimbo%2C+Santo+Domingo%2C+Ecuador",
  },
  {
    number: "02",
    name: "Sucursal",
    label: "Punto de atención",
    address: "Santo Domingo",
    detail: "Solicita la dirección y el horario actualizado.",
    action: "Consultar ubicación",
    href: `https://wa.me/${phoneInternational}?text=Hola%2C%20deseo%20conocer%20la%20ubicaci%C3%B3n%20y%20horario%20de%20la%20Sucursal.`,
  },
  {
    number: "03",
    name: "Bombolí Shopping",
    label: "Punto de venta",
    address: "Bombolí Shopping",
    detail: "Solicita la ubicación interna y el horario actualizado.",
    action: "Consultar ubicación",
    href: `https://wa.me/${phoneInternational}?text=Hola%2C%20deseo%20conocer%20la%20ubicaci%C3%B3n%20y%20horario%20en%20Bombol%C3%AD%20Shopping.`,
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("");

  const campaignWhatsApp = useMemo(() => {
    if (!selectedCity) return whatsappUrl;
    const text = `Hola Centro Oftalmológico Santa Lucía, deseo consultar la próxima campaña de salud visual en ${selectedCity}.`;
    return `https://wa.me/${phoneInternational}?text=${encodeURIComponent(text)}`;
  }, [selectedCity]);

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const city = String(formData.get("city") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const text = [
      "Hola Centro Oftalmológico Santa Lucía.",
      name ? `Mi nombre es ${name}.` : "",
      city ? `Me comunico desde ${city}.` : "",
      message || "Deseo recibir información y agendar una cita.",
    ]
      .filter(Boolean)
      .join(" ");

    window.open(
      `https://wa.me/${phoneInternational}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <main>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#inicio" aria-label="Santa Lucía, inicio">
            <img
              src="/media/logo-santa-lucia.webp"
              alt="Centro Oftalmológico Santa Lucía"
            />
          </a>

          <nav className="desktop-nav" aria-label="Navegación principal">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a
            className="header-cta"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <CalendarDays size={17} aria-hidden="true" />
            Agendar cita
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-nav" aria-label="Navegación móvil">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              Agendar cita por WhatsApp
            </a>
          </nav>
        )}
      </header>

      <section className="hero" id="inicio">
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-icon">
                <ShieldCheck size={16} aria-hidden="true" />
              </span>
              Cuidamos tu visión en cada etapa
            </div>
            <h1>
              Tu visión merece
              <span> atención experta.</span>
            </h1>
            <p className="hero-lead">
              Atención oftalmológica integral, tecnología especializada y un
              equipo médico comprometido con la salud visual de toda tu
              familia.
            </p>

            <div className="hero-actions">
              <a
                className="button button-primary"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                Agendar una cita
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="button button-secondary" href="#servicios">
                Conocer servicios
              </a>
            </div>

            <div className="hero-details">
              <div>
                <span className="detail-icon">
                  <Phone size={17} aria-hidden="true" />
                </span>
                <p>
                  <small>Llámanos</small>
                  <a href="tel:+593998491526">{phoneDisplay}</a>
                </p>
              </div>
              <div>
                <span className="detail-icon">
                  <MapPin size={17} aria-hidden="true" />
                </span>
                <p>
                  <small>Visítanos</small>
                  <span>Av. Quito y Río Chimbo</span>
                </p>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-frame">
              <img
                src="/media/familia-santa-lucia.webp"
                alt="Familia usando lentes en una óptica"
              />
            </div>
            <div className="floating-card floating-card-top">
              <span>
                <Check size={17} aria-hidden="true" />
              </span>
              <p>
                <strong>Atención integral</strong>
                <small>Para niños, jóvenes y adultos</small>
              </p>
            </div>
            <div className="floating-card floating-card-bottom">
              <span>
                <ShieldCheck size={18} aria-hidden="true" />
              </span>
              <p>
                <strong>Equipo especializado</strong>
                <small>Diagnóstico y tratamiento visual</small>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Ventajas de Santa Lucía">
        <div className="container trust-grid">
          <div>
            <strong>6</strong>
            <span>Especialistas médicos</span>
          </div>
          <div>
            <strong>3</strong>
            <span>Puntos de atención</span>
          </div>
          <div>
            <strong>26</strong>
            <span>Ciudades en campañas</span>
          </div>
          <div>
            <strong>360°</strong>
            <span>Cuidado visual integral</span>
          </div>
        </div>
      </section>

      <section className="section services-section" id="servicios">
        <div className="container">
          <div className="section-heading centered">
            <span className="section-kicker">Nuestros servicios</span>
            <h2>Todo lo que tus ojos necesitan, en un mismo lugar.</h2>
            <p>
              Atención clínica, diagnóstico, cirugía y soluciones ópticas para
              acompañarte desde la primera evaluación hasta tu seguimiento.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article className="service-card" key={service.title}>
                  <span className="service-icon">
                    <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="#contacto">
                    Solicitar información
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>

          <div className="services-banner">
            <img
              src="/media/servicios-santa-lucia.webp"
              alt="Servicios médicos y ópticos de Santa Lucía"
            />
          </div>
        </div>
      </section>

      <section className="section about-section" id="nosotros">
        <div className="container about-grid">
          <div className="about-media">
            <div className="video-shell logo-video-shell">
              <video
                src="/media/logo-animado.mp4"
                poster="/media/logo-animado-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                aria-label="Logo animado del Centro Oftalmológico Santa Lucía"
              />
            </div>
            <div className="about-badge">
              <Users size={21} aria-hidden="true" />
              <p>
                <strong>Atención humana</strong>
                <span>Cercanía, claridad y acompañamiento</span>
              </p>
            </div>
          </div>

          <div className="about-copy">
            <div className="section-heading">
              <span className="section-kicker">Sobre nosotros</span>
              <h2>Salud visual con experiencia, tecnología y calidez.</h2>
              <p>
                En Centro Oftalmológico Santa Lucía reunimos atención médica,
                optometría, cirugía especializada, óptica y laboratorio para
                ofrecerte un acompañamiento visual completo.
              </p>
            </div>

            <div className="about-points">
              <div>
                <span>
                  <ShieldCheck size={20} aria-hidden="true" />
                </span>
                <p>
                  <strong>Atención especializada</strong>
                  <small>
                    Profesionales en distintas áreas para orientar cada caso.
                  </small>
                </p>
              </div>
              <div>
                <span>
                  <ScanEye size={20} aria-hidden="true" />
                </span>
                <p>
                  <strong>Evaluación integral</strong>
                  <small>
                    Diagnóstico, tratamiento y seguimiento en un mismo centro.
                  </small>
                </p>
              </div>
              <div>
                <span>
                  <HeartPulse size={20} aria-hidden="true" />
                </span>
                <p>
                  <strong>Cuidado para toda la familia</strong>
                  <small>
                    Atención visual para pacientes de diferentes edades.
                  </small>
                </p>
              </div>
            </div>

            <a
              className="text-link"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              Hablar con nuestro equipo
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="section team-section">
        <div className="container">
          <div className="section-heading centered compact">
            <span className="section-kicker">Nuestro equipo médico</span>
            <h2>Especialistas comprometidos con tu bienestar visual.</h2>
          </div>

          <div className="team-grid">
            {doctors.map((doctor) => (
              <article className="doctor-card" key={doctor.name}>
                <div className="doctor-avatar" aria-hidden="true">
                  {doctor.initials}
                </div>
                <div>
                  <h3>{doctor.name}</h3>
                  <p>{doctor.specialty}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="optical-feature" aria-label="Óptica Santa Lucía">
        <div className="container">
          <img
            src="/media/optica-santa-lucia.webp"
            alt="Consulta de optometría, oftalmología, óptica, lentes, exámenes, cirugías, laboratorio y medicina familiar"
          />
        </div>
      </section>

      <section className="section locations-section" id="puntos">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <span className="section-kicker">Puntos de venta</span>
              <h2>Encuentra tu Santa Lucía más cercano.</h2>
            </div>
            <p>
              Tres puntos de atención para acercar nuestra experiencia y
              soluciones ópticas a ti.
            </p>
          </div>

          <div className="locations-grid">
            {locations.map((location, index) => (
              <article
                className={`location-card ${index === 0 ? "featured" : ""}`}
                key={location.name}
              >
                <div className="location-topline">
                  <span>{location.number}</span>
                  <small>{location.label}</small>
                </div>
                <span className="location-icon">
                  <Building2 size={25} aria-hidden="true" />
                </span>
                <h3>{location.name}</h3>
                <p className="location-address">{location.address}</p>
                <p className="location-detail">{location.detail}</p>
                <a href={location.href} target="_blank" rel="noreferrer">
                  {location.action}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section campaign-section" id="campanas">
        <div className="campaign-orb" aria-hidden="true" />
        <div className="container campaign-grid">
          <div className="campaign-poster">
            <img
              src="/media/cirugia-refractiva.webp"
              alt="Campaña visual de Santa Lucía: ver bien sin lentes es posible"
            />
          </div>

          <div className="campaign-content">
            <div className="section-heading light">
              <span className="section-kicker">Campañas de salud visual</span>
              <h2>Buscamos estar más cerca de ti.</h2>
              <p>
                Realizamos jornadas en distintas ciudades. Selecciona tu ciudad
                para consultar fechas, disponibilidad y servicios de la próxima
                campaña.
              </p>
            </div>

            <div className="campaign-finder">
              <div className="finder-heading">
                <span>
                  <Search size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3>Buscador de campañas</h3>
                  <p>Tenemos cobertura en 26 ciudades.</p>
                </div>
              </div>

              <label htmlFor="campaign-city">Selecciona tu ciudad</label>
              <div className="select-wrap">
                <MapPin size={18} aria-hidden="true" />
                <select
                  id="campaign-city"
                  value={selectedCity}
                  onChange={(event) => setSelectedCity(event.target.value)}
                  onInput={(event) =>
                    setSelectedCity(
                      (event.currentTarget as HTMLSelectElement).value,
                    )
                  }
                >
                  <option value="">Elige una ciudad</option>
                  {cities.map((city) => (
                    <option value={city} key={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              <div
                className={`campaign-result ${selectedCity ? "active" : ""}`}
                aria-live="polite"
              >
                <span>
                  {selectedCity ? (
                    <CircleCheck size={21} aria-hidden="true" />
                  ) : (
                    <CalendarDays size={21} aria-hidden="true" />
                  )}
                </span>
                <div>
                  <strong>
                    {selectedCity
                      ? `Campañas en ${selectedCity}`
                      : "Consulta la próxima jornada"}
                  </strong>
                  <p>
                    {selectedCity
                      ? "Confirma con nuestro equipo la fecha y los servicios disponibles."
                      : "Elige una ciudad para preparar tu consulta por WhatsApp."}
                  </p>
                </div>
              </div>

              <a
                className="button button-campaign"
                href={campaignWhatsApp}
                target="_blank"
                rel="noreferrer"
              >
                {selectedCity
                  ? `Consultar en ${selectedCity}`
                  : "Consultar por WhatsApp"}
                <ArrowRight size={18} aria-hidden="true" />
              </a>

              <small className="finder-note">
                Las fechas y los servicios pueden variar según cada jornada.
              </small>
            </div>
          </div>
        </div>
      </section>

      <section className="section testimonial-section">
        <div className="container testimonial-grid">
          <div className="testimonial-video-wrap">
            <div className="testimonial-video">
              <video
                controls
                preload="metadata"
                playsInline
                poster="/media/testimonio-lennin-poster.jpg"
                aria-label="Testimonio de Lennin, paciente de Santa Lucía"
              >
                <source
                  src="/media/testimonio-lennin.mp4"
                  type="video/mp4"
                />
                Tu navegador no puede reproducir este video.
              </video>
            </div>
            <div className="video-label">
              <CircleCheck size={18} aria-hidden="true" />
              Testimonio real
            </div>
          </div>

          <div className="testimonial-copy">
            <div className="section-heading">
              <span className="section-kicker">Historias que nos inspiran</span>
              <h2>“Ver bien sin lentes es posible.”</h2>
              <p>
                Conoce la experiencia de Lennin, paciente de 18 años, y el
                acompañamiento recibido durante su proceso visual en Santa
                Lucía.
              </p>
            </div>

            <div className="testimonial-card">
              <div className="quote-mark" aria-hidden="true">
                “
              </div>
              <p>
                Cada historia comienza con una valoración responsable y un plan
                pensado para las necesidades de cada paciente.
              </p>
              <span>
                <strong>Centro Oftalmológico Santa Lucía</strong>
                <small>Atención visual integral</small>
              </span>
            </div>

            <a
              className="button button-primary"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              Solicitar valoración
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <small className="medical-note">
              Cada caso requiere valoración profesional individual. Los
              resultados pueden variar.
            </small>
          </div>
        </div>
      </section>

      <section className="section contact-section" id="contacto">
        <div className="container contact-grid">
          <div className="contact-copy">
            <div className="section-heading light">
              <span className="section-kicker">Contáctanos</span>
              <h2>Da el primer paso para cuidar tu visión.</h2>
              <p>
                Agenda tu cita o escríbenos para conocer nuestros servicios,
                campañas y puntos de atención.
              </p>
            </div>

            <div className="contact-list">
              <a href="tel:+593998491526">
                <span>
                  <Phone size={20} aria-hidden="true" />
                </span>
                <p>
                  <small>Teléfono y WhatsApp</small>
                  <strong>{phoneDisplay}</strong>
                </p>
              </a>
              <a href="mailto:santalucia202222@hotmail.com">
                <span>
                  <Mail size={20} aria-hidden="true" />
                </span>
                <p>
                  <small>Correo electrónico</small>
                  <strong>santalucia202222@hotmail.com</strong>
                </p>
              </a>
              <div>
                <span>
                  <MapPin size={20} aria-hidden="true" />
                </span>
                <p>
                  <small>Dirección matriz</small>
                  <strong>
                    Av. Quito y Río Chimbo, frente al Banco del Austro
                  </strong>
                </p>
              </div>
              <div>
                <span>
                  <Clock3 size={20} aria-hidden="true" />
                </span>
                <p>
                  <small>Horarios</small>
                  <strong>Consúltalos con nuestro equipo</strong>
                </p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleContactSubmit}>
            <div className="form-heading">
              <span>
                <MessageCircle size={21} aria-hidden="true" />
              </span>
              <div>
                <h3>¿Cómo podemos ayudarte?</h3>
                <p>Completa los datos y continuaremos por WhatsApp.</p>
              </div>
            </div>

            <label htmlFor="name">Nombre completo</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Escribe tu nombre"
              autoComplete="name"
              required
            />

            <label htmlFor="contact-city">Ciudad</label>
            <select id="contact-city" name="city" defaultValue="">
              <option value="">Selecciona tu ciudad</option>
              {cities.map((city) => (
                <option value={city} key={city}>
                  {city}
                </option>
              ))}
            </select>

            <label htmlFor="message">¿Qué necesitas?</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Ej.: Deseo agendar una consulta oftalmológica."
              required
            />

            <button className="button form-button" type="submit">
              Continuar por WhatsApp
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            <small>
              Al continuar se abrirá WhatsApp con tu mensaje listo para enviar.
            </small>
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <img
              src="/media/logo-santa-lucia.webp"
              alt="Centro Oftalmológico Santa Lucía"
            />
            <p>
              Atención especializada para cuidar la visión de toda tu familia.
            </p>
          </div>

          <div className="footer-column">
            <h3>Explora</h3>
            {navItems.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </div>

          <div className="footer-column">
            <h3>Contacto</h3>
            <a href="tel:+593998491526">{phoneDisplay}</a>
            <a href="mailto:santalucia202222@hotmail.com">
              santalucia202222@hotmail.com
            </a>
            <p>Av. Quito y Río Chimbo, Santo Domingo</p>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>
            © {new Date().getFullYear()} CENTRO OFTALMOLÓGICO STLUCIA S.A.S.
          </p>
          <p>Salud visual integral · Santo Domingo, Ecuador</p>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Agendar por WhatsApp"
      >
        <MessageCircle size={24} aria-hidden="true" />
        <span>Agenda tu cita</span>
      </a>
    </main>
  );
}
