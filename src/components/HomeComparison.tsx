import React, { useState } from "react";
import { 
  Building2, 
  Home, 
  Leaf, 
  ArrowRightLeft, 
  Zap, 
  Droplet, 
  Trash2, 
  ThermometerSnowflake, 
  TrendingDown, 
  Gauge
} from "lucide-react";

export default function HomeComparison() {
  const [activeTab, setActiveTab] = useState<"general" | "details">("general");

  return (
    <div className="bg-white rounded-3xl p-6 lg:p-8 border border-emerald-100 shadow-sm" id="comparison-section">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs text-brand-600 uppercase tracking-widest font-mono font-bold">
            Análisis de Impacto Residencial
          </span>
          <h3 className="text-2xl lg:text-3xl font-display font-medium text-slate-900 mt-1">
            Hogar Tradicional vs. Hogar Huella Verde
          </h3>
        </div>
        
        {/* Toggle Controls */}
        <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 self-start">
          <button
            onClick={() => setActiveTab("general")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all outline-none ${
              activeTab === "general"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Métricas de Consumo
          </button>
          <button
            onClick={() => setActiveTab("details")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all outline-none ${
              activeTab === "details"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Especificación Técnica
          </button>
        </div>
      </div>

      {activeTab === "general" ? (
        // Comparison general view
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Traditional Home */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/60 relative">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-slate-200 text-slate-650 rounded-xl">
                <Home className="w-6 h-6 text-slate-600" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 font-display">Hogar Tradicional</h4>
                <p className="text-xs text-slate-500">Hábitos convencionales de derroche pasivo</p>
              </div>
              <span className="ml-auto text-xs font-mono font-bold text-slate-400 bg-slate-200/50 px-2.5 py-0.5 rounded-full">
                Suelo Base
              </span>
            </div>

            {/* Bars container */}
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                  <span className="flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" /> Energía No-Renovable
                  </span>
                  <span>100% de la red común</span>
                </div>
                <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-400 rounded-full w-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                  <span className="flex items-center gap-1.5">
                    <Droplet className="w-3.5 h-3.5" /> Consumo Hídrico Diario
                  </span>
                  <span>260 L / persona / día</span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-500 rounded-full w-[85%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                  <span className="flex items-center gap-1.5">
                    <Trash2 className="w-3.5 h-3.5" /> Basura No Reciclada
                  </span>
                  <span>450 kg / año / habitante</span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-500 rounded-full w-[90%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                  <span className="flex items-center gap-1.5">
                    <Gauge className="w-3.5 h-3.5" /> Emisiones de CO₂
                  </span>
                  <span>4,8 Toneladas anuales / hogar</span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full w-[95%]" />
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-200/60 bg-red-500/5 p-4 rounded-xl border border-red-200/20 flex items-center gap-3">
              <span className="text-xl shrink-0">⚠️</span>
              <p className="text-xs text-slate-600 leading-relaxed">
                Elevada dependencia tarifaria local y huella de carbono pasiva que acelera el cambio térmico global.
              </p>
            </div>
          </div>

          {/* Huella Verde Home */}
          <div className="bg-brand-50/25 rounded-2xl p-6 border-2 border-brand-300 relative">
            <div className="absolute top-0 right-6 transform -translate-y-1/2 bg-brand-500 text-white font-bold text-[10px] px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1 shadow-md shadow-brand-500/25">
              <Leaf className="w-3 h-3 fill-white" /> Optimizado
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-brand-100 text-brand-850 rounded-xl">
                <Building2 className="w-6 h-6 text-brand-700" />
              </div>
              <div>
                <h4 className="font-bold text-brand-900 font-display">Hogar Huella Verde</h4>
                <p className="text-xs text-brand-700">Abastecido por tecnologías inteligentes y limpias</p>
              </div>
              <span className="ml-auto text-xs font-mono font-bold text-brand-700 bg-brand-100 px-2.5 py-0.5 rounded-full">
                Sustentable
              </span>
            </div>

            {/* Bars container */}
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-semibold text-brand-850 mb-1">
                  <span className="flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-brand-600" /> Autogeneración Renovable
                  </span>
                  <span>15% red + 85% Techo Solar</span>
                </div>
                <div className="h-3 bg-brand-100 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-500 rounded-full w-[15%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-brand-850 mb-1">
                  <span className="flex items-center gap-1.5">
                    <Droplet className="w-3.5 h-3.5 text-brand-600" /> Consumo Hídrico Controlado
                  </span>
                  <span>95 L / persona / día <span className="text-brand-600 text-[10px]">(-63%)</span></span>
                </div>
                <div className="h-3 bg-brand-100/60 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-500 rounded-full w-[36%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-brand-850 mb-1">
                  <span className="flex items-center gap-1.5">
                    <Trash2 className="w-3.5 h-3.5 text-brand-600" /> Residuos a Vertedero
                  </span>
                  <span>80 kg / año / habitante <span className="text-brand-600 text-[10px]">(-82%)</span></span>
                </div>
                <div className="h-3 bg-brand-100/60 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-500 rounded-full w-[18%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-brand-850 mb-1">
                  <span className="flex items-center gap-1.5">
                    <Gauge className="w-3.5 h-3.5 text-brand-600" /> Emisiones de CO₂
                  </span>
                  <span>0.7 Toneladas anuales / hogar <span className="text-brand-600 text-[10px]">(-85%)</span></span>
                </div>
                <div className="h-3 bg-brand-100/60 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-600 rounded-full w-[15%]" />
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-brand-200 bg-brand-500/10 p-4 rounded-xl flex items-center gap-3">
              <span className="text-xl shrink-0">🍀</span>
              <p className="text-xs text-brand-800 leading-relaxed">
                Estilo de vida libre de combustibles fósiles, preparado para la facturación inteligente bidireccional de red.
              </p>
            </div>
          </div>

        </div>
      ) : (
        // Technical specification table comparison
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200">
                <th className="p-4 font-semibold text-slate-700">Dimensión Tecnológica</th>
                <th className="p-4 font-semibold text-slate-700">Hogar Tradicional</th>
                <th className="p-4 font-semibold text-slate-700 text-brand-800 bg-brand-50/40">Hogar Huella Verde</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150">
              <tr>
                <td className="p-4 font-semibold text-slate-800 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-500" /> Iluminación
                </td>
                <td className="p-4 text-slate-500">Focos incandescentes o fluorescentes espirales convencionales.</td>
                <td className="p-4 text-brand-900 font-medium bg-brand-50/10">100% LED de bajo haluro, automatizado por sensores de paso y presencia.</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-slate-800 flex items-center gap-2">
                  <Droplet className="w-4 h-4 text-blue-500" /> Grifería & Sanitarios
                </td>
                <td className="p-4 text-slate-500">Boquillas abiertas a flujo libre (12 a 15 L/min). Descarga única de inodoro.</td>
                <td className="p-4 text-brand-900 font-medium bg-brand-50/10">Sistemas con filtros aireadores venturi. Inodoro de descarga dual regulada (3 / 6 litros).</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-slate-800 flex items-center gap-2">
                  <ThermometerSnowflake className="w-4 h-4 text-cyan-500" /> Climatización
                </td>
                <td className="p-4 text-slate-500">Aire acondicionado split de mala categoría y estufas de combustión gasoil o gas licuado.</td>
                <td className="p-4 text-brand-900 font-medium bg-brand-50/10">Bomba de calor Inverter aire-agua (Aerotermia) complementada con ventiladores de bajas revoluciones.</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-slate-800 flex items-center gap-2">
                  <Trash2 className="w-4 h-4 text-emerald-600" /> Gestión Residuos
                </td>
                <td className="p-4 text-slate-500">Recogida mixta total unificada enviada directo a vertederos comunales.</td>
                <td className="p-4 text-brand-900 font-medium bg-brand-50/10">Tratamiento diferenciado de plásticos, metales, papeles y compostera residencial activa de orgánicos.</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-slate-800 flex items-center gap-2">
                  <TrendingDown className="w-4 h-4 text-indigo-500" /> Factora Inversión
                </td>
                <td className="p-4 text-slate-500">No requiere cuota de entrada de equipamiento.</td>
                <td className="p-4 text-brand-900 font-medium bg-brand-50/10">Amortización amortiguada por subvenciones municipales de reducción impositiva.</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
