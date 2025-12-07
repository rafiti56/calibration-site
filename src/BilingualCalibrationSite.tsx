// FULLY TYPED BILINGUAL CALIBRATION SITE (TSX)
// Uses TailwindCSS, framer-motion, lucide-react

import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  MessageSquareText,
} from "lucide-react";

// ------------------ TYPES ------------------

type Lang = "en" | "es";

interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

interface CardProps {
  children: ReactNode;
}

// ------------------ UTILS ------------------

const cx = (...classes: Array<string | undefined | null | false>): string =>
  classes.filter(Boolean).join(" ");

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6 } },
};

// ------------------ SECTION WRAPPER ------------------

function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={cx("w-full py-20", className)}>
      <div className="max-w-6xl mx-auto px-6">{children}</div>
    </section>
  );
}

// ------------------ CARD ------------------

function Card({ children }: CardProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition"
    >
      {children}
    </motion.div>
  );
}

// ------------------ HERO ------------------

function Hero({ lang }: { lang: Lang }) {
  const text: Record<
    Lang,
    {
      title: string;
      body: string;
      primary: string;
      secondary: string;
      primaryHref: string;
      secondaryHref: string;
      imgAlt: string;
    }
  > = {
    en: {
      title: "Precision Calibration for Every Industry",
      body: "NIST-traceable calibration with fast turnaround for manufacturing, laboratories, aerospace, and semiconductor clients.",
      primary: "Request a Quote",
      secondary: "Capabilities",
      primaryHref: "#contact",
      secondaryHref: "#capabilities",
      imgAlt: "Calibration bench in a laboratory",
    },
    es: {
      title: "Calibración de precisión para cada industria",
      body: "Calibración trazable a NIST con tiempos de entrega rápidos para manufactura, laboratorios, aeroespacial y semiconductores.",
      primary: "Solicitar cotización",
      secondary: "Capacidades",
      primaryHref: "#contact",
      secondaryHref: "#capabilities",
      imgAlt: "Banco de calibración en laboratorio",
    },
  };

  const t = text[lang];

  return (
    <Section id="home" className="pt-28 pb-24 bg-white">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="order-2 md:order-1"
        >
          <h1 className="text-5xl md:text-6xl font-semibold text-slate-900 leading-tight">
            {t.title}
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-prose">{t.body}</p>

          <div className="mt-8 flex gap-4">
            <a
              href={t.primaryHref}
              className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
            >
              {t.primary}
            </a>
            <a
              href={t.secondaryHref}
              className="px-6 py-3 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition"
            >
              {t.secondary}
            </a>
          </div>
        </motion.div>

        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="show"
          className="order-1 md:order-2"
        >
          <img
            src="https://images.unsplash.com/photo-1581091012184-5c70922c7bb6?q=80&w=1600&auto=format&fit=crop"
            alt={t.imgAlt}
            className="rounded-3xl shadow-xl border border-slate-200"
          />
        </motion.div>
      </div>
    </Section>
  );
}

// ------------------ CAPABILITIES ------------------

