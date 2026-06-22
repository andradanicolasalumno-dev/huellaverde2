import React, { useState, useEffect } from "react";
import { 
  Leaf, 
  ArrowRight, 
  TrendingDown, 
  Wind, 
  Users, 
  Shield, 
  Menu, 
  X, 
  Send,
  MessageCircle,
  Instagram,
  Facebook,
  Twitter,
  ChevronDown,
  Globe,
  Flame,
  Award,
  Zap,
  CheckCircle,
  Sparkles,
  Heart,
  Droplet,
  Trash2,
  TreePine,
  ExternalLink
} from "lucide-react";

// Interactive Components
import GreenChallenge from "./components/GreenChallenge";
import SavingsSimulator from "./components/SavingsSimulator";
import CityBuilder from "./components/CityBuilder";
import HomeComparison from "./components/HomeComparison";
import HuellaVerdeLogo from "./components/HuellaVerdeLogo";
import HuellaVerdeAvatar from "./components/HuellaVerdeAvatar";
import CenmaLogo from "./components/CenmaLogo";
import AgecLogo from "./components/AgecLogo";
import CenmaLanding from "./components/CenmaLanding";
import Dashboard from "./components/Dashboard";

// Static Data
import { SDG_TARGETS, BENEFIT_ITEMS } from "./data";

