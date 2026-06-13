import React, { useState } from "react";
import { CITY_MEASURES } from "../data";
import { CityMeasure } from "../types";
import { 
  Sun, 
  TreePine, 
  Lightbulb, 
  Recycle, 
  Bike, 
  Check, 
  Info,
  TrendingDown,
  Sparkles,
  Leaf
} from "lucide-react";

export default function CityBuilder() {
  // State for toggled measures (ID list)
  const [activeMeasures, setActiveMeasures] = useState<string[]>([
    "paneles_solares", // default first measure unlocked to guide the user
    "parques_arboles"
  ]);

  const toggleMeasure = (id: string) => {
    setActiveMeasures((prev) =>
      prev.includes(id) ? prev.filter((mId) => mId !== id) : [...prev, id]
    );
  };

  const getIcon = (name: string, active: boolean) => {
    const cls = `w-6 h-6 transition-transform ${active ? "scale-110" : ""}`;
    switch (name) {
      case "Sun":
        return <Sun className={cls} />;
      case "TreePine":
        return <TreePine className={cls} />;
      case "Lightbulb":
        return <Lightbulb className={cls} />;
      case "Recycle":
        return <Recycle className={cls} />;
      case "Bike":
        return <Bike className={cls} />;
      default:
        return <Leaf className={cls} />;
    }
  };

  // Calculate current impact
  const totalCo2Avoided = activeMeasures.reduce((sum, currentId) => {
    const measure = CITY_MEASURES.find((m) => m.id === currentId);
    return sum + (measure ? measure.co2Impact : 0);
  }, 0);

  // Percentage of green transformation (0 to 100)
  const transformationPercent = Math.round((activeMeasures.length / CITY_MEASURES.length) * 100);

  return (
    <div className="bg-white rounded-3xl p-6 lg:p-8 border border-emerald-100 shadow-xl shadow-emerald-950/5" id="city-builder-section">
      <div className="flex flex-col lg:flex-row gap-8 items-stretch">
        
        {/* Info & Toggles Side */}
        <div className="w-full lg:w-5/12 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-brand-700 rounded-full text-xs font-semibold mb-3 border border-emerald-100">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Simulación Interactiva</span>
            </div>
            <h3 className="text-2xl lg:text-3xl font-display font-medium text-slate-900 mb-3">
              Modo Ciudad Sostenible
            </h3>
            <p className="text-slate-600 text-sm lg:text-base leading-relaxed mb-6">
              ¡Dale forma al futuro! Activa políticas sustentables en la columna de abajo para ver la transformación visual en tiempo real de nuestra eco-comunidad piloto.
            </p>

            {/* List of measures */}
            <div className="space-y-4">
              {CITY_MEASURES.map((measure) => {
                const isActive = activeMeasures.includes(measure.id);
                return (
                  <button
                    key={measure.id}
                    onClick={() => toggleMeasure(measure.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-start gap-4 cursor-pointer outline-none ${
                      isActive
                        ? "bg-brand-50/70 border-brand-200 shadow-sm shadow-brand-100"
                        : "bg-slate-50/50 hover:bg-slate-50 border-slate-100"
                    }`}
                  >
                    <div
                      className={`p-3 rounded-xl transition-all ${
                        isActive
                          ? "bg-brand-500 text-white shadow-md shadow-brand-200"
                          : "bg-slate-200 text-slate-500"
                      }`}
                    >
                      {getIcon(measure.iconName, isActive)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-semibold text-slate-800 text-sm lg:text-base">
                          {measure.name}
                        </span>
                        {isActive && (
                          <span className="text-xs bg-brand-200 text-brand-900 font-medium px-2 py-0.5 rounded-full flex items-center gap-1">
                            <Check className="w-3 h-3 stroke-[3px]" /> Activo
                          </span>
                        )}
                      </div>
                      <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                        {measure.description}
                      </p>
                      {isActive && (
                        <p className="text-brand-700 text-[11px] font-medium mt-1.5 flex items-center gap-1">
                          <Leaf className="w-3 h-3" /> Impacto: -{measure.co2Impact} kg CO₂/año
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-8 pt-6 border-t border-slate-100 bg-emerald-50/10 p-4 rounded-2xl border border-emerald-55/40">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-500">Transformación Ecológica</span>
              <span className="text-sm font-bold text-slate-900 font-mono bg-white px-2 py-0.5 rounded-md shadow-sm border border-slate-100">
                {transformationPercent}%
              </span>
            </div>
            <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden mb-4">
              <div
                className="h-full bg-gradient-to-r from-brand-400 to-emerald-600 transition-all duration-700 ease-out"
                style={{ width: `${transformationPercent}%` }}
              />
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-100 text-brand-800 rounded-lg">
                <TrendingDown className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-500 font-medium">CO₂ Evitado Anualmente</div>
                <div className="text-lg font-bold text-brand-900 font-display">
                  {totalCo2Avoided.toLocaleString()} kg / año
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Visual City Canvas Side */}
        <div className="w-full lg:w-7/12 bg-slate-950 rounded-2xl p-6 flex flex-col justify-between overflow-hidden relative border-2 border-slate-800 min-h-[400px]">
          {/* Subtle star or sky ambiance particles */}
          <div className="absolute top-0 left-0 right-0 h-40 bg-radial-gradient from-emerald-500/10 via-transparent to-transparent opacity-60 pointer-events-none" />

          {/* Sky panel header */}
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <h4 className="text-white text-sm font-semibold tracking-wide font-display flex items-center gap-1.5 uppercase">
                <span className={`w-2.5 h-2.5 rounded-full inline-block ${transformationPercent === 100 ? "bg-emerald-400 shadow-lg shadow-emerald-400/50" : "bg-yellow-400 animate-pulse"}`} />
                Comunidades Huella Verde v1.0
              </h4>
              <p className="text-slate-400 text-xs mt-0.5">Simulador de vecindario urbano</p>
            </div>
            <div className="text-right">
              <span className="text-slate-500 font-mono text-[10px]">
                COORD: 34.6037° S | UTC-3
              </span>
            </div>
          </div>

          {/* The Main Interactive SVG City Space */}
          <div className="flex-1 flex items-center justify-center py-6 relative">
            <svg
              viewBox="0 0 600 380"
              className="w-full h-auto max-h-[340px] drop-shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Solar Panel pattern */}
                <pattern id="solarGrid" width="6" height="4" patternUnits="userSpaceOnUse">
                  <path d="M 0 0 L 6 0 M 0 2 L 6 2 M 3 0 L 3 4" stroke="#4db8ff" strokeWidth="0.5" opacity="0.7" />
                </pattern>
                
                {/* Glow filter */}
                <filter id="yellowGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Background Hills / Sky horizon */}
              <path
                d="M-50 280 Q 150 220 300 270 T 650 280 L 650 400 L -50 400 Z"
                fill={activeMeasures.includes("parques_arboles") ? "#0f2c1b" : "#1a231f"}
                className="transition-colors duration-1000"
              />
              <path
                d="M-50 295 Q 100 260 250 290 T 650 295 L 650 400 L -50 400 Z"
                fill={activeMeasures.includes("parques_arboles") ? "#173f27" : "#242e2a"}
                className="transition-colors duration-1000"
              />

              {/* Main Flat Ground Terrain */}
              <rect
                x="-10"
                y="310"
                width="620"
                height="80"
                fill={activeMeasures.includes("parques_arboles") ? "#1a4d2e" : "#2d3732"}
                className="transition-colors duration-1000"
              />

              {/* Cycle Way / Green Lane (Toggled by eco_movilidad) */}
              <g className={`transition-all duration-700 ${activeMeasures.includes("eco_movilidad") ? "opacity-100" : "opacity-0"}`}>
                {/* Green Cycle Lane */}
                <rect x="-10" y="345" width="620" height="20" fill="#047857" />
                {/* Cycle lane white dashed markings */}
                <line x1="10" y1="355" x2="590" y2="355" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="10, 10" opacity="0.6" />
                {/* Minimalist bikes or green cycle symbol indicators */}
                <circle cx="80" cy="355" r="3" fill="#ffffff" opacity="0.8" />
                <path d="M 75 355 L 85 355" stroke="#ffffff" strokeWidth="1" opacity="0.8" />
                <circle cx="340" cy="355" r="3" fill="#ffffff" opacity="0.8" />
                <path d="M 335 355 L 345 355" stroke="#ffffff" strokeWidth="1" opacity="0.8" />
              </g>

              {/* Asphalt Road for normal / electric cars */}
              <rect x="-10" y="325" width="620" height="20" fill="#1e293b" />
              <line x1="10" y1="335" x2="590" y2="335" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="8, 12" opacity="0.3" />

              {/* --- VEGETATION BLOCK (parques_arboles) --- */}
              <g className="transition-all duration-1000">
                {/* Base level small trees regardless, but much greener and richer when active */}
                
                {/* Large Background Tree Left */}
                <g transform="translate(45, 205)" className={`transition-all duration-1000 ${activeMeasures.includes("parques_arboles") ? "opacity-100 scale-110" : "opacity-30 scale-75 filter grayscale"}`}>
                  <rect x="18" y="60" width="6" height="50" fill="#451a03" />
                  <ellipse cx="21" cy="50" rx="22" ry="30" fill="#059669" />
                  <ellipse cx="12" cy="40" rx="15" ry="18" fill="#10b981" />
                  <ellipse cx="30" cy="40" rx="15" ry="18" fill="#34d399" />
                </g>

                {/* Dense Middle Forest Plot Right */}
                <g transform="translate(485, 210)" className={`transition-all duration-1000 ${activeMeasures.includes("parques_arboles") ? "opacity-100 scale-100" : "opacity-20 scale-70"}`}>
                  {/* Tree 1 */}
                  <rect x="10" y="55" width="5" height="50" fill="#451a03" />
                  <path d="M12.5 15 L 28 60 L -3 60 Z" fill="#064e3b" />
                  <path d="M12.5 5 L 24 45 L 1 45 Z" fill="#047857" />
                  
                  {/* Tree 2 */}
                  <rect x="35" y="60" width="5" height="50" fill="#451a03" />
                  <path d="M37.5 25 L 52 65 L 23 65 Z" fill="#065f46" />
                  <path d="M37.5 15 L 48 48 L 27 48 Z" fill="#059669" />

                  {/* Tree 3 */}
                  <rect x="60" y="50" width="4" height="60" fill="#451a03" />
                  <path d="M62 10 L 75 55 L 49 55 Z" fill="#064e3b" />
                  <path d="M62 0 L 71 40 L 53 40 Z" fill="#10b981" />
                </g>

                {/* Corner bush pots in front of homes */}
                <ellipse cx="160" cy="315" rx="12" ry="6" fill={activeMeasures.includes("parques_arboles") ? "#10b981" : "#475569"} className="transition-colors duration-1000" />
                <ellipse cx="310" cy="315" rx="14" ry="7" fill={activeMeasures.includes("parques_arboles") ? "#10b981" : "#475569"} className="transition-colors duration-1000" />
                <ellipse cx="440" cy="315" rx="12" ry="6" fill={activeMeasures.includes("parques_arboles") ? "#10b981" : "#475569"} className="transition-colors duration-1000" />
              </g>

              {/* --- RESIDENTIAL HOMES & BUILDINGS (Main Hub) --- */}
              {/* House 1: Left Cottage */}
              <g transform="translate(100, 210)" className="transition-transform duration-750">
                {/* Shadows of house */}
                <rect x="0" y="40" width="70" height="65" fill="#f8fafc" className={`transition-colors duration-1000 ${activeMeasures.includes("parques_arboles") ? "fill-emerald-50/90" : "fill-slate-300"}`} stroke="#94a3b8" />
                {/* Traditional Pitch Roof */}
                <polygon points="-5,40 35,5 75,40" fill="#b91c1c" className={`transition-colors duration-1000 ${activeMeasures.includes("paneles_solares") ? "fill-slate-800" : "fill-rose-800"}`} />
                
                {/* Solar panels atop the roof (paneles_solares) */}
                <g className={`transition-all duration-700 ${activeMeasures.includes("paneles_solares") ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-2 scale-90 pointer-events-none"}`}>
                  <polygon points="5,35 35,10 65,35" fill="url(#solarGrid)" stroke="#c2e7ff" strokeWidth="1" />
                  <line x1="5" y1="35" x2="65" y2="35" stroke="#38bdf8" strokeWidth="1.5" />
                  <circle cx="35" cy="8" r="4" fill="#facc15" className="animate-pulse" />
                </g>

                {/* Warm Windows - Light up based on general sustainability status */}
                {/* Off by default, glows nice yellowish golden as we implement measures */}
                <rect
                  x="12"
                  y="55"
                  width="18"
                  height="18"
                  rx="2"
                  fill={activeMeasures.length >= 2 ? "#eab308" : "#475569"}
                  filter={activeMeasures.length >= 2 ? "url(#yellowGlow)" : undefined}
                  className="transition-all duration-1000"
                />
                <rect
                  x="42"
                  y="55"
                  width="18"
                  height="18"
                  rx="2"
                  fill={activeMeasures.length >= 4 ? "#eab308" : "#475569"}
                  filter={activeMeasures.length >= 4 ? "url(#yellowGlow)" : undefined}
                  className="transition-all duration-1000"
                />
                {/* Door */}
                <rect x="25" y="80" width="20" height="25" fill="#78350f" />
                <circle cx="41" cy="92" r="1.5" fill="#facc15" />
              </g>

              {/* House 2: Center Modern Flat Duplex */}
              <g transform="translate(210, 180)">
                {/* Structure */}
                <rect x="0" y="40" width="105" height="85" fill="#f1f5f9" className={`transition-colors duration-1000 ${activeMeasures.includes("paneles_solares") ? "fill-emerald-50/100 border-emerald-200" : "fill-slate-300"}`} stroke="#64748b" />
                {/* Wooden accent block */}
                <rect x="10" y="40" width="35" height="85" fill="#854d0e" opacity="0.8" />
                {/* Modern Flat Roof */}
                <rect x="-3" y="35" width="111" height="6" fill="#1e293b" />

                {/* Flat solar array (paneles_solares) */}
                <g className={`transition-all duration-700 ${activeMeasures.includes("paneles_solares") ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                  <rect x="5" y="24" width="95" height="11" fill="url(#solarGrid)" stroke="#c2e7ff" />
                  <path d="M12 24 L12 35 M25 24 L25 35 M40 24 L40 35 M60 24 L60 35 M80 24 L80 35" stroke="#38bdf8" strokeWidth="0.5" />
                </g>

                {/* Dual windows */}
                <rect
                  x="55"
                  y="52"
                  width="38"
                  height="22"
                  rx="2"
                  fill={activeMeasures.includes("iluminacion_led") ? "#fef08a" : "#334155"}
                  className="transition-all duration-1000"
                />
                {/* Dynamic light reflection in windows */}
                <line x1="58" y1="55" x2="90" y2="70" stroke="#ffffff" strokeWidth="1" opacity="0.4" />
                
                <rect
                  x="55"
                  y="85"
                  width="18"
                  height="22"
                  fill={activeMeasures.length >= 1 ? "#fde047" : "#334155"}
                  className="transition-all duration-1000"
                />

                {/* Door */}
                <rect x="18" y="80" width="20" height="45" fill="#1e293b" />
                {/* Little plants hanging on flat roof */}
                <g className={`transition-all duration-1000 ${activeMeasures.includes("parques_arboles") ? "opacity-100" : "opacity-0"}`}>
                  <path d="M 5 35 Q 3 45 1 50 Q 8 45 5 35" fill="#10b981" />
                  <path d="M 20 35 Q 23 48 26 52 Q 17 44 20 35" fill="#34d399" />
                  <path d="M 80 35 Q 85 45 82 55 Q 75 42 80 35" fill="#047857" />
                </g>
              </g>

              {/* House 3: Compact Cottage Right */}
              <g transform="translate(350, 220)">
                <rect x="0" y="30" width="60" height="55" fill="#f8fafc" className={`transition-colors duration-1000 ${activeMeasures.length >= 3 ? "fill-teal-50" : "fill-slate-400"}`} stroke="#94a3b8" />
                <polygon points="-5,30 30,5 65,30" fill="#7c2d12" />

                {/* Micro solar panel */}
                <g className={`transition-all duration-700 ${activeMeasures.includes("paneles_solares") ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"}`}>
                  <polygon points="5,25 30,8 55,25" fill="url(#solarGrid)" stroke="#c2e7ff" />
                </g>

                <rect
                  x="12"
                  y="45"
                  width="14"
                  height="14"
                  rx="1"
                  fill={activeMeasures.length >= 3 ? "#facc15" : "#475569"}
                  className="transition-all duration-1000"
                />
                
                {/* Door */}
                <rect x="34" y="50" width="16" height="35" fill="#451a03" />
              </g>

              {/* --- ECO STREET LIGHT / LANTERN (iluminacion_led) --- */}
              <g transform="translate(180, 230)">
                {/* Lightpost pole */}
                <rect x="4" y="0" width="2" height="95" fill="#475569" />
                {/* Swan neck curved head */}
                <path d="M4 0 C 4 -12 18 -12 20 -4" fill="none" stroke="#475569" strokeWidth="2.5" />
                
                {/* Bulb head & Ambient Glow */}
                <ellipse cx="20" cy="-3" rx="4" ry="2" fill="#94a3b8" />
                
                {/* Dynamic LED Light Beam (iluminacion_led toggled) */}
                <g className={`transition-all duration-700 ${activeMeasures.includes("iluminacion_led") ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}>
                  {/* Glowing cone */}
                  <polygon points="20,-2 -15,95 55,95" fill="url(#ledConeGradient)" opacity="0.3" style={{ mixBlendMode: "screen" }} />
                  {/* Glowing core spot */}
                  <circle cx="20" cy="-3" r="5" fill="#eab308" filter="url(#yellowGlow)" />
                </g>

                {/* Gradients defs inline fallback for LED cone */}
                <defs>
                  <linearGradient id="ledConeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
                    <stop offset="60%" stopColor="#fef08a" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#fef08a" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
              </g>

              {/* Similar Eco Lightpost Right */}
              <g transform="translate(425, 230)">
                <rect x="4" y="0" width="2" height="95" fill="#475569" />
                <path d="M4 0 C 4 -12 18 -12 20 -4" fill="none" stroke="#475569" strokeWidth="2.5" />
                <ellipse cx="20" cy="-3" rx="4" ry="2" fill="#94a3b8" />
                <g className={`transition-all duration-700 ${activeMeasures.includes("iluminacion_led") ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}>
                  <polygon points="20,-2 -15,95 55,95" fill="url(#ledConeGradient)" opacity="0.3" />
                  <circle cx="20" cy="-3" r="5" fill="#eab308" filter="url(#yellowGlow)" />
                </g>
              </g>

              {/* --- SUSTAINABLE RECYCLING CENTER (centro_reciclaje) --- */}
              <g transform="translate(40, 275)" className={`transition-all duration-1000 ${activeMeasures.includes("centro_reciclaje") ? "opacity-100 translate-x-0" : "opacity-10 -translate-x-4 pointer-events-none"}`}>
                {/* Center platform */}
                <rect x="-15" y="32" width="55" height="6" fill="#475569" rx="2" />
                <rect x="-10" y="10" width="45" height="22" fill="#334155" opacity="0.9" rx="3" />
                <text x="12" y="21" fill="#ffffff" fontSize="6" fontWeight="bold" textAnchor="middle" letterSpacing="0.5">ECO-RECYCLE</text>

                {/* Left canister (Yellow: Plastic) */}
                <rect x="-5" y="20" width="8" height="12" fill="#eab308" rx="1.5" />
                <circle cx="-1" cy="24" r="1.5" fill="#ffffff" opacity="0.5" />
                
                {/* Center canister (Blue: Paper/Glass) */}
                <rect x="8" y="20" width="8" height="12" fill="#2563eb" rx="1.5" />
                <circle cx="12" cy="24" r="1.5" fill="#ffffff" opacity="0.5" />

                {/* Right canister (Green: Organic/Compost) */}
                <rect x="21" y="20" width="8" height="12" fill="#16a34a" rx="1.5" />
                <path d="M 23 23 L 27 23 L 25 26 Z" fill="#ffffff" opacity="0.7" />
              </g>

              {/* --- ECO ELECTRIC VEHICLES (eco_movilidad) --- */}
              {/* Electric eco-bus flowing through the street */}
              <g className={`transition-all duration-[2000ms] ease-in-out`}>
                <g transform={activeMeasures.includes("eco_movilidad") ? "translate(150, 315)" : "translate(10, 312)"} className="transition-transform duration-[1200ms] ease-out">
                  {/* Clean Electric Mini Shuttles */}
                  {activeMeasures.includes("eco_movilidad") ? (
                    <g>
                      {/* Compact sleek green electric bus */}
                      <rect x="0" y="0" width="55" height="20" rx="4" fill="#047857" stroke="#10b981" strokeWidth="1" />
                      {/* Panoramic windows */}
                      <rect x="6" y="3" width="12" height="7" rx="1" fill="#e2e8f0" />
                      <rect x="22" y="3" width="12" height="7" rx="1" fill="#e2e8f0" />
                      <rect x="38" y="3" width="10" height="7" rx="1" fill="#e2e8f0" />
                      {/* Wheels */}
                      <circle cx="12" cy="20" r="4" fill="#0f172a" />
                      <circle cx="12" cy="20" r="1.5" fill="#ffffff" />
                      <circle cx="43" cy="20" r="4" fill="#0f172a" />
                      <circle cx="43" cy="20" r="1.5" fill="#ffffff" />
                      {/* Lightning eco decal decoration */}
                      <path d="M 28 6 L 31 11 L 27 11 L 30 15" stroke="#facc15" strokeWidth="1" fill="none" />
                      <text x="3" y="15" fill="#a7f3d0" fontSize="5" fontWeight="bold">ECO</text>
                    </g>
                  ) : (
                    <g>
                      {/* Dull fuel burning combustion vehicle with puff of smoke */}
                      <rect x="0" y="3" width="38" height="15" rx="3" fill="#475569" />
                      <rect x="6" y="6" width="10" height="5" fill="#94a3b8" />
                      <rect x="20" y="6" width="10" height="5" fill="#94a3b8" />
                      <circle cx="10" cy="18" r="3.5" fill="#0f172a" />
                      <circle cx="28" cy="18" r="3.5" fill="#0f172a" />
                      {/* Carbon emission smoke particles (pulsing) */}
                      <circle cx="-6" cy="13" r="3" fill="#64748b" opacity="0.6" className="animate-pulse" />
                      <circle cx="-12" cy="11" r="2.5" fill="#64748b" opacity="0.3" className="animate-pulse" />
                    </g>
                  )}
                </g>
              </g>

              {/* Little cyclist riding in cycleway when available */}
              <g className={`transition-all duration-1000 ${activeMeasures.includes("eco_movilidad") ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                <g transform="translate(380, 346)">
                  {/* Bicycle frame */}
                  <circle cx="5" cy="8" r="3" fill="none" stroke="#fff" strokeWidth="1" />
                  <circle cx="15" cy="8" r="3" fill="none" stroke="#fff" strokeWidth="1" />
                  <line x1="5" y1="8" x2="10" y2="3" stroke="#fff" strokeWidth="1" />
                  <line x1="15" y1="8" x2="11" y2="3" stroke="#fff" strokeWidth="1" />
                  <line x1="10" y1="3" x2="15" y2="3" stroke="#fff" strokeWidth="1" />
                  {/* Cyclist helmet (little orange circle) */}
                  <circle cx="11" cy="0" r="1.8" fill="#f97316" />
                </g>
              </g>

              {/* Sun rising / Shining in Sky */}
              <g transform="translate(530, 45)">
                {/* Radiant sun glowing based on solar panel activation */}
                <circle
                  cx="0"
                  cy="0"
                  r={activeMeasures.includes("paneles_solares") ? "24" : "16"}
                  fill="#facc15"
                  opacity={activeMeasures.includes("paneles_solares") ? "0.3" : "0.15"}
                  className="transition-all duration-1000 animate-float"
                />
                <circle cx="0" cy="0" r="12" fill="#eab308" />
                {/* Sunrays */}
                <g className={activeMeasures.includes("paneles_solares") ? "animate-spin" : ""} style={{ transformOrigin: "0px 0px", animationDuration: "35s" }}>
                  <line x1="0" y1="-18" x2="0" y2="-24" stroke="#facc15" strokeWidth="2.5" />
                  <line x1="0" y1="18" x2="0" y2="24" stroke="#facc15" strokeWidth="2.5" />
                  <line x1="-18" y1="0" x2="-24" y2="0" stroke="#facc15" strokeWidth="2.5" />
                  <line x1="18" y1="0" x2="24" y2="0" stroke="#facc15" strokeWidth="2.5" />
                </g>
              </g>

            </svg>
          </div>

          {/* Quick HUD visual summary info */}
          <div className="relative z-10 bg-slate-900/90 backdrop-blur-md p-3.5 rounded-xl border border-slate-800 flex items-center justify-between gap-4 mt-auto">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-brand-400 animate-ping" />
              <span className="text-slate-300 text-xs font-semibold">Estado de la Red:</span>
            </div>
            <div className="flex-1 grid grid-cols-2 lg:grid-cols-3 gap-2 text-center">
              <div className="bg-slate-950/70 py-1.5 px-2.5 rounded-lg border border-slate-800/80">
                <div className="text-[10px] text-slate-500 font-medium">Autogeneración</div>
                <div className="text-xs font-bold text-slate-200">
                  {activeMeasures.includes("paneles_solares") ? "85% Solar" : "15% Fósil"}
                </div>
              </div>
              <div className="bg-slate-950/70 py-1.5 px-2.5 rounded-lg border border-slate-800/80">
                <div className="text-[10px] text-slate-500 font-medium">Pulmón Verde</div>
                <div className="text-xs font-bold text-slate-200">
                  {activeMeasures.includes("parques_arboles") ? "Filtro Máximo" : "Deficiente"}
                </div>
              </div>
              <div className="bg-slate-950/70 py-1.5 px-2.5 rounded-lg border border-slate-800/80 col-span-2 lg:col-span-1">
                <div className="text-[10px] text-slate-500 font-medium">Transporte</div>
                <div className="text-xs font-bold text-slate-200">
                  {activeMeasures.includes("eco_movilidad") ? "Cero Emisiones" : "Combustión Fósil"}
                </div>
              </div>
            </div>
          </div>
          
        </div>

      </div>
    </div>
  );
}