function Capabilities({ lang }: { lang: Lang }) {
  interface CapabilityItem {
    t: string;
    d: string;
    img: string;
  }

  const text: Record<
    Lang,
    { heading: string; sub: string; items: CapabilityItem[] }
  > = {
    en: {
      heading: "Capabilities",
      sub: "Core services we provide with guaranteed precision and traceability.",
      items: [
        {
          t: "Dimensional",
          d: "Calipers, micrometers, indicators, gauge blocks.",
          img: "https://images.unsplash.com/photo-1603791452906-bb18e4f8b1f5?q=80&w=1200&auto=format&fit=crop",
        },
        {
          t: "Electrical",
          d: "Multimeters, oscilloscopes, power supplies, process meters.",
          img: "https://images.unsplash.com/photo-1581090700227-1e37b190418e?q=80&w=1200&auto=format&fit=crop",
        },
        {
          t: "Temperature",
          d: "Thermocouples, RTDs, dry-block and bath calibrators.",
          img: "https://images.unsplash.com/photo-1607353996026-28dfd31f4a22?q=80&w=1200&auto=format&fit=crop",
        },
        {
          t: "Pressure",
          d: "Analog/digital gauges, manometers, transducers.",
          img: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
        },
        {
          t: "On-site service",
          d: "Mobile calibration teams for NM, TX & Chihuahua.",
          img: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=1200&auto=format&fit=crop",
        },
        {
          t: "Digital records",
          d: "Certificates with uncertainty and traceability.",
          img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop",
        },
      ],
    },
    es: {
      heading: "Capacidades",
      sub: "Servicios fundamentales con precisión y trazabilidad garantizadas.",
      items: [
        {
          t: "Dimensional",
          d: "Calibradores, micrómetros, indicadores, bloques patrón.",
          img: "https://images.unsplash.com/photo-1603791452906-bb18e4f8b1f5?q=80&w=1200&auto=format&fit=crop",
        },
        {
          t: "Eléctrico",
          d: "Multímetros, osciloscopios, fuentes de poder, medidores de proceso.",
          img: "https://images.unsplash.com/photo-1581090700227-1e37b190418e?q=80&w=1200&auto=format&fit=crop",
        },
        {
          t: "Temperatura",
          d: "Termopares, RTDs, calibradores de bloque seco y baño.",
          img: "https://images.unsplash.com/photo-1607353996026-28dfd31f4a22?q=80&w=1200&auto=format&fit=crop",
        },
        {
          t: "Presión",
          d: "Manómetros analógicos/digitales y transductores.",
          img: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
        },
        {
          t: "Servicio en sitio",
          d: "Equipos móviles en Nuevo México, Texas y Chihuahua.",
          img: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=1200&auto=format&fit=crop",
        },
        {
          t: "Registros digitales",
          d: "Certificados con incertidumbre y trazabilidad.",
          img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop",
        },
      ],
    },
  };

  const t = text[lang];

  return (
    <Section id="capabilities" className="bg-slate-50">
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        className="text-4xl md:text-5xl font-semibold text-slate-900"
      >
        {t.heading}
      </motion.h2>
      <p className="mt-3 text-slate-600 max-w-prose">{t.sub}</p>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {t.items.map((it) => (
          <Card key={it.t}>
            <img
              src={it.img}
              alt={it.t}
              className="rounded-md mb-4 h-32 w-full object-cover"
            />
            <h3 className="text-xl font-semibold text-slate-900">{it.t}</h3>
            <p className="mt-2 text-slate-600 text-sm">{it.d}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

// ------------------ WHY US ------------------

function WhyUs({ lang }: { lang: Lang }) {
  interface WhyItem {
    t: string;
    d: string;
  }

  const text: Record<
    Lang,
    { heading: string; sub: string; items: WhyItem[] }
  > = {
    en: {
      heading: "Why Choose Us",
      sub: "Reliable processes backed by documentation and experience.",
      items: [
        {
          t: "Fast turnaround",
          d: "Most calibrations completed within a week.",
        },
        {
          t: "Mobile calibration",
          d: "We come on-site to minimize downtime.",
        },
        {
          t: "Traceable standards",
          d: "NIST-traceable procedures and equipment.",
        },
        {
          t: "Bilingual support",
          d: "Reports available in English and Spanish.",
        },
      ],
    },
    es: {
      heading: "¿Por qué elegirnos?",
      sub: "Procesos confiables respaldados por documentación y experiencia.",
      items: [
        {
          t: "Entrega rápida",
          d: "La mayoría de las calibraciones se completan en una semana.",
        },
        {
          t: "Calibración en sitio",
          d: "Vamos a tus instalaciones para reducir tiempos muertos.",
        },
        {
          t: "Estándares trazables",
          d: "Procedimientos y equipos trazables a NIST.",
        },
        {
          t: "Atención bilingüe",
          d: "Reportes disponibles en inglés y español.",
        },
      ],
    },
  };

  const t = text[lang];

  return (
    <Section id="why" className="bg-white">
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        className="text-4xl md:text-5xl font-semibold text-slate-900"
      >
        {t.heading}
      </motion.h2>
      <p className="mt-3 text-slate-600 max-w-prose">{t.sub}</p>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {t.items.map((r) => (
          <Card key={r.t}>
            <h3 className="text-lg font-semibold text-slate-900">{r.t}</h3>
            <p className="mt-2 text-slate-600 text-sm">{r.d}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

// ------------------ CERTIFICATIONS ------------------

function Certs({ lang }: { lang: Lang }) {
  interface CertText {
    heading: string;
    bullets: string[];
    cardTitle: string;
  }

  const text: Record<Lang, CertText> = {
    en: {
      heading: "Certifications & Traceability",
      bullets: [
        "ISO/IEC 17025-aligned procedures",
        "NIST-traceable standards",
        "Documented uncertainty budgets",
        "Digital certificates for all assets",
      ],
      cardTitle: "Sample Certificate",
    },
    es: {
      heading: "Certificaciones y trazabilidad",
      bullets: [
        "Procedimientos alineados con ISO/IEC 17025",
        "Estándares trazables a NIST",
        "Presupuestos de incertidumbre documentados",
        "Certificados digitales para todos los equipos",
      ],
      cardTitle: "Certificado de ejemplo",
    },
  };

  const t = text[lang];

  return (
    <Section id="certs" className="bg-slate-50">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show">
          <h2 className="text-4xl md:text-5xl font-semibold text-slate-900">
            {t.heading}
          </h2>
          <ul className="mt-6 space-y-3 text-slate-700 text-lg list-disc list-inside">
            {t.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <p className="font-semibold text-slate-800 mb-2">{t.cardTitle}</p>
          <p className="font-mono text-slate-700 text-sm leading-7">
            CERT #2025-ACME-001
            <br />
            Customer / Cliente: MicroPrecision ABQ
            <br />
            Asset / Equipo: Fluke 87V DMM
            <br />
            Uncertainty / Incertidumbre: ±(0.05% + 2 counts)
            <br />
            Technician / Técnico: R. Calleros
          </p>
          <img
            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop"
            alt="Document desk"
            className="rounded-lg mt-4 h-32 w-full object-cover"
          />
        </motion.div>
      </div>
    </Section>
  );
}

// ------------------ PROCESS ------------------

function Process({ lang }: { lang: Lang }) {
  interface Step {
    n: string;
    t: string;
    d: string;
  }

  const text: Record<
    Lang,
    { heading: string; sub: string; steps: Step[] }
  > = {
    en: {
      heading: "Our Process",
      sub: "A straightforward workflow designed to minimize downtime.",
      steps: [
        {
          n: "01",
          t: "Submit List",
          d: "Send your equipment list – Excel, PDF, or text.",
        },
        {
          n: "02",
          t: "Approve Quote",
          d: "We provide clear turnaround times and pricing.",
        },
        {
          n: "03",
          t: "Calibration",
          d: "On-site or in-lab work by technicians.",
        },
        {
          n: "04",
          t: "Certificates",
          d: "Digital delivery with uncertainty and traceability.",
        },
      ],
    },
    es: {
      heading: "Nuestro proceso",
      sub: "Un flujo de trabajo claro para reducir tiempos muertos.",
      steps: [
        {
          n: "01",
          t: "Lista de equipos",
          d: "Envíanos tu lista en Excel, PDF o texto.",
        },
        {
          n: "02",
          t: "Cotización",
          d: "Te enviamos tiempos de entrega y precios claros.",
        },
        {
          n: "03",
          t: "Calibración",
          d: "Trabajo en laboratorio o en sitio por técnicos calificados.",
        },
        {
          n: "04",
          t: "Certificados",
          d: "Entrega digital con trazabilidad e incertidumbre.",
        },
      ],
    },
  };

  const t = text[lang];

  return (
    <Section id="process" className="bg-white">
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        className="text-4xl md:text-5xl font-semibold text-slate-900"
      >
        {t.heading}
      </motion.h2>
      <p className="mt-3 text-slate-600 max-w-prose">{t.sub}</p>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {t.steps.map((s) => (
          <Card key={s.n}>
            <div className="text-3xl font-bold text-blue-600">{s.n}</div>
            <h3 className="mt-2 text-xl font-semibold text-slate-900">{s.t}</h3>
            <p className="mt-2 text-slate-600 text-sm">{s.d}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

// ------------------ CONTACT ------------------

function Contact({ lang }: { lang: Lang }) {
  interface ContactText {
    heading: string;
    sub: string;
    name: string;
    email: string;
    phone: string;
    company: string;
    modality: string;
    urgency: string;
    equipmentList: string;
    reminders: string;
    send: string;
    location: string;
    cards: { phone: string; email: string };
  }

  const text: Record<Lang, ContactText> = {
    en: {
      heading: "Contact us",
      sub: "Local calibration experts serving Albuquerque, El Paso, and Juárez.",
      name: "Name*",
      email: "Email*",
      phone: "Phone / WhatsApp",
      company: "Company",
      modality: "Modality",
      urgency: "Urgency",
      equipmentList: "Equipment list (model/quantity/ranges)",
      reminders: "I want to receive recalibration reminders",
      send: "Send",
      location: "Cd. Juárez, Chihuahua",
      cards: {
        phone: "+52 (xxx) xxx xxxx",
        email: "contacto@tudominio.mx",
      },
    },
    es: {
      heading: "Sobre nosotros",
      sub: "Equipo local especializado en calibración con enfoque en tiempos de respuesta, trazabilidad y servicio al cliente. Atendemos Cd. Juárez y El Paso del Norte.",
      name: "Nombre*",
      email: "Correo*",
      phone: "Teléfono / WhatsApp",
      company: "Empresa",
      modality: "Modalidad",
      urgency: "Urgencia",
      equipmentList: "Lista de equipos (marca/modelo, cantidad, rangos)",
      reminders: "Deseo recibir recordatorios de recalibración",
      send: "Enviar",
      location: "Cd. Juárez, Chihuahua",
      cards: {
        phone: "+52 (xxx) xxx xxxx",
        email: "contacto@tudominio.mx",
      },
    },
  };

  const t = text[lang];

  return (
    <Section id="contact" className="bg-slate-50 relative">
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* LEFT SIDE */}
        <div>
          <h2 className="text-4xl font-semibold text-slate-900">
            {t.heading}
          </h2>
          <p className="text-slate-600 mt-4 max-w-prose">{t.sub}</p>

          <div className="flex flex-col gap-4 mt-10">
            <div className="flex items-center gap-4 p-4 border rounded-xl bg-white shadow-sm">
              <Phone className="w-6 h-6 text-blue-600" />
              <span className="text-slate-700">{t.cards.phone}</span>
            </div>

            <div className="flex items-center gap-4 p-4 border rounded-xl bg-white shadow-sm">
              <Mail className="w-6 h-6 text-blue-600" />
              <span className="text-slate-700">{t.cards.email}</span>
            </div>

            <div className="flex items-center gap-4 p-4 border rounded-xl bg-white shadow-sm">
              <MapPin className="w-6 h-6 text-blue-600" />
              <span className="text-slate-700">{t.location}</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE — FORM */}
        <div className="bg-white border rounded-2xl shadow-md p-8">
          <h3 className="text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2">
            <MessageSquareText className="w-5 h-5 text-blue-600" />
            Solicitar cotización
          </h3>

          <form
            method="POST"
            action="https://formspree.io/f/your-id-here"
            className="grid grid-cols-2 gap-4"
          >
            <input
              className="col-span-1 border rounded-lg p-3 bg-slate-50"
              placeholder={t.name}
              name="name"
              required
            />

            <input
              className="col-span-1 border rounded-lg p-3 bg-slate-50"
              placeholder={t.company}
              name="company"
            />

            <input
              className="col-span-1 border rounded-lg p-3 bg-slate-50"
              type="email"
              placeholder={t.email}
              name="email"
              required
            />

            <input
              className="col-span-1 border rounded-lg p-3 bg-slate-50"
              placeholder={t.phone}
              name="phone"
            />

            <select
              className="col-span-1 border rounded-lg p-3 bg-slate-50"
              name="modality"
            >
              <option>{t.modality}</option>
              <option>En sitio</option>
              <option>Laboratorio</option>
            </select>

            <select
              className="col-span-1 border rounded-lg p-3 bg-slate-50"
              name="urgency"
            >
              <option>{t.urgency}</option>
              <option>Normal</option>
              <option>Urgente</option>
            </select>

            <textarea
              className="col-span-2 border rounded-lg p-3 bg-slate-50"
              rows={4}
              placeholder={t.equipmentList}
              name="equipment_list"
            />

            <input className="col-span-2" type="file" name="file" />

            <label className="col-span-2 flex items-center gap-2 text-sm text-slate-600 mt-2">
              <input type="checkbox" name="reminders" />
              {t.reminders}
            </label>

            <button className="col-span-2 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 mt-4 flex items-center justify-center gap-2">
              {t.send}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-xs text-slate-500 mt-3">
            Usamos tus datos únicamente para cotizar y emitir certificados.
          </p>
        </div>
      </div>

      {/* WHATSAPP FLOATING BUTTON */}
      <a
        href="https://wa.me/5210000000000"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-xl transition z-50"
      >
        <MessageSquareText className="w-7 h-7" />
      </a>
    </Section>
  );
}

// ------------------ FOOTER ------------------

function Footer({ lang }: { lang: Lang }) {
  const text: Record<
    Lang,
    { copyright: string; links: { href: string; label: string }[] }
  > = {
    en: {
      copyright: `© ${new Date().getFullYear()} ACME Calibration`,
      links: [
        { href: "#home", label: "Home" },
        { href: "#capabilities", label: "Capabilities" },
        { href: "#certs", label: "Certifications" },
        { href: "#contact", label: "Contact" },
      ],
    },
    es: {
      copyright: `© ${new Date().getFullYear()} ACME Calibración`,
      links: [
        { href: "#home", label: "Inicio" },
        { href: "#capabilities", label: "Capacidades" },
        { href: "#certs", label: "Certificaciones" },
        { href: "#contact", label: "Contacto" },
      ],
    },
  };

  const t = text[lang];

  return (
    <footer className="bg-white border-t border-slate-200 py-10 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-6">
        <p className="text-slate-600 text-sm">{t.copyright}</p>
        <nav className="flex gap-6 text-sm text-slate-600">
          {t.links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-slate-900">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

// ------------------ NAVBAR ------------------

function Navbar({
  lang,
  setLang,
}: {
  lang: Lang;
  setLang: (l: Lang) => void;
}) {
  const t: Record<
    Lang,
    { logo: string; links: { href: string; label: string }[] }
  > = {
    en: {
      logo: "Calibración Juárez",
      links: [
        { href: "#capabilities", label: "Services" },
        { href: "#process", label: "Process" },
        { href: "#certs", label: "Certifications" },
        { href: "#contact", label: "Contact" },
      ],
    },
    es: {
      logo: "Calibración Juárez",
      links: [
        { href: "#capabilities", label: "Servicios" },
        { href: "#process", label: "Proceso" },
        { href: "#certs", label: "Certificaciones" },
        { href: "#contact", label: "Contacto" },
      ],
    },
  };

  const nav = t[lang];

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <a href="#home" className="text-lg font-semibold text-slate-900">
          {nav.logo}
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-700">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-slate-900">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={() => setLang("en")}
            className={cx(
              "px-3 py-1 rounded-full border",
              lang === "en"
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white text-slate-700 border-slate-300"
            )}
          >
            EN
          </button>
          <button
            onClick={() => setLang("es")}
            className={cx(
              "px-3 py-1 rounded-full border",
              lang === "es"
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white text-slate-700 border-slate-300"
            )}
          >
            ES
          </button>
        </div>
      </div>
    </header>
  );
}

// ------------------ MAIN PAGE ------------------

export default function BilingualCalibrationSite() {
  const [lang, setLang] = useState<Lang>("es");

  return (
    <div className="font-sans bg-white text-slate-900">
      <Navbar lang={lang} setLang={setLang} />
      <main>
        <Hero lang={lang} />
        <Capabilities lang={lang} />
        <WhyUs lang={lang} />
        <Certs lang={lang} />
        <Process lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