export default function App() {
  // Active subview: standard landing vs CENMA school landing vs Dashboard
  const [activeView, setActiveView] = useState<"home" | "cenma" | "dashboard">("home");

  // Mobile navigation state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  
  // Gallery active filter
  const [galleryFilter, setGalleryFilter] = useState<"todos" | "energia" | "reciclaje" | "hogares" | "espacios">("todos");

  // Counter stats animation values
  const [carbonCounter, setCarbonCounter] = useState<number>(0);
  const [householdsCounter, setHouseholdsCounter] = useState<number>(0);
  const [treesCounter, setTreesCounter] = useState<number>(0);

  // Form states
  const [loadingForm, setLoadingForm] = useState<boolean>(false);
  const [formSuccess, setFormSuccess] = useState<boolean>(false);
  const [contactData, setContactData] = useState({
    nombre: "",
    email: "",
    comunidad: "residencial",
    mensaje: ""
  });

  // Animated counters simulation on load
  useEffect(() => {
    let carbonTarget = 14500; // Tons of CO2 saved
    let householdsTarget = 3400; // Homes registered
    let treesTarget = 24800; // Trees planted

    let duration = 2500; // ms
    let steps = 40;
    let stepTime = duration / steps;
    
    let stepCount = 0;

    const interval = setInterval(() => {
      stepCount++;
      setCarbonCounter(Math.round((carbonTarget / steps) * stepCount));
      setHouseholdsCounter(Math.round((householdsTarget / steps) * stepCount));
      setTreesCounter(Math.round((treesTarget / steps) * stepCount));

      if (stepCount >= steps) {
        setCarbonCounter(carbonTarget);
        setHouseholdsCounter(householdsTarget);
        setTreesCounter(treesTarget);
        clearInterval(interval);
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, []);

  // Smooth scroll helper with view navigation
  const scrollTo = (id: string) => {
    setActiveView("home");
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
    setIsMobileMenuOpen(false);
  };

  // Form submission handler
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingForm(true);
    setTimeout(() => {
      setLoadingForm(false);
      setFormSuccess(true);
      // Reset
      setContactData({ nombre: "", email: "", comunidad: "residencial", mensaje: "" });
      // auto hide alert
      setTimeout(() => setFormSuccess(false), 8000);
    }, 1500);
  };

  // Themed Unsplash Images for our Gallery
  const GALLERY_IMAGES = [
    {
      id: 1,
      title: "Parque Solar Comunitario",
      category: "energia",
      desc: "Paneles solares de alta potencia instalados cooperativamente en terrenos recuperados.",
      url: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      title: "Biodiversidad Urbana",
      category: "espacios",
      desc: "Corredores de vegetación silvestre plantados por colectivos vecinales para retener polinizadores.",
      url: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 3,
      title: "Hogar Carbono Cero",
      category: "hogares",
      desc: "Arquitectura solar pasiva con aislamiento orgánico de celulosa y sistemas de biomasa.",
      url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 4,
      title: "Clasificación Vecinal Inteligente",
      category: "reciclaje",
      desc: "Centro cerrado de compostaje comunitario de hortalizas y compostaje orgánico.",
      url: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 5,
      title: "Aerogeneradores Autogestionados",
      category: "energia",
      desc: "Microturbinas eólicas de baja frecuencia integradas a la red de autoconsumo.",
      url: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 6,
      title: "Sistemas Captores Pluviales",
      category: "hogares",
      desc: "Cisternas filtradoras subterráneas para riego pasivo y saneamiento ecológico de sanitarios.",
      url: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const filteredGallery = galleryFilter === "todos" 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.category === galleryFilter);

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-brand-500 selection:text-white bg-slate-50/40">
      
      {/* Dynamic Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-emerald-100 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          
          {/* Logo Brand */}
          <button 
            onClick={() => {
              setActiveView("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-3 text-brand-800 hover:text-brand-900 font-display text-xl font-bold transition-all cursor-pointer outline-none group"
          >
            <HuellaVerdeLogo className="w-12 h-12 transition-transform duration-300 group-hover:scale-105" />
            <span className="tracking-tight text-slate-900 font-extrabold flex flex-col items-start leading-[1.1]">
              <span className="flex items-center gap-1">Huella <span className="text-brand-600 font-medium">Verde</span></span>
              <span className="text-[10px] text-slate-500 font-medium tracking-widest uppercase">Río Cuarto</span>
            </span>
          </button>

          {/* Regular Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <button onClick={() => scrollTo("about-section")} className="text-slate-600 hover:text-brand-700 text-sm font-semibold cursor-pointer transition-colors">Sobre el Proyecto</button>
            <button onClick={() => scrollTo("comparison-section")} className="text-slate-600 hover:text-brand-700 text-sm font-semibold cursor-pointer transition-colors">Comparador</button>
            <button onClick={() => scrollTo("calculator-section")} className="text-slate-600 hover:text-brand-700 text-sm font-semibold cursor-pointer transition-colors">Calcula tu Huella</button>
            <button onClick={() => scrollTo("simulator-section")} className="text-slate-600 hover:text-brand-700 text-sm font-semibold cursor-pointer transition-colors">Simulador</button>
            <button onClick={() => scrollTo("city-builder-section")} className="text-slate-600 hover:text-brand-700 text-sm font-semibold cursor-pointer transition-colors">Modo Ciudad</button>
            <button onClick={() => scrollTo("sdg-section")} className="text-slate-600 hover:text-brand-700 text-sm font-semibold cursor-pointer transition-colors">ODS</button>
          </nav>

          {/* CTA Header Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => {
                setActiveView("dashboard");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-4 py-2 bg-slate-950 duration-300 hover:bg-slate-900 border-2 border-slate-200/20 text-slate-100 text-xs font-bold rounded-full transition-all cursor-pointer flex items-center gap-1.5 hover:border-slate-300/30"
            >
              <span>Dashboard Comunal 📊</span>
            </button>
            <button
              onClick={() => {
                setActiveView("cenma");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-5 py-2.5 rounded-full bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs transition-all hover:shadow-lg hover:shadow-brand-500/20 active:scale-95 cursor-pointer flex items-center gap-1.5"
            >
              <span>Proyecto CENMA 🎓</span>
            </button>
          </div>

          {/* Burger Toggle button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-brand-700 hover:bg-slate-50 rounded-lg cursor-pointer transition-all"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Small screen mobile dropdown navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 px-6 py-4 space-y-3.5 shadow-inner">
            <button onClick={() => scrollTo("about-section")} className="block w-full text-left py-2 text-slate-600 hover:text-brand-700 font-semibold text-sm">Sobre el Proyecto</button>
            <button onClick={() => scrollTo("comparison-section")} className="block w-full text-left py-2 text-slate-600 hover:text-brand-700 font-semibold text-sm">Comparador</button>
            <button onClick={() => scrollTo("calculator-section")} className="block w-full text-left py-2 text-slate-600 hover:text-brand-700 font-semibold text-sm">Calcula tu Huella</button>
            <button onClick={() => scrollTo("simulator-section")} className="block w-full text-left py-2 text-slate-600 hover:text-brand-700 font-semibold text-sm">Simulador</button>
            <button onClick={() => scrollTo("city-builder-section")} className="block w-full text-left py-2 text-slate-600 hover:text-brand-700 font-semibold text-sm">Modo Ciudad</button>
            <button onClick={() => scrollTo("sdg-section")} className="block w-full text-left py-2 text-slate-600 hover:text-brand-700 font-semibold text-sm">ODS</button>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button 
                onClick={() => {
                  setActiveView("dashboard");
                  setIsMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }} 
                className="w-full text-center py-2.5 rounded-full bg-slate-900 border border-slate-800 text-white font-semibold text-[10.5px] cursor-pointer"
              >
                Dashboard 📊
              </button>
              <button 
                onClick={() => {
                  setActiveView("cenma");
                  setIsMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }} 
                className="w-full text-center py-2.5 rounded-full bg-brand-500 hover:bg-brand-600 text-white font-semibold text-[10.5px] cursor-pointer"
              >
                Proyecto CENMA 🎓
              </button>
            </div>
          </div>
        )}
      </header>

      {activeView === "cenma" ? (
        <CenmaLanding onBack={() => { setActiveView("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
      ) : activeView === "dashboard" ? (
        <Dashboard onBack={() => { setActiveView("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
      ) : (
        <>
          {/* Hero Section */}
          <section className="relative bg-gradient-to-b from-white/90 via-emerald-50/10 to-transparent py-16 lg:py-24 overflow-hidden border-b border-slate-100">
        
        {/* Decorative natural ambient blob layers */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-100/30 rounded-full blur-3xl pointer-events-none -translate-y-12" />
        <div className="absolute bottom-10 left-0 w-[350px] h-[350px] bg-brand-100/15 rounded-full blur-2xl pointer-events-none -translate-x-12" />

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text information */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-100 text-brand-900 rounded-full text-xs font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 bg-brand-500 rounded-full animate-ping" />
              <span>Iniciativa Latinoamericana 2026</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight text-slate-900 leading-[1.1]">
              Huella <span className="text-brand-500 bg-gradient-to-r from-brand-500 to-emerald-600 bg-clip-text text-transparent">Verde</span>
            </h1>
            
            <p className="text-xl sm:text-2xl font-display font-medium text-slate-800 leading-snug">
              Transformando el consumo en acciones sostenibles.
            </p>

            <blockquote className="text-slate-600 text-base md:text-lg italic leading-relaxed border-l-4 border-brand-400 pl-4 py-1 stroke-slate-50 font-normal py-2 max-w-2xl mx-auto lg:mx-0">
              "Cada decisión de consumo deja una huella. Huella Verde transforma esa huella en una oportunidad para construir un futuro más sostenible."
            </blockquote>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => scrollTo("calculator-section")}
                className="w-full sm:w-auto px-8 py-4 bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm rounded-full transition-all flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-brand-500/20 active:translate-y-0.5 cursor-pointer"
              >
                Comenzar Desafío <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollTo("about-section")}
                className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold text-sm rounded-full transition-all flex items-center justify-center gap-2 hover:border-slate-300 shadow-sm cursor-pointer"
              >
                Descubrir el Proyecto
              </button>
            </div>

            {/* Micro credentials logs */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-slate-200/60 max-w-md mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <span className="text-xs text-slate-400 font-medium font-mono uppercase block">Socio Fundador</span>
                <span className="text-sm font-bold text-slate-700">ONG EcoPlanet</span>
              </div>
              <div className="text-center lg:text-left">
                <span className="text-xs text-slate-400 font-medium font-mono uppercase block">Certificado</span>
                <span className="text-sm font-bold text-slate-700">ESG Compliant</span>
              </div>
              <div className="text-center lg:text-left col-span-2 sm:col-span-1">
                <span className="text-xs text-slate-400 font-medium font-mono uppercase block">Puntuación Regional</span>
                <span className="text-sm font-bold text-slate-700">4.88 / 5.0 ★</span>
              </div>
            </div>
          </div>

          {/* Hero mockup/artistic graphics structure (Right) */}
          <div className="lg:col-span-5 relative flex flex-col items-center">
            {/* The Avatar as a warm mascot helper */}
            <div className="mb-6 relative z-30 scale-100 md:scale-105 transition-all">
              <HuellaVerdeAvatar 
                className="w-48 h-48 sm:w-56 sm:h-56" 
                speechBubbleText="¡Hola! Soy Huellita 🌿 protectora de la biodiversidad de Río Cuarto. Estoy acá para guiarte hacia un estilo de vida de Carbono Cero. ¡Empezá simulando tu impacto abajo!" 
                bubblePosition="top"
              />
            </div>

            <div className="aspect-square max-w-[400px] lg:max-w-none w-full relative rounded-3xl bg-radial-gradient from-emerald-500/10 to-transparent p-4">
              
              {/* Overlapping Glassmorphism Cards representing Huella Verde's system assets */}
              {/* Card 1: Main Concept */}
              <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-emerald-100 shadow-xl shadow-brand-950/5 relative z-15 transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="mb-3">
                  <HuellaVerdeLogo className="w-12 h-12" />
                </div>
                <h3 className="text-sm font-bold font-display text-slate-900 mb-1">Impacto Verde</h3>
                <p className="text-[11px] text-slate-500 leading-relaxed mb-3">
                  Monitoreamos tu transición hacia energías limpias y entregamos recompensas de créditos ecológicos vecinales.
                </p>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-500 rounded-full w-4/6" />
                </div>
                <div className="flex justify-between items-center text-[9px] font-mono text-slate-400 font-medium mt-1">
                  <span>META COMUNAL</span>
                  <span>68% ALCANZADO</span>
                </div>
              </div>

              {/* Card 2: Tiny statistics bubble */}
              <div className="absolute top-1/2 right-2 bg-slate-900/95 text-white rounded-2xl p-4 border border-slate-800 shadow-xl z-20 transform rotate-3 hover:rotate-0 transition-all duration-300 max-w-[200px]">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[9px] font-mono tracking-wide uppercase text-slate-400 font-semibold">Tasa De Emisiones</span>
                </div>
                <div className="text-base font-bold text-slate-100 font-display">
                  -85% <span className="text-[10px] font-normal text-slate-400">CO₂ Reducido</span>
                </div>
                <p className="text-[9px] text-slate-400 mt-1">Con instalación de bombas térmicas certificadas.</p>
              </div>

              {/* Card 3: Mini chart graphic decoration */}
              <div className="absolute top-1/3 -left-4 bg-emerald-50 rounded-2xl p-3 border border-emerald-200/50 shadow-lg z-10 text-[10px] font-bold text-emerald-800 flex items-center gap-2 max-w-[160px] transform -rotate-6">
                <div className="w-5 h-5 bg-emerald-200 rounded-full flex items-center justify-center text-xs">🌱</div>
                <div>
                  <div className="font-semibold text-emerald-900 text-[10px]">Reforestación</div>
                  <div className="text-[9px] text-slate-500 font-normal font-mono">+24,800 árboles</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Statistics counters section */}
      <section className="bg-emerald-950 text-white py-12 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none">
          <svg width="400" height="200" viewBox="0 0 100 100" fill="none">
            <path d="M0,50 Q25,20 50,55 T100,50" stroke="#fff" strokeWidth="1" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center items-center divide-y sm:divide-y-0 sm:divide-x divide-emerald-800/60">
          <div className="py-6 sm:py-0">
            <div className="text-3xl lg:text-4xl font-extrabold font-mono tracking-tight text-brand-300">
              +{carbonCounter.toLocaleString()}
            </div>
            <div className="text-xs uppercase tracking-widest text-slate-300 font-semibold mt-1 font-mono">Toneladas CO₂ Evitadas</div>
          </div>
          <div className="py-6 sm:py-0">
            <div className="text-3xl lg:text-4xl font-extrabold font-mono tracking-tight text-brand-300">
              {householdsCounter.toLocaleString()}
            </div>
            <div className="text-xs uppercase tracking-widest text-slate-300 font-semibold mt-1 font-mono">Hogares Sustentables</div>
          </div>
          <div className="py-6 sm:py-0">
            <div className="text-3xl lg:text-4xl font-extrabold font-mono tracking-tight text-brand-300">
              +{treesCounter.toLocaleString()}
            </div>
            <div className="text-xs uppercase tracking-widest text-slate-300 font-semibold mt-1 font-mono">Árboles Plantados</div>
          </div>
        </div>
      </section>

      {/* Sobre el Proyecto & Beneficios */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-6 space-y-24" id="about-section">
        
        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs text-brand-700 uppercase tracking-widest font-mono font-bold">Nuestra Filosofía</span>
            <h2 className="text-3xl lg:text-4xl font-display font-medium text-slate-900 leading-tight">
              ¿Qué es la iniciativa Huella Verde?
            </h2>
            <p className="text-slate-650 leading-relaxed text-sm md:text-base">
              Huella Verde es una plataforma tecnológica y consultora de transición ecológica residencial. Ayudamos a familias, consorcios vecinales y pequeñas empresas a auditar sus patrones de consumo ordinarios, proponer reformas de infraestructura viables y certificar su disminución en las huellas hídricas y de carbono.
            </p>
            <p className="text-slate-650 leading-relaxed text-sm md:text-base">
              Al potenciar el autoconsumo solar, implementar captaciones pluviales inteligentes y motivar reciclajes coordinados, buscamos descarbonizar los barrios desde adentro, fomentando la rentabilidad económica de forma paralela.
            </p>

            {/* Interactive lists */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-start gap-2.5">
                <span className="text-lg">🌿</span>
                <div>
                  <h4 className="font-bold text-slate-800 text-xs font-display">Objetivos Ambientales</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Neutralizar el 100% del carbono vecinal residual.</p>
                </div>
              </div>
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-start gap-2.5">
                <span className="text-lg">🤝</span>
                <div>
                  <h4 className="font-bold text-slate-800 text-xs font-display">Retorno Comunitario</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Crear áreas protegidas para la biodiversidad urbana.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            {/* Collage mockup / benefits representation */}
            <div className="relative rounded-3xl p-2 bg-gradient-to-tr from-brand-200 to-rose-100 shadow-md">
              <div className="bg-white rounded-2xl overflow-hidden p-6 space-y-6">
                <h3 className="font-bold font-display text-slate-900 text-lg border-b border-slate-100 pb-3 flex items-center gap-1.5">
                  🌱 Impacto Directo Residencial
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3.5">
                    <div className="p-2 bg-brand-50 rounded-xl text-brand-700 shrink-0 font-bold text-xs font-mono">01</div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">Disminución de derroche hídrico</h4>
                      <p className="text-xs text-slate-500 mt-0.5">Las válvulas reguladoras y los consejos personalizados evitan pérdidas pasivas de fluidos.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <div className="p-2 bg-brand-50 rounded-xl text-brand-700 shrink-0 font-bold text-xs font-mono">02</div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">Transición solar subvencionada</h4>
                      <p className="text-xs text-slate-500 mt-0.5">Facilitamos la instalación de paneles coordinados, amoldados al plan fiscal comunal.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <div className="p-2 bg-brand-50 rounded-xl text-brand-700 shrink-0 font-bold text-xs font-mono">03</div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">Conciencia en Acción</h4>
                      <p className="text-xs text-slate-500 mt-0.5">La gamificación y auditoría de datos transforman lo abstracto en cambios mensurables.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Cards Section */}
        <div className="space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs text-brand-700 uppercase tracking-widest font-mono font-bold">Ventajas Clave</span>
            <h3 className="text-2xl sm:text-3xl font-display font-medium text-slate-900 mt-1">
              ¿Por qué es beneficioso para ti?
            </h3>
            <p className="text-slate-500 text-xs md:text-sm mt-3">
              Adoptar medidas verdes no sólo beneficia los ecosistemas, sino que eleva tu bienestar, salud y rentabilidad económica de mediano plazo.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BENEFIT_ITEMS.map((benefit, idx) => {
              // Custom icon selection mapped
              let iconElement = <Shield className="w-5.5 h-5.5" />;
              if (benefit.iconName === "TrendingDown") iconElement = <TrendingDown className="w-5.5 h-5.5" />;
              if (benefit.iconName === "Wind") iconElement = <Wind className="w-5.5 h-5.5" />;
              if (benefit.iconName === "Users") iconElement = <Users className="w-5.5 h-5.5" />;

              return (
                <div 
                  key={idx} 
                  className="bg-white p-6 rounded-2xl border border-emerald-100 hover:border-brand-300 transition-all shadow-sm shadow-emerald-950/2 hover:shadow-lg hover:shadow-emerald-900/5 group"
                >
                  <div className="p-3 bg-brand-50 text-brand-650 rounded-xl inline-block mb-4 transition-all group-hover:bg-brand-500 group-hover:text-white">
                    {iconElement}
                  </div>
                  <h4 className="text-base font-bold text-slate-900 font-display mb-2">
                    {benefit.title}
                  </h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </section>

      {/* Comparison segment */}
      <section className="bg-slate-50 py-16 lg:py-24 border-t border-b border-emerald-100/50">
        <div className="max-w-7xl mx-auto px-6">
          <HomeComparison />
        </div>
      </section>

      {/* Challenge "Mi Huella Verde" - Gamified Quiz */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-6">
        <div className="space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs text-brand-700 uppercase tracking-widest font-mono font-bold">Autoevaluación</span>
            <h3 className="text-2xl sm:text-3xl font-display font-medium text-slate-900 mt-1">
              Desafío "Calcula tu Huella Verde"
            </h3>
            <p className="text-slate-500 text-xs md:text-sm mt-3">
              Completa el cuestionario interactivo de 5 preguntas rápidas para descubrir tu insignia ecológica y recibir consejos inmediatos de optimización hídrica e lumínica.
            </p>
          </div>
          
          <GreenChallenge />
        </div>
      </section>

      {/* Savings Simulator with Sliders */}
      <section className="bg-slate-50 py-16 lg:py-24 border-t border-b border-emerald-100/50">
        <div className="max-w-7xl mx-auto px-6">
          <SavingsSimulator />
        </div>
      </section>

      {/* Modo Ciudad Sostenible interactive SVG builder */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-6">
        <div className="space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs text-brand-700 uppercase tracking-widest font-mono font-bold">Visualizador de Comuna</span>
            <h3 className="text-2xl sm:text-3xl font-display font-medium text-slate-900 mt-1">
              Diseño de Eco-Comunidad
            </h3>
            <p className="text-slate-500 text-xs md:text-sm mt-3">
              Activa o apaga diferentes infraestructuras ecológicas colectivas para visualizar cómo cambia el paisaje urbano de una comunidad gris a un refugio verde floreciente.
            </p>
          </div>

          <CityBuilder />
        </div>
      </section>

      {/* Filterable Gallery Grid */}
      <section className="bg-slate-50 py-20 lg:py-28 border-t border-b border-emerald-100/50">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs text-brand-700 uppercase tracking-widest font-mono font-bold font-semibold">Galeria de Proyectos</span>
            <h3 className="text-2xl sm:text-3xl font-display font-medium text-slate-900 mt-1">
              Nuestras Iniciativas en Foto
            </h3>
            <p className="text-slate-500 text-xs md:text-sm mt-3">
              Inspecciona los proyectos certificados activos instalados por el consorcio de consultores ecológicos Huella Verde.
            </p>
          </div>

          {/* Render filters menu list */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { id: "todos", label: "Ver Todos" },
              { id: "energia", label: "Energía Solar y Wind" },
              { id: "reciclaje", label: "Reciclaje y Compost" },
              { id: "hogares", label: "Hogares Sustentables" },
              { id: "espacios", label: "Espacios Verdes" }
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setGalleryFilter(btn.id as any)}
                className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all outline-none ${
                  galleryFilter === btn.id
                    ? "bg-brand-500 text-white shadow-sm"
                    : "bg-white text-slate-600 border border-slate-200/85 hover:border-slate-350 hover:bg-slate-50"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Grid Layout of items with modern hover */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((img) => (
              <div 
                key={img.id}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-brand-200 shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Image panel with hover effect */}
                <div className="aspect-video relative overflow-hidden bg-slate-100">
                  <img 
                    src={img.url} 
                    alt={img.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-[9px] font-mono font-bold text-brand-800 px-2.5 py-0.8 rounded-full border border-emerald-100 uppercase tracking-widest">
                    {img.category}
                  </div>
                </div>

                {/* Meta details */}
                <div className="p-5">
                  <h5 className="font-bold text-slate-800 font-display text-base group-hover:text-brand-700 transition-colors">
                    {img.title}
                  </h5>
                  <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                    {img.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* UN SDGs (ODS Goals alignment section) */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-6 space-y-12" id="sdg-section">
        
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs text-brand-700 uppercase tracking-widest font-mono font-bold">Compromiso Mundial</span>
          <h3 className="text-2xl sm:text-3xl font-display font-medium text-slate-900 mt-1">
            Alineación con Objetivos ODS
          </h3>
          <p className="text-slate-500 text-xs md:text-sm mt-3">
            Huella Verde se diseña para cooperar de forma activa con los Objetivos de Desarrollo Sostenible (ODS) de las Naciones Unidas.
          </p>
        </div>

        {/* SDG details layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SDG_TARGETS.map((sdg) => (
            <div 
              key={sdg.number}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header Banner representing SDG badge number */}
                <div className={`bg-gradient-to-r ${sdg.color} p-4 text-white flex items-center justify-between`}>
                  <span className="text-3xl font-black font-display opacity-80">0{sdg.number}</span>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider bg-white/10 px-2 py-0.5 rounded">ODS Objetivo</span>
                </div>
                
                {/* Info Text */}
                <div className="p-5 space-y-3">
                  <h4 className="font-bold font-display text-slate-900 text-base">
                    {sdg.title}
                  </h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {sdg.description}
                  </p>
                </div>
              </div>

              {/* Custom Huella impacts description footer */}
              <div className="p-5 pt-0 mt-auto">
                <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl">
                  <div className="text-[10px] text-brand-800 font-bold font-mono uppercase tracking-wide flex items-center gap-1 mb-1">
                    <Leaf className="w-3 h-3 text-brand-600" />
                    Aporte de Huella Verde
                  </div>
                  <p className="text-slate-600 text-[11px] leading-relaxed">
                    {sdg.huellaImpact}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* CENMA Institutional Collaboration Section in place of Contact */}
      <section className="bg-slate-950 text-white py-16 lg:py-24 border-t-2 border-slate-900" id="contact-section">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-slate-900/40 rounded-3xl p-8 lg:p-12 border border-slate-800 relative overflow-hidden shadow-xl">
            
            {/* Ambient decorations */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              
              {/* Left Column: Logos & Mission */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex flex-wrap items-center gap-3 bg-slate-950/85 p-3 rounded-2xl border border-slate-800 shadow-inner w-fit">
                  <CenmaLogo className="w-12 h-12" />
                  <div className="h-8 w-px bg-slate-850" />
                  <AgecLogo className="w-12 h-12" />
                  <div className="h-8 w-px bg-slate-850" />
                  <HuellaVerdeLogo className="w-12 h-12" />
                </div>

                <div className="space-y-3">
                  <span className="text-xs text-brand-400 font-mono tracking-widest uppercase font-semibold">Proyecto Institucional Integrado</span>
                  <h2 className="text-3xl lg:text-4xl font-display font-bold leading-tight text-white">
                    CENMA N.º 73 <br />
                    "Huella Verde Digital"
                  </h2>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    Cinco cursos del Área No Formal trabajando de manera colaborativa, aportando desde sus propias competencias técnicas y construyendo un producto final común para la Feria de Ciencias 2026.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setActiveView("cenma");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="group px-6 py-3.5 bg-brand-500 hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/10 text-white font-bold text-xs rounded-xl flex items-center gap-2 transition-all cursor-pointer border border-transparent"
                  >
                    <span>Explorar Cursos y Aportes del CENMA</span>
                    <ArrowRight className="w-4.5 h-4.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>

              {/* Right Column: Mini Curriculum Card List */}
              <div className="lg:col-span-6 bg-slate-950 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-2xl relative">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 mb-4 pb-2 border-b border-slate-900 flex items-center justify-between">
                  <span>CURSOS PARTICIPANTES</span>
                  <span className="text-[10px] text-brand-400 font-semibold uppercase">Área No Formal</span>
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-3 text-xs leading-relaxed text-slate-300">
                    <span className="p-1 px-2 bg-emerald-950 text-emerald-400 font-mono font-bold rounded mt-0.5">01</span>
                    <div>
                      <strong className="text-white text-xs block font-display">Curso de Excel</strong>
                      <span className="text-slate-400 text-[11px] block">Recolección de datos y cálculo analítico de emisiones de CO₂.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-xs leading-relaxed text-slate-300">
                    <span className="p-1 px-2 bg-blue-950 text-blue-400 font-mono font-bold rounded mt-0.5">02</span>
                    <div>
                      <strong className="text-white text-xs block font-display">Introducción a la Inteligencia Artificial</strong>
                      <span className="text-slate-400 text-[11px] block">Elaboración de prompts y comparativas para diagnósticos inteligentes.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-xs leading-relaxed text-slate-300">
                    <span className="p-1 px-2 bg-amber-950 text-amber-400 font-mono font-bold rounded mt-0.5">03</span>
                    <div>
                      <strong className="text-white text-xs block font-display">Curso de Ofimática I</strong>
                      <span className="text-slate-400 text-[11px] block">Documentación general, informes profesionales en Word y PowerPoint.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-xs leading-relaxed text-slate-300">
                    <span className="p-1 px-2 bg-purple-950 text-purple-400 font-mono font-bold rounded mt-0.5">04</span>
                    <div>
                      <strong className="text-white text-xs block font-display">Curso de Diseño Gráfico</strong>
                      <span className="text-slate-400 text-[11px] block">Identidad visual, infografías y material de difusión vecinal.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-xs leading-relaxed text-slate-300">
                    <span className="p-1 px-2 bg-emerald-950 text-brand-400 font-mono font-bold rounded mt-0.5">05</span>
                    <div>
                      <strong className="text-white text-xs block font-display">Curso de Diseño de Páginas Web</strong>
                      <span className="text-slate-400 text-[11px] block">Llevada digital al ecosistema web responsivo con simuladores.</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-900">
                  <div className="flex items-center gap-3">
                    <HuellaVerdeAvatar className="w-12 h-12 shrink-0" animateWaving={false} />
                    <p className="text-[10px] text-slate-500 italic">
                      "Un proyecto, cinco cursos, un mismo objetivo de concientización y sustentabilidad digital."
                    </p>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  )}

  {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-850">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-12 border-b border-slate-900 pb-12">
          
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3 text-white font-display text-xl font-bold">
              <HuellaVerdeLogo className="w-14 h-14" />
              <span className="tracking-tight text-white font-extrabold flex flex-col justify-center leading-tight">
                <span>Huella <span className="text-brand-400 font-medium">Verde</span></span>
                <span className="text-[10px] text-slate-500 font-medium tracking-widest uppercase">Río Cuarto</span>
              </span>
            </div>
            
            <p className="text-xs leading-relaxed text-slate-500 max-w-sm">
              Huella Verde lidera la transición ambiental de comunidades y hogares residenciales mediante software de simulación analítico e ingeniería en energías renovables.
            </p>

            <div className="text-[11px] text-slate-600 font-mono">
              Licencia Apache-2.0 • Prototipo de AI Studio
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-slate-205 font-bold font-display text-sm tracking-wide text-slate-300">Navegación</h4>
            <div className="space-y-2 text-xs">
              <button onClick={() => scrollTo("about-section")} className="block text-slate-500 hover:text-brand-300 text-left">Sobre el Proyecto</button>
              <button onClick={() => scrollTo("calculator-section")} className="block text-slate-500 hover:text-brand-300 text-left">Calcula tu Huella</button>
              <button onClick={() => scrollTo("simulator-section")} className="block text-slate-500 hover:text-brand-300 text-left">Simulador de Ahorro</button>
              <button onClick={() => scrollTo("city-builder-section")} className="block text-slate-500 hover:text-brand-300 text-left">Modo Ciudad</button>
            </div>
          </div>

          <div className="md:col-span-4 space-y-4 text-xs">
            <h4 className="text-slate-205 font-bold font-display text-sm tracking-wide text-slate-300">Declaración Institucional</h4>
            <blockquote className="text-slate-500 italic leading-relaxed border-l-2 border-slate-800 pl-3">
              "Pequeñas acciones generan grandes cambios. El futuro sostenible comienza hoy."
            </blockquote>
            <p className="text-[11px] text-slate-600 flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-brand-500/70" />
              Comprometidos activamente con el Acuerdo de París de descarbonización.
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-650">
          <div>
            © {new Date().getFullYear()} Huella Verde. Todos los derechos reservados.
          </div>
          <div className="flex gap-4">
            <a href="#terms" className="hover:text-slate-400">Términos de Servicio</a>
            <a href="#privacy" className="hover:text-slate-400">Política de Privacidad</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
