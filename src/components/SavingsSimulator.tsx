import React, { useState } from "react";
import { 
  Zap, 
  Droplet, 
  Flame, 
  DollarSign, 
  TrendingDown, 
  ShieldAlert,
  Sliders,
  Sparkles,
  Info
} from "lucide-react";
import HuellaVerdeAvatar from "./HuellaVerdeAvatar";

export default function SavingsSimulator() {
  // Household consumption state
  const [electricity, setElectricity] = useState<number>(310); // kWh/month
  const [water, setWater] = useState<number>(220); // Liters/day per person
  const [gas, setGas] = useState<number>(35); // m3/month

  // Green tech active installations state (affects saving coefficients)
  const [hasSolar, setHasSolar] = useState<boolean>(true);
  const [hasEcoValves, setHasEcoValves] = useState<boolean>(false);
  const [hasThermalInsulation, setHasThermalInsulation] = useState<boolean>(false);

  // Constants / Unit costs
  const COST_KWH = 0.18; // $ per kWh
  const COST_LITER_WATER = 0.003; // $ per liter of water
  const COST_M3_GAS = 1.15; // $ per m3 of gas

  // Baselines for CO2 footprints
  const CO2_KG_PER_KWH = 0.44; // Coal-heavy grid base
  const CO2_KG_PER_LITER_WATER = 0.00049; // treatment footprint
  const CO2_KG_PER_M3_GAS = 2.05; // combustion footprint

  // Safe factor calculations based on toggles
  const electricitySavingsCoef = hasSolar ? 0.85 : 0.20; // 85% with solar panels, 20% by LED
  const waterSavingsCoef = hasEcoValves ? 0.48 : 0.15; // 48% with eco fittings, 15% manual
  const gasSavingsCoef = hasThermalInsulation ? 0.55 : 0.15; // 55% thermal insulation, 15% manual

  // Real-time calculations
  // Electricity
  const elecSavedYearKwh = (electricity * 12) * electricitySavingsCoef;
  const elecSavingsYearMoney = elecSavedYearKwh * COST_KWH;
  const elecCo2AvoidedKg = elecSavedYearKwh * CO2_KG_PER_KWH;

  // Water
  const waterSavedYearLiters = (water * 365) * waterSavingsCoef;
  const waterSavingsYearMoney = waterSavedYearLiters * COST_LITER_WATER;
  const waterCo2AvoidedKg = waterSavedYearLiters * CO2_KG_PER_LITER_WATER;

  // Gas
  const gasSavedYearM3 = (gas * 12) * gasSavingsCoef;
  const gasSavingsYearMoney = gasSavedYearM3 * COST_M3_GAS;
  const gasCo2AvoidedKg = gasSavedYearM3 * CO2_KG_PER_M3_GAS;

  // Overcomes totals
  const totalMoneySavedYear = elecSavingsYearMoney + waterSavingsYearMoney + gasSavingsYearMoney;
  const totalWaterSavedYear = waterSavedYearLiters;
  const totalCo2AvoidedYear = elecCo2AvoidedKg + waterCo2AvoidedKg + gasCo2AvoidedKg;

  return (
    <div className="bg-slate-50 border border-emerald-100 rounded-3xl p-6 lg:p-8 shadow-sm" id="simulator-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Sliders Input Control Frame (Left) */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100/50 text-emerald-800 rounded-full text-xs font-semibold mb-3 border border-emerald-200">
              <Sliders className="w-3.5 h-3.5" />
              <span>Simulador Financiero y Ecológico</span>
            </div>
            <h3 className="text-2xl lg:text-3xl font-display font-medium text-slate-900 mb-3">
              Simulador de Ahorro Hogar
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Ajusta los controles deslizantes segun el consumo habitual registrado en tus facturas domésticas. Añade optimizaciones tecnológicas para ver crecer tu rentabilidad.
            </p>

            <div className="space-y-6">
              {/* Slider 1: Electricity */}
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                    <span className="p-1 px-2.5 bg-yellow-50 text-yellow-600 rounded-lg text-xs font-bold">Luz</span>
                    Consumo Eléctrico Mensual
                  </span>
                  <span className="text-sm font-mono font-bold text-slate-900 bg-slate-50 px-2.5 py-0.5 rounded-lg border border-slate-100">
                    {electricity} <span className="text-xs text-slate-400 font-medium">kWh</span>
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="1000"
                  step="10"
                  value={electricity}
                  onChange={(e) => setElectricity(Number(e.target.value))}
                  className="w-full accent-emerald-500 h-2 bg-slate-100 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-medium mt-1">
                  <span>50 kWh (Eco)</span>
                  <span>500 kWh (Promedio)</span>
                  <span>1000 kWh (Alto)</span>
                </div>
              </div>

              {/* Slider 2: Water */}
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                    <span className="p-1 px-2.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold font-mono">H₂O</span>
                    Uso de Agua por Persona
                  </span>
                  <span className="text-sm font-mono font-bold text-slate-900 bg-slate-50 px-2.5 py-0.5 rounded-lg border border-slate-100">
                    {water} <span className="text-xs text-slate-400 font-medium">L/día</span>
                  </span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="500"
                  step="10"
                  value={water}
                  onChange={(e) => setWater(Number(e.target.value))}
                  className="w-full accent-emerald-500 h-2 bg-slate-100 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-medium mt-1">
                  <span>40 L (Crítico)</span>
                  <span>220 L (Latinoamérica)</span>
                  <span>500 L (Elevado)</span>
                </div>
              </div>

              {/* Slider 3: Gas */}
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                    <span className="p-1 px-2.5 bg-orange-50 text-orange-600 rounded-lg text-xs font-bold">Gas</span>
                    Consumo Gas Natural
                  </span>
                  <span className="text-sm font-mono font-bold text-slate-900 bg-slate-50 px-2.5 py-0.5 rounded-lg border border-slate-100">
                    {gas} <span className="text-xs text-slate-400 font-medium">m³/mes</span>
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="150"
                  step="5"
                  value={gas}
                  onChange={(e) => setGas(Number(e.target.value))}
                  className="w-full accent-emerald-500 h-2 bg-slate-100 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-medium mt-1">
                  <span>0 (Electrificado)</span>
                  <span>60 m³ (Invierno regular)</span>
                  <span>150 m³ (Calefacción alta)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Technology additions selector */}
          <div className="mt-8">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5 font-mono">
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              Equipamiento Huella Verde Instalado:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => setHasSolar(!hasSolar)}
                className={`py-2 px-3 rounded-xl border text-[11px] font-semibold transition-all cursor-pointer flex items-center justify-between gap-1 outline-none ${
                  hasSolar
                    ? "bg-amber-100 text-amber-800 border-amber-300"
                    : "bg-white text-slate-500 border-slate-200 hover:bg-slate-100"
                }`}
              >
                <span>☀️ Techo Solar</span>
                <span className={`w-2 h-2 rounded-full ${hasSolar ? "bg-amber-500" : "bg-slate-300"}`} />
              </button>
              <button
                onClick={() => setHasEcoValves(!hasEcoValves)}
                className={`py-2 px-3 rounded-xl border text-[11px] font-semibold transition-all cursor-pointer flex items-center justify-between gap-1 outline-none ${
                  hasEcoValves
                    ? "bg-blue-100 text-blue-800 border-blue-300"
                    : "bg-white text-slate-500 border-slate-200 hover:bg-slate-100"
                }`}
              >
                <span>🚿 Válvula Flujo Eco</span>
                <span className={`w-2 h-2 rounded-full ${hasEcoValves ? "bg-blue-500" : "bg-slate-300"}`} />
              </button>
              <button
                onClick={() => setHasThermalInsulation(!hasThermalInsulation)}
                className={`py-2 px-3 rounded-xl border text-[11px] font-semibold transition-all cursor-pointer flex items-center justify-between gap-1 outline-none ${
                  hasThermalInsulation
                    ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                    : "bg-white text-slate-500 border-slate-200 hover:bg-slate-100"
                }`}
              >
                <span>🧱 Aislamiento Térmico</span>
                <span className={`w-2 h-2 rounded-full ${hasThermalInsulation ? "bg-emerald-500" : "bg-slate-300"}`} />
              </button>
            </div>
          </div>

          {/* Interactive Mascot feedback box */}
          <div className="mt-6 bg-emerald-50/50 rounded-2xl p-4 border border-emerald-100 flex flex-col md:flex-row items-center gap-4">
            <HuellaVerdeAvatar 
              className="w-24 h-24 shrink-0" 
              speechBubbleText={
                hasSolar && hasEcoValves && hasThermalInsulation
                  ? "🏆 ¡Súper! Tu hogar simulado es de Categoría A+. ¡Así es como lideramos el cambio de huellas ecológicas!"
                  : hasSolar && hasEcoValves
                    ? "☀️🚿 ¡Espectacular combinación! La energía solar y el ahorro de agua son el corazón verde de la sustentabilidad residencial."
                    : hasSolar
                      ? "☀️ ¡Excelente elección con el Techo Solar! La radiación solar en Río Cuarto rinde muchísimo durante todo el año, bajando facturas de luz."
                      : hasEcoValves
                        ? "🚿 ¡Buenísimo con la Válvula de Flujo! Una pequeña instalación que evita miles de litros de derroche hídrico al año."
                        : hasThermalInsulation
                          ? "🧱 ¡El Aislamiento Térmico es clave! Logra estabilizar la temperatura interior para demandar mucho menos gas de calefacción."
                          : "🌱 ¡Hola! Soy Huellita. Te sugiero activar alguna de las tecnologías de Huella Verde arriba para simular tu ahorro inmediato."
              }
              bubblePosition="right"
              animateWaving={true}
            />
          </div>
        </div>

        {/* Real-time calculated outcomes (Right) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-emerald-800 to-teal-900 rounded-2xl p-6 text-white flex flex-col justify-between border border-emerald-700/50 relative overflow-hidden shadow-lg">
          {/* Wave decor */}
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-y-12 translate-x-12">
            <svg width="220" height="220" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="45" stroke="#fff" strokeWidth="2" />
              <circle cx="50" cy="50" r="30" stroke="#fff" strokeWidth="1" />
            </svg>
          </div>

          <div className="relative z-10">
            <span className="text-emerald-300 text-xs font-mono tracking-widest uppercase">
              Ahorro Estimado Anual
            </span>
            <div className="mt-2 flex items-baseline gap-1.5 border-b border-emerald-700/60 pb-5">
              <span className="text-emerald-300 text-3xl font-light">$</span>
              <span className="text-4xl lg:text-5xl font-black font-display tracking-tight text-white">
                {Math.round(totalMoneySavedYear).toLocaleString()}
              </span>
              <span className="text-emerald-200/60 text-xs font-mono ml-1 font-semibold uppercase">
                USD / año
              </span>
            </div>

            {/* Sub stats listings */}
            <div className="mt-6 space-y-5">
              <div className="flex items-center gap-4 bg-emerald-900/30 p-3.5 rounded-xl border border-emerald-700/30">
                <div className="p-2.5 bg-emerald-500 text-emerald-950 rounded-xl shrink-0">
                  <Droplet className="w-5 h-5 fill-emerald-950 font-bold" />
                </div>
                <div>
                  <div className="text-[11px] text-emerald-300 font-mono tracking-wide uppercase">Agua Cuidada</div>
                  <div className="text-lg font-bold font-display">
                    {Math.round(totalWaterSavedYear).toLocaleString()}{" "}
                    <span className="text-xs text-emerald-200/70 font-sans font-normal">litros / año</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-emerald-900/30 p-3.5 rounded-xl border border-emerald-700/30">
                <div className="p-2.5 bg-emerald-500 text-emerald-950 rounded-xl shrink-0">
                  <Zap className="w-5 h-5 fill-emerald-950" />
                </div>
                <div>
                  <div className="text-[11px] text-emerald-300 font-mono tracking-wide uppercase">CO₂ Evitado</div>
                  <div className="text-lg font-bold font-display">
                    {Math.round(totalCo2AvoidedYear).toLocaleString()}{" "}
                    <span className="text-xs text-emerald-200/70 font-sans font-normal">kg evitado / año</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-emerald-900/30 p-3.5 rounded-xl border border-emerald-700/30">
                <div className="p-2.5 bg-emerald-500 text-emerald-950 rounded-xl shrink-0">
                  <TrendingDown className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-emerald-300 font-mono tracking-wide uppercase">Retorno De Inversión</div>
                  <div className="text-lg font-bold font-display">
                    Mediano Plazo <span className="text-xs text-emerald-200/70 font-sans font-normal">(~18 meses)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-6 mt-6 border-t border-emerald-700/50">
            <div className="flex items-start gap-2.5 text-xs text-emerald-200">
              <Info className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
              <p className="leading-relaxed font-sans">
                Los cálculos comparan consumos promedio con hogares optimizados con aislamientos y domótica de la consultora <strong>Huella Verde</strong>.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
