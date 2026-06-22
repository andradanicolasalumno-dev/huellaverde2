import React, { useState, useMemo } from "react";
import { 
  BarChart3, 
  Table2, 
  Leaf, 
  Compass, 
  ShieldCheck, 
  SlidersHorizontal,
  Download,
  Info,
  ChevronDown,
  Search,
  Filter,
  ArrowUpRight,
  RefreshCw,
  Sparkles,
  TreePine,
  TrendingDown,
  Coins,
  ChevronLeft,
  ChevronRight,
  Calculator,
  Flame,
  Bolt,
  Award,
  CircleAlert
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import * as XLSX from "xlsx";
import HuellaVerdeAvatar from "./HuellaVerdeAvatar";

// Emision and Tariff constants matching the HTML file exactly
const FACTOR_ELEC = 0.39; // kg CO2 por kWh
const FACTOR_AGUA = 0.20; // kg CO2 por m3
const FACTOR_GAS = 1.95;  // kg CO2 por m3

const TARIFA_ELEC = 75; // ARS por kWh
const TARIFA_AGUA = 90; // ARS por m3
const TARIFA_GAS = 120; // ARS por m3

const BARRIOS = ["Banda Norte", "Alberdi", "Centro", "Castelli", "Universidad", "Bimaco", "Fénix"];

const NOMBRES = [
  "Familia González", "Familia Rodríguez", "Familia Gómez", "Familia Fernández", "Familia López",
  "Familia Díaz", "Familia Martínez", "Familia Pérez", "Familia Romero", "Familia Sánchez",
  "Familia Álvarez", "Familia Torres", "Familia Ruíz", "Familia Ramírez", "Familia Flores",
  "Familia Benítez", "Familia Medina", "Familia Herrera", "Familia Suárez", "Familia Aguirre",
  "Familia Giménez", "Familia Silva", "Familia Toledo", "Familia Castro", "Familia Ortiz",
  "Familia Peralta", "Familia Molina", "Familia Quiroga", "Familia Acosta", "Familia Rojas"
];

// Replicate the exact 30-household generation algorithm from their HTML
interface HouseholdAudit {
  id: string;
  nombre: string;
  barrio: string;
  elec: number;
  agua: number;
  gas: number;
  co2Total: number;
  eficiencia: "A" | "B" | "C";
}

// Generates the deterministic 30 households database with the exact formula
const GENERATED_30_DATABASE: HouseholdAudit[] = Array.from({ length: 30 }).map((_, i) => {
  const id = `HV-${100 + i}`;
  const nombre = NOMBRES[i];
  const barrio = BARRIOS[i % BARRIOS.length];

  // Stable procedural pseudorandom values matching their math
  const elec = Math.floor(150 + ((i * 17) % 301)); // 150 to 450 kWh
  const agua = Math.floor(10 + ((i * 11) % 31));    // 10 to 40 m3
  const gas = Math.floor(40 + ((i * 23) % 181));    // 40 to 220 m3

  const co2Elec = elec * FACTOR_ELEC;
  const co2Agua = agua * FACTOR_AGUA;
  const co2Gas = gas * FACTOR_GAS;
  const co2Total = parseFloat((co2Elec + co2Agua + co2Gas).toFixed(2));

  let eficiencia: "A" | "B" | "C" = "B";
  if (co2Total < 250) eficiencia = "A";
  else if (co2Total > 450) eficiencia = "C";

  return { id, nombre, barrio, elec, agua, gas, co2Total, eficiencia };
});

interface DashboardProps {
  onBack?: () => void;
}

export default function Dashboard({ onBack }: DashboardProps) {
  // Navigation tabs in their HTML
  const [activeTab, setActiveTab] = useState<"dashboard" | "mitigacion" | "simulador">("dashboard");
  const [selectedBarrio, setSelectedBarrio] = useState<string>("TODOS");
  const [searchTerm, setSearchTerm] = useState<string>("");

  // Mitigation Checklist Toggle States matching Tab 2
  const [mitigationLed, setMitigationLed] = useState<boolean>(true);
  const [mitigationWater, setMitigationWater] = useState<boolean>(true);
  const [mitigationClima, setMitigationClima] = useState<boolean>(false);
  const [mitigationSolar, setMitigationSolar] = useState<boolean>(false);
  const [mitigationAislamiento, setMitigationAislamiento] = useState<boolean>(false);

  // Household personal simulator state matching Tab 3
  const [simElec, setSimElec] = useState<number>(300);
  const [simAgua, setSimAgua] = useState<number>(20);
  const [simGas, setSimGas] = useState<number>(80);

  // --- ACTIONS & MEMOS ---

  // Sort and Filter Muestra for Tab 1
  const sortedAndFilteredMuestra = useMemo(() => {
    return GENERATED_30_DATABASE.filter((item) => {
      const matchBarrio = selectedBarrio === "TODOS" || item.barrio === selectedBarrio;
      const matchSearch = item.nombre.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.barrio.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.id.toLowerCase().includes(searchTerm.toLowerCase());
      return matchBarrio && matchSearch;
    });
  }, [selectedBarrio, searchTerm]);

  // KPIs for the selected sample in Tab 1
  const kpis = useMemo(() => {
    const total = sortedAndFilteredMuestra.length;
    if (total === 0) return { co2Total: 0, elecProm: 0, gasProm: 0, ahorroPotencial: 0 };

    const totalCO2 = sortedAndFilteredMuestra.reduce((acc, curr) => acc + curr.co2Total, 0);
    const promElec = sortedAndFilteredMuestra.reduce((acc, curr) => acc + curr.elec, 0) / total;
    const promGas = sortedAndFilteredMuestra.reduce((acc, curr) => acc + curr.gas, 0) / total;

    return {
      co2Total: totalCO2,
      elecProm: promElec,
      gasProm: promGas,
      ahorroPotencial: totalCO2 * 0.10 // 10% potential savings target
    };
  }, [sortedAndFilteredMuestra]);

  // Top 5 most efficient homes ranking
  const top5Efficient = useMemo(() => {
    return [...GENERATED_30_DATABASE]
      .sort((a, b) => a.co2Total - b.co2Total)
      .slice(0, 5);
  }, []);

  // Barrio population distribution helper
  const barrioCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    BARRIOS.forEach(b => { counts[b] = 0; });
    GENERATED_30_DATABASE.forEach(item => {
      counts[item.barrio] = (counts[item.barrio] || 0) + 1;
    });
    return counts;
  }, []);

  // Mitigation calculus (Before vs After) for Tab 2
  const mitigationMetrics = useMemo(() => {
    let factorAhorroElec = 0;
    let factorAhorroAgua = 0;
    let factorAhorroGas = 0;

    if (mitigationLed) factorAhorroElec += 0.15;
    if (mitigationSolar) factorAhorroElec += 0.35;
    if (mitigationWater) factorAhorroAgua += 0.20;
    if (mitigationClima) factorAhorroGas += 0.15;
    if (mitigationAislamiento) factorAhorroGas += 0.10;

    let totalElecAntes = 0;
    let totalAguaAntes = 0;
    let totalGasAntes = 0;
    let totalCO2Antes = 0;

    GENERATED_30_DATABASE.forEach(item => {
      totalElecAntes += item.elec;
      totalAguaAntes += item.agua;
      totalGasAntes += item.gas;
      totalCO2Antes += item.co2Total;
    });

    const totalElecDespues = totalElecAntes * (1 - factorAhorroElec);
    const totalAguaDespues = totalAguaAntes * (1 - factorAhorroAgua);
    const totalGasDespues = totalGasAntes * (1 - factorAhorroGas);

    const co2ElecAntes = totalElecAntes * FACTOR_ELEC;
    const co2AguaAntes = totalAguaAntes * FACTOR_AGUA;
    const co2GasAntes = totalGasAntes * FACTOR_GAS;

    const co2ElecDespues = totalElecDespues * FACTOR_ELEC;
    const co2AguaDespues = totalAguaDespues * FACTOR_AGUA;
    const co2GasDespues = totalGasDespues * FACTOR_GAS;

    const totalCO2Despues = co2ElecDespues + co2AguaDespues + co2GasDespues;
    const ahorroCO2Total = totalCO2Antes - totalCO2Despues;
    const porcAhorro = totalCO2Antes > 0 ? (ahorroCO2Total / totalCO2Antes) * 100 : 0;

    const costoAntes = (totalElecAntes * TARIFA_ELEC) + (totalAguaAntes * TARIFA_AGUA) + (totalGasAntes * TARIFA_GAS);
    const costoDespues = (totalElecDespues * TARIFA_ELEC) + (totalAguaDespues * TARIFA_AGUA) + (totalGasDespues * TARIFA_GAS);
    const ahorroPesos = costoAntes - costoDespues;

    // Ecological impact equivalencies
    const arboles = ahorroCO2Total / 1.04; // 1 tree absorbing 1.04 kg CO2 per month
    const autos = ahorroCO2Total / 120;     // standard car emitting 120 kg CO2/month

    // Count homes that reach category A on the "despues" scenario
    let efficientCountDespues = 0;
    GENERATED_30_DATABASE.forEach(item => {
      const dElec = item.elec * (1 - factorAhorroElec);
      const dAgua = item.agua * (1 - factorAhorroAgua);
      const dGas = item.gas * (1 - factorAhorroGas);
      const dCO2 = (dElec * FACTOR_ELEC) + (dAgua * FACTOR_AGUA) + (dGas * FACTOR_GAS);
      if (dCO2 < 250) {
        efficientCountDespues++;
      }
    });

    return {
      co2AntesUnitario: totalCO2Antes / 30,
      co2DespuesUnitario: totalCO2Despues / 30,
      porcAhorro,
      ahorroPesosAcumulado: ahorroPesos / 30,
      arboles: Math.round(arboles),
      autos: Math.round(autos * 10) / 10,
      efficientCountDespues,
      co2ElecAntes,
      co2ElecDespues,
      co2AguaAntes,
      co2AguaDespues,
      co2GasAntes,
      co2GasDespues
    };
  }, [mitigationLed, mitigationWater, mitigationClima, mitigationSolar, mitigationAislamiento]);

  // Tab 3 personal simulation calculation
  const simulationResults = useMemo(() => {
    const co2 = (simElec * FACTOR_ELEC) + (simAgua * FACTOR_AGUA) + (simGas * FACTOR_GAS);
    const co2Red = co2 * 0.90; // 10% target savings
    const costoActual = (simElec * TARIFA_ELEC) + (simAgua * TARIFA_AGUA) + (simGas * TARIFA_GAS);
    const ahorroCosto = costoActual * 0.10;

    let categoria = "B: Moderado";
    let badgeStyle = "bg-amber-100 text-amber-800 border-amber-300";
    if (co2 < 250) {
      categoria = "A: Sustentable 🌿";
      badgeStyle = "bg-emerald-100/90 text-emerald-800 border-emerald-300";
    } else if (co2 > 450) {
      categoria = "C: Crítico ⚠️";
      badgeStyle = "bg-rose-100/95 text-rose-800 border-rose-300";
    }

    return { co2, co2Red, ahorroCosto, categoria, badgeStyle };
  }, [simElec, simAgua, simGas]);

  // --- SHEETJS EXCEL DOWNLOAD GENERATOR ---
  const downloadExcel = () => {
    const wb = XLSX.utils.book_new();

    // 1. DASHBOARD SHEET
    const dashboardData = [
      ["HUELLA VERDE RÍO CUARTO - PANEL DE CONTROL GLOBAL", ""],
      ["Fecha de Auditoría:", "2026-06-16"],
      ["Área:", "Río Cuarto, Córdoba, Argentina"],
      [],
      ["INDICADORES CLAVE DE RENDIMIENTO (KPI)", ""],
      ["Concepto", "Muestra General", "Unidad", "Fórmulas Aplicadas"],
      ["Consumo Total de Electricidad", "=SUM('Base de Datos'!D5:D34)", "kWh", "Suma total de kWh consumidos"],
      ["Consumo Promedio de Electricidad", "=AVERAGE('Base de Datos'!D5:D34)", "kWh", "Promedio mensual por hogar"],
      ["Consumo Total de Agua", "=SUM('Base de Datos'!E5:E34)", "m³", "Suma total de m³ de agua"],
      ["Consumo Promedio de Agua", "=AVERAGE('Base de Datos'!E5:E34)", "m³", "Promedio mensual por hogar"],
      ["Consumo Total de Gas", "=SUM('Base de Datos'!F5:F34)", "m³", "Suma total de m³ de gas natural"],
      ["Consumo Promedio de Gas", "=AVERAGE('Base de Datos'!F5:F34)", "m³", "Promedio mensual por hogar"],
      ["Emisiones de CO₂ Totales", "=SUM('Base de Datos'!G5:G34)", "kg CO₂eq", "Impacto total medido"],
      ["Emisiones de CO₂ Promedio", "=AVERAGE('Base de Datos'!G5:G34)", "kg CO₂eq", "Huella promedio"],
      [],
      ["PROYECCIÓN DE SUSTENTABILIDAD ESTÁNDAR (REDUCCIÓN 10%)", ""],
      ["Meta", "Impacto Reducido", "Unidad", "Fórmula"],
      ["Ahorro Potencial CO₂ (10%)", "=B13*0.1", "kg CO₂eq", "Reducción de emisiones esperada"],
      ["Equivalencia de Árboles Salvados", "=(B13*0.1)/12.5", "Árboles", "Calculado a 12.5kg CO2 absorbido por árbol/año"],
      [],
      ["RESUMEN DE EFICIENCIA DE HOGARES", ""],
      ["Clasificación", "Definición", "Umbral CO₂", "Fórmula Excel Sugerida"],
      ["Clase A (Sustentable)", "Consumo Optimizado", "< 250 kg CO₂", "=COUNTIF('Base de Datos'!H5:H34, \"A\")"],
      ["Clase B (Moderado)", "Comportamiento Estándar", "250 a 450 kg CO₂", "=COUNTIF('Base de Datos'!H5:H34, \"B\")"],
      ["Clase C (Crítico)", "Consumo Elevado", "> 450 kg CO₂", "=COUNTIF('Base de Datos'!H5:H34, \"C\")"]
    ];
    const wsDashboard = XLSX.utils.aoa_to_sheet(dashboardData);

    // 2. BASE DE DATOS SHEET
    const dbHeaders: any[][] = [
      ["BASE DE DATOS - AUDITORÍA DE SUSTENTABILIDAD (30 HOGARES)"],
      ["Río Cuarto, Córdoba"],
      [],
      ["ID", "Nombre de Fantasía", "Barrio", "Elec (kWh)", "Agua (m³)", "Gas (m³)", "Emisiones CO₂ (kg)", "Clasificación"]
    ];
    const dbRows = GENERATED_30_DATABASE.map((item, idx) => {
      const rowNum = idx + 5; // Rows start on row 5 in Excel sheet
      return [
        item.id,
        item.nombre,
        item.barrio,
        item.elec,
        item.agua,
        item.gas,
        `=(D${rowNum}*0.39)+(E${rowNum}*0.2)+(F${rowNum}*1.95)`,
        `=IF(G${rowNum}<250,"A",IF(G${rowNum}>450,"C","B"))`
      ];
    });
    const wsDatabase = XLSX.utils.aoa_to_sheet(dbHeaders.concat(dbRows));

    // 3. PLAN DE MITIGACIÓN SHEET
    const mitigationSheetData = [
      ["PLAN DE MITIGACIÓN - COMPARATIVA ANTES VS. DESPUÉS", ""],
      [],
      ["HOGARES SUJETOS DEL ESTUDIO:", "30 Hogares en Río Cuarto"],
      ["Cálculo del Impacto con Acciones Recomendadas", ""],
      [],
      ["RECURSO", "SITUACIÓN ACTUAL (ANTES)", "PLAN DE MITIGACIÓN (DESPUÉS)", "REDUCCIÓN (%)", "AHORRO NETO EN CO₂"],
      ["Electricidad (kWh)", "='Base de Datos'!D6", "=B7*0.65", "35%", "=B7-C7"],
      ["Agua Dulce (m³)", "='Base de Datos'!E6", "=B8*0.80", "20%", "=B8-C8"],
      ["Gas Natural (m³)", "='Base de Datos'!F6", "=B9*0.75", "25%", "=B9-C9"],
      [],
      ["IMPACTO DE CARBONO CONSOLIDADO (kg CO₂eq)", "", ""],
      ["Huella CO₂ Electricidad", "=B7*0.39", "=C7*0.39", "", "=B12-C12"],
      ["Huella CO₂ Agua", "=B8*0.20", "=C8*0.20", "", "=B13-C13"],
      ["Huella CO₂ Gas Natural", "=B9*1.95", "=C9*1.95", "", "=B14-C14"],
      ["HUELLA TOTAL CONSOLIDADA", "=SUM(B12:B14)", "=SUM(C12:C14)", "=1-(C15/B15)", "=SUM(E12:E14)"],
      [],
      ["BENEFICIOS COMPLEMENTARIOS ESTIMADOS", "", ""],
      ["Árboles Anuales Equivalentes Salvados", "=E15/12.5", "Árboles", "Equivalencia basada en la absorción promedio de especies locales"],
      ["Autos Retirados de Circulación", "=E15/120", "Autos", "Estimado de emisión de vehículo estándar familiar"]
    ];
    const wsMitigation = XLSX.utils.aoa_to_sheet(mitigationSheetData);

    // 4. SIMULADOR SHEET
    const simData = [
      ["SIMULADOR INDIVIDUAL DE SUSTENTABILIDAD HOGAREÑA", ""],
      ["Modifique los valores en la columna 'Valor Ingresado' para simular su huella.", ""],
      [],
      ["CONSUMOS ACTUALES", "", ""],
      ["Servicio / Consumo", "Valor Ingresado", "Unidad", "Factor de Conversión CO₂"],
      ["Electricidad", 300, "kWh", 0.39],
      ["Agua", 20, "m³", 0.20],
      ["Gas Natural", 80, "m³", 1.95],
      [],
      ["COSTOS FINANCIEROS ESTIMADOS (RÍO CUARTO)", "", ""],
      ["Servicio / Consumo", "Tarifa Unit. ($ ARS)", "Costo Estimado Mensual"],
      ["Electricidad mensual", TARIFA_ELEC, "=B6*B11"],
      ["Agua mensual", TARIFA_AGUA, "=B7*B12"],
      ["Gas Natural mensual", TARIFA_GAS, "=B8*B13"],
      ["Total Gastado estimado", "", "=SUM(C11:C13)"],
      [],
      ["RESULTADOS DE LA AUDITORÍA", "", ""],
      ["Indicador", "Resultado Simulado", "Unidad"],
      ["Huella de Carbono del Hogar", "=(B6*D6)+(B7*D7)+(B8*D8)", "kg CO₂eq / mes"],
      ["Con Reducción General del 10%", "=B19*0.9", "kg CO₂eq / mes"],
      ["Ahorro Ecológico Mensual", "=B19-B20", "kg CO₂eq"],
      ["Ahorro Financiero Mensual (10% Reduc.)", "=C15*0.1", "ARS ($)"]
    ];
    const wsSimulador = XLSX.utils.aoa_to_sheet(simData);

    // Add sheets to workbook
    XLSX.utils.book_append_sheet(wb, wsDashboard, "Dashboard");
    XLSX.utils.book_append_sheet(wb, wsDatabase, "Base de Datos");
    XLSX.utils.book_append_sheet(wb, wsMitigation, "Plan de Mitigación");
    XLSX.utils.book_append_sheet(wb, wsSimulador, "Simulador de Hogar");

    // Set column widths
    wsDashboard["!cols"] = [{ wch: 35 }, { wch: 22 }, { wch: 15 }, { wch: 45 }];
    wsDatabase["!cols"] = [{ wch: 10 }, { wch: 22 }, { wch: 18 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 22 }, { wch: 15 }];
    wsMitigation["!cols"] = [{ wch: 35 }, { wch: 25 }, { wch: 25 }, { wch: 15 }, { wch: 20 }];
    wsSimulador["!cols"] = [{ wch: 35 }, { wch: 22 }, { wch: 20 }, { wch: 25 }];

    // Trigger the actual File Download
    XLSX.writeFile(wb, "Huella_Verde_Rio_Cuarto_Mitigacion.xlsx");
  };

  return (
    <div className="bg-slate-900 min-h-screen text-slate-100 pb-16 relative" id="react-comunal-dashboard">
      
      {/* Dynamic Header mimicking their gradient pattern with Leaf animation */}
      <header className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-sky-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={onBack}
              className="mr-2 p-2 rounded-lg bg-white/10 hover:bg-white/20 transition cursor-pointer text-white flex items-center justify-center"
              title="Volver a la página principal"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="p-2.5 bg-white/10 rounded-xl backdrop-blur flex items-center justify-center">
              <Leaf className="w-6 h-6 text-emerald-300 animate-bounce" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight font-display">Huella Verde Río Cuarto</h1>
              <p className="text-xs text-emerald-100">Soporte Operativo, Consumo Resguardo de Hogares y Planes de Mitigación</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={downloadExcel} 
              className="bg-white hover:bg-emerald-50 text-emerald-800 active:scale-98 font-bold px-5 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-2 text-xs md:text-sm cursor-pointer"
            >
              <Table2 className="w-4.5 h-4.5 text-emerald-600" />
              <span>Descargar Excel Profesional (.xlsx)</span>
            </button>
          </div>
        </div>
      </header>

      {/* Sticky Navigation Tabs matching they navigation design */}
      <div className="bg-slate-950 border-b border-slate-800 sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-6 md:space-x-8" aria-label="Tabs">
            <button 
              onClick={() => setActiveTab("dashboard")} 
              className={`border-b-2 py-4 px-1 text-xs md:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer outline-none ${
                activeTab === "dashboard"
                  ? "border-emerald-500 text-white"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <BarChart3 className="w-4 h-4 text-emerald-400" />
              Dashboard Global & Muestra
            </button>
            
            <button 
              onClick={() => setActiveTab("mitigacion")} 
              className={`border-b-2 py-4 px-1 text-xs md:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer outline-none ${
                activeTab === "mitigacion"
                  ? "border-emerald-500 text-white"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <TreePine className="w-4 h-4 text-emerald-400" />
              Plan de Mitigación (Antes vs Después)
              <span className="bg-emerald-500/20 text-emerald-300 text-[9px] px-1.5 py-0.5 rounded-full font-black uppercase">Nuevo</span>
            </button>
            
            <button 
              onClick={() => setActiveTab("simulador")} 
              className={`border-b-2 py-4 px-1 text-xs md:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer outline-none ${
                activeTab === "simulador"
                  ? "border-emerald-500 text-white"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <Calculator className="w-4 h-4 text-sky-400" />
              Simulador de Hogar
            </button>
          </nav>
        </div>
      </div>

      {/* Main Container Wrapper */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Welcome Banner Card */}
        <div className="bg-slate-850 border border-slate-800 rounded-3xl p-6 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-xl font-bold font-display text-white">
              {activeTab === "dashboard" && "Panel de Control de Sustentabilidad"}
              {activeTab === "mitigacion" && "Plan de Mitigación Ecológica"}
              {activeTab === "simulador" && "Simulador de Eficiencia Doméstica"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {activeTab === "dashboard" && "Simulación y auditoría de consumos sobre una muestra de 30 hogares de la ciudad de Río Cuarto, Córdoba."}
              {activeTab === "mitigacion" && "Configure acciones y compare el estado ANTES vs. DESPUÉS de implementar planes sustentables integrales."}
              {activeTab === "simulador" && "Calcule el impacto inmediato de sus decisiones de consumo financiero y ambiental dentro de su propio hogar."}
            </p>
          </div>
          
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-xl self-start md:self-auto">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wide">Acción Democrática Activa</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          
          {/* ======================= TAB 1: DASHBOARD ======================= */}
          {activeTab === "dashboard" && (
            <motion.div
              key="dashboard-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8"
            >
              
              {/* KPIs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* KPI 1 */}
                <div className="bg-slate-850 rounded-2xl p-6 shadow-sm border border-slate-800 flex items-center justify-between hover:border-slate-700/80 transition-all">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Emisiones de CO₂ Totales</p>
                    <h3 className="text-2xl font-black text-rose-450 mt-1 font-display">
                      {kpis.co2Total.toLocaleString("es-AR", { maximumFractionDigits: 1 })} kg
                    </h3>
                    <p className="text-[10.5px] text-emerald-400 mt-1 font-semibold flex items-center gap-1">
                      <span>↓ Meta: -10% general</span>
                    </p>
                  </div>
                  <div className="p-3.5 bg-rose-500/10 text-rose-400 rounded-xl">
                    <CircleAlert className="w-6 h-6" />
                  </div>
                </div>

                {/* KPI 2 */}
                <div className="bg-slate-850 rounded-2xl p-6 shadow-sm border border-slate-800 flex items-center justify-between hover:border-slate-700/80 transition-all">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Promedio Electricidad</p>
                    <h3 className="text-2xl font-black text-amber-400 mt-1 font-display">
                      {kpis.elecProm.toLocaleString("es-AR", { maximumFractionDigits: 1 })} kWh
                    </h3>
                    <p className="text-[10.5px] text-slate-500 mt-1">Por hogar mensual medio</p>
                  </div>
                  <div className="p-3.5 bg-amber-500/10 text-amber-400 rounded-xl">
                    <Bolt className="w-6 h-6" />
                  </div>
                </div>

                {/* KPI 3 */}
                <div className="bg-slate-850 rounded-2xl p-6 shadow-sm border border-slate-800 flex items-center justify-between hover:border-slate-700/80 transition-all">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Promedio Gas Natural</p>
                    <h3 className="text-2xl font-black text-sky-400 mt-1 font-display">
                      {kpis.gasProm.toLocaleString("es-AR", { maximumFractionDigits: 1 })} m³
                    </h3>
                    <p className="text-[10.5px] text-slate-500 mt-1">Por hogar mensual medio</p>
                  </div>
                  <div className="p-3.5 bg-sky-500/10 text-sky-400 rounded-xl">
                    <Flame className="w-6 h-6" />
                  </div>
                </div>

                {/* KPI 4 */}
                <div className="bg-slate-850 rounded-2xl p-6 shadow-sm border border-slate-800 flex items-center justify-between hover:border-slate-700/80 transition-all">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">CO₂ Ahorrado Proyectado (10%)</p>
                    <h3 className="text-2xl font-black text-emerald-400 mt-1 font-display">
                      {kpis.ahorroPotencial.toLocaleString("es-AR", { maximumFractionDigits: 1 })} kg
                    </h3>
                    <p className="text-[10.5px] text-emerald-500 mt-1 font-medium italic">≈ 12 árboles respirando</p>
                  </div>
                  <div className="p-3.5 bg-emerald-500/10 text-emerald-400 rounded-xl">
                    <TreePine className="w-6 h-6" />
                  </div>
                </div>

              </div>

              {/* Grid Segmenter & Graph */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Column Left: Geografic Filter & Rankings */}
                <div className="space-y-6 lg:col-span-1">
                  
                  {/* Segmentadores de barrios */}
                  <div className="bg-slate-850 p-6 rounded-2xl border border-slate-800 shadow-sm space-y-4">
                    <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-800 pb-3">
                      <Filter className="w-4.5 h-4.5 text-emerald-400" />
                      Sector Geográfico
                    </h3>

                    <div className="space-y-2">
                      <button
                        onClick={() => setSelectedBarrio("TODOS")}
                        className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex justify-between items-center cursor-pointer ${
                          selectedBarrio === "TODOS"
                            ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/10"
                            : "bg-slate-900 border border-slate-800 text-slate-350 hover:bg-slate-800/60"
                        }`}
                      >
                        <span>🏙️ Río Cuarto (Todos)</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${selectedBarrio === "TODOS" ? "bg-white/20 text-white" : "bg-slate-850 text-slate-400"}`}>
                          30
                        </span>
                      </button>

                      <div className="grid grid-cols-1 gap-1.5 pt-2 max-h-56 overflow-y-auto pr-1">
                        {BARRIOS.map((barrio) => {
                          const isActive = selectedBarrio === barrio;
                          return (
                            <button
                              key={barrio}
                              onClick={() => setSelectedBarrio(barrio)}
                              className={`w-full text-left px-3.5 py-2 rounded-lg text-xs font-semibold transition-all flex justify-between items-center cursor-pointer ${
                                isActive
                                  ? "bg-emerald-600 text-white"
                                  : "bg-slate-900 border border-slate-800/80 text-slate-400 hover:text-slate-200"
                              }`}
                            >
                              <span>{barrio}</span>
                              <span className={`px-1.5 py-0.2 rounded text-[9.5px] font-mono ${isActive ? "bg-white/20 text-white" : "bg-slate-800 text-slate-500"}`}>
                                {barrioCounts[barrio] || 0}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Top 5 Most Efficient audit ranking */}
                  <div className="bg-slate-850 p-6 rounded-2xl border border-slate-800 shadow-sm space-y-4">
                    <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-800 pb-3">
                      <Award className="w-4.5 h-4.5 text-amber-500" />
                      Top 5 Hogares Eficientes
                    </h3>

                    <div className="space-y-3">
                      {top5Efficient.map((item, idx) => {
                        let trophyColor = "text-amber-400";
                        if (idx === 1) trophyColor = "text-slate-350";
                        if (idx === 2) trophyColor = "text-amber-650";
                        if (idx > 2) trophyColor = "text-slate-600";

                        return (
                          <div key={item.id} className="flex items-center justify-between p-3 bg-slate-900 rounded-xl border border-slate-800/70 hover:bg-slate-800/40 transition-all">
                            <div className="flex items-center gap-2.5">
                              <span className={`font-bold text-xs ${trophyColor} font-mono`}>
                                #{idx + 1}
                              </span>
                              <div>
                                <h4 className="text-xs font-bold text-slate-200">{item.nombre}</h4>
                                <p className="text-[10px] text-slate-500">{item.barrio}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-xs font-extrabold text-emerald-400 font-mono">{item.co2Total} kg</p>
                              <p className="text-[8.5px] text-slate-500 uppercase font-mono">CO₂</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>

                {/* Column Right: Responsive Vector Bar Chart */}
                <div className="lg:col-span-2">
                  <div className="bg-slate-850 p-6 rounded-3xl border border-slate-800 h-full flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-base font-bold text-white font-display">Emisiones de CO₂ por Hogar Seleccionado</h3>
                          <p className="text-xs text-slate-450 mt-1">Comparativa en kg de CO₂ equivalentes (Muestra actual de {sortedAndFilteredMuestra.length} hogares).</p>
                        </div>
                        <span className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-slate-400 text-[10px] font-mono rounded">
                          React Engine
                        </span>
                      </div>

                      {/* Custom Responsive SVG Bar Chart for all filtered audit lists */}
                      <div className="relative h-72 w-full border-b border-l border-slate-800/60 pb-1 mt-6">
                        
                        {/* Grid lines */}
                        <div className="absolute inset-x-0 top-1/4 h-px bg-slate-800/40 border-dashed" />
                        <div className="absolute inset-x-0 top-2/4 h-px bg-slate-800/40 border-dashed" />
                        <div className="absolute inset-x-0 top-3/4 h-px bg-slate-800/40 border-dashed" />

                        {sortedAndFilteredMuestra.length === 0 ? (
                          <div className="absolute inset-0 flex items-center justify-center text-xs text-slate-500">
                            Ningún dato para graficar con el filtro actual
                          </div>
                        ) : (
                          <div className="absolute inset-0 flex items-end justify-between px-2 sm:px-6">
                            {sortedAndFilteredMuestra.map((item, idx) => {
                              const maxCO2 = 700;
                              const percentageHeight = Math.min(100, Math.max(10, (item.co2Total / maxCO2) * 100));

                              // Bar Color
                              let barBg = "bg-gradient-to-t from-emerald-800 to-emerald-400";
                              if (item.eficiencia === "B") barBg = "bg-gradient-to-t from-amber-700 to-amber-400";
                              if (item.eficiencia === "C") barBg = "bg-gradient-to-t from-rose-800 to-rose-500";

                              return (
                                <div key={item.id} className="flex-1 flex flex-col items-center mx-1 group relative">
                                  {/* Tooltip */}
                                  <div className="absolute -top-14 bg-slate-950 p-2 rounded-lg border border-slate-800 shadow-xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all pointer-events-none text-[9.5px] text-center w-24 z-30">
                                    <span className="font-bold text-slate-200 block truncate">{item.nombre.replace("Familia ", "")}</span>
                                    <span className="text-emerald-400 font-mono font-bold mt-0.5 block">{item.co2Total} kg</span>
                                  </div>

                                  {/* Pillar bar */}
                                  <div 
                                    className={`w-full max-w-[14px] rounded-t ${barBg} transition-all duration-500 shadow-sm relative`}
                                    style={{ height: `${percentageHeight * 2.1}px` }}
                                  >
                                    <div className="absolute inset-x-0 top-0 h-0.5 bg-white/25" />
                                  </div>

                                  <span className="hidden sm:inline-block text-[8px] font-mono text-slate-500 mt-2 rotate-45 origin-top-left whitespace-nowrap">
                                    {item.nombre.replace("Familia ", "")}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        )}

                      </div>

                    </div>

                    <div className="flex justify-center gap-6 mt-8 pt-4 border-t border-slate-800 text-[10px] font-mono text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded bg-emerald-500" />
                        <span>Clase A (&lt; 250kg)</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded bg-amber-500" />
                        <span>Clase B (250-450kg)</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded bg-rose-500" />
                        <span>Clase C (&gt; 450kg)</span>
                      </div>
                    </div>

                  </div>
                </div>

              </div>

              {/* Live Database table grid */}
              <div className="bg-slate-850 rounded-2xl border border-slate-800 overflow-hidden shadow-lg">
                <div className="p-6 border-b border-slate-800/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-white font-display">Base de Datos de Hogares (Muestra Completa)</h3>
                    <p className="text-xs text-slate-450 mt-1">Listado detallado de consumos mensuales medidos y huella ecológica calculada para cada vivienda.</p>
                  </div>
                  
                  <div className="relative">
                    <input
                      type="text"
                      id="db-search"
                      placeholder="Buscar hogar o barrio..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full sm:w-64 bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 outline-none focus:border-emerald-500"
                    />
                    <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono text-xs border-collapse">
                    <thead className="bg-slate-900/60 text-slate-400 text-[10px] uppercase border-b border-slate-805">
                      <tr>
                        <th className="py-3.5 px-6 font-bold">ID</th>
                        <th className="py-3.5 px-6 font-sans">Hogar / Propietario</th>
                        <th className="py-3.5 px-6">Barrio</th>
                        <th className="py-3.5 px-6 text-right">Elec. (kWh)</th>
                        <th className="py-3.5 px-6 text-right">Agua (m³)</th>
                        <th className="py-3.5 px-6 text-right">Gas (m³)</th>
                        <th className="py-3.5 px-6 text-right ">Emisiones CO₂ (kg)</th>
                        <th className="py-3.5 px-6 text-center font-sans">Eficiencia</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-[11px] text-slate-300">
                      {sortedAndFilteredMuestra.map((item) => {
                        let badgeStyle = "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
                        if (item.eficiencia === "B") badgeStyle = "bg-amber-500/10 text-amber-400 border border-amber-500/20";
                        if (item.eficiencia === "C") badgeStyle = "bg-rose-500/10 text-rose-450 border border-rose-500/20";

                        return (
                          <tr key={item.id} className="hover:bg-slate-800/30 transition-all">
                            <td className="py-3 px-6 text-slate-500 font-bold">{item.id}</td>
                            <td className="py-3 px-6 font-bold text-slate-100 font-sans">{item.nombre}</td>
                            <td className="py-3 px-6 font-sans text-slate-400">{item.barrio}</td>
                            <td className="py-3 px-6 text-right">{item.elec} kWh</td>
                            <td className="py-3 px-6 text-right">{item.agua} m³</td>
                            <td className="py-3 px-6 text-right">{item.gas} m³</td>
                            <td className="py-3 px-6 text-right font-bold text-white">{item.co2Total.toLocaleString("es-AR")} kg</td>
                            <td className="py-3 px-6 text-center font-sans">
                              <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${badgeStyle}`}>
                                Clase {item.eficiencia}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                      {sortedAndFilteredMuestra.length === 0 && (
                        <tr>
                          <td colSpan={8} className="py-8 text-center text-slate-500 font-sans">
                            No se encontraron registros que coincidan con la búsqueda.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 bg-slate-900 border-t border-slate-800 text-[10px] font-mono text-slate-500 flex flex-col sm:flex-row justify-between gap-2.5 items-center">
                  <span>Mostrando {sortedAndFilteredMuestra.length} de 30 hogares auditados</span>
                  <div className="flex gap-4 font-sans text-[11px]">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" /> A: Eficiente</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500" /> B: Moderado</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500" /> C: Crítico</span>
                  </div>
                </div>

              </div>

            </motion.div>
          )}

          {/* ======================= TAB 2: MITIGATION PLAN ======================= */}
          {activeTab === "mitigacion" && (
            <motion.div
              key="mitigacion-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8"
            >
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Column Left: Actions Checklist */}
                <div className="lg:col-span-1 bg-slate-850 p-6 rounded-2xl border border-slate-800 space-y-5">
                  <div>
                    <h3 className="text-base font-bold text-white font-display flex items-center gap-2">
                      <SlidersHorizontal className="w-5 h-5 text-emerald-400" />
                      Plan de Acción Recomendado
                    </h3>
                    <p className="text-xs text-slate-450 mt-1">Conmute las medidas ecológicas para medir el impacto financiero y de mitigación consolidado de la muestra total.</p>
                  </div>

                  <div className="space-y-3 pt-2">
                    
                    {/* Item 1 */}
                    <label className="flex items-start gap-3 p-3.5 bg-slate-900/60 hover:bg-slate-800/40 rounded-xl border border-slate-800 cursor-pointer group transition-all">
                      <input
                        type="checkbox"
                        checked={mitigationLed}
                        onChange={(e) => setMitigationLed(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-emerald-500 rounded cursor-pointer"
                      />
                      <div className="flex-grow">
                        <div className="text-xs font-bold text-slate-200 flex justify-between">
                          <span>Iluminación LED Integral</span>
                          <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.2 rounded font-mono font-bold">-15% Elec</span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-1">Reemplazo de focos incandescentes por bombillas LED de bajo consumo.</p>
                      </div>
                    </label>

                    {/* Item 2 */}
                    <label className="flex items-start gap-3 p-3.5 bg-slate-900/60 hover:bg-slate-800/40 rounded-xl border border-slate-800 cursor-pointer group transition-all">
                      <input
                        type="checkbox"
                        checked={mitigationWater}
                        onChange={(e) => setMitigationWater(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-emerald-500 rounded cursor-pointer"
                      />
                      <div className="flex-grow">
                        <div className="text-xs font-bold text-slate-200 flex justify-between">
                          <span>Reductores de Caudal</span>
                          <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.2 rounded font-mono font-bold">-20% Agua</span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-1">Instalación de aireadores hídricos en cabezales y canillas residenciales.</p>
                      </div>
                    </label>

                    {/* Item 3 */}
                    <label className="flex items-start gap-3 p-3.5 bg-slate-900/60 hover:bg-slate-800/40 rounded-xl border border-slate-800 cursor-pointer group transition-all">
                      <input
                        type="checkbox"
                        checked={mitigationClima}
                        onChange={(e) => setMitigationClima(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-emerald-500 rounded cursor-pointer"
                      />
                      <div className="flex-grow">
                        <div className="text-xs font-bold text-slate-200 flex justify-between">
                          <span>Termostatos Inteligentes</span>
                          <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.2 rounded font-mono font-bold">-15% Gas</span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-1">Programación horaria inteligente de calderas en invierno.</p>
                      </div>
                    </label>

                    {/* Item 4 */}
                    <label className="flex items-start gap-3 p-3.5 bg-slate-900/60 hover:bg-slate-800/40 rounded-xl border border-slate-800 cursor-pointer group transition-all">
                      <input
                        type="checkbox"
                        checked={mitigationSolar}
                        onChange={(e) => setMitigationSolar(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-emerald-500 rounded cursor-pointer"
                      />
                      <div className="flex-grow">
                        <div className="text-xs font-bold text-slate-200 flex justify-between">
                          <span>Energía Solar Fotovoltaica</span>
                          <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.2 rounded font-mono font-bold">-35% Elec</span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-1">Generación distribuida de 1.5 kW en techos urbanos.</p>
                      </div>
                    </label>

                    {/* Item 5 */}
                    <label className="flex items-start gap-3 p-3.5 bg-slate-900/60 hover:bg-slate-800/40 rounded-xl border border-slate-800 cursor-pointer group transition-all">
                      <input
                        type="checkbox"
                        checked={mitigationAislamiento}
                        onChange={(e) => setMitigationAislamiento(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-emerald-500 rounded cursor-pointer"
                      />
                      <div className="flex-grow">
                        <div className="text-xs font-bold text-slate-200 flex justify-between">
                          <span>ISO Térmico y Burletes</span>
                          <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.2 rounded font-mono font-bold">-10% Gas</span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-1">Sellado calórico contra vientos del sur en aberturas.</p>
                      </div>
                    </label>

                  </div>

                </div>

                {/* Column Right: Comparison charts & equivalencies */}
                <div className="lg:col-span-2 space-y-6">
                  
                  {/* Before vs After KPI values */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    
                    {/* Before */}
                    <div className="bg-slate-850 border border-slate-800 p-5 rounded-2xl shadow-sm text-center">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">CO₂ Mensual Medio Inicial</p>
                      <h4 className="text-2xl font-black text-rose-450 mt-1 font-display">
                        {mitigationMetrics.co2AntesUnitario.toFixed(1)} kg
                      </h4>
                      <span className="inline-block mt-1 text-[9px] font-extrabold bg-rose-500/15 text-rose-450 px-2 py-0.5 rounded uppercase font-mono">
                        Estado Actual
                      </span>
                    </div>

                    {/* After */}
                    <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 p-5 rounded-2xl shadow-md text-center text-white">
                      <p className="text-[10px] font-bold text-emerald-100 uppercase tracking-wider font-mono">CO₂ Post-Mitigación Medio</p>
                      <h4 className="text-2xl font-black mt-1 font-display">
                        {mitigationMetrics.co2DespuesUnitario.toFixed(1)} kg
                      </h4>
                      <span className="inline-block mt-1 text-[9px] font-extrabold bg-white/20 text-white px-2 py-0.5 rounded uppercase font-mono">
                        - {mitigationMetrics.porcAhorro.toFixed(1)}% Reducción
                      </span>
                    </div>

                    {/* Financial Savings */}
                    <div className="bg-slate-850 border border-slate-800 p-5 rounded-2xl shadow-sm text-center">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Ahorro Mensual Medio / Hogar</p>
                      <h4 className="text-2xl font-black text-emerald-400 mt-1 font-display">
                        $ {mitigationMetrics.ahorroPesosAcumulado.toLocaleString("es-AR", { maximumFractionDigits: 0 })} ARS
                      </h4>
                      <span className="inline-block mt-1 text-[9px] font-extrabold bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded uppercase font-mono">
                        Menos Costo Familiar
                      </span>
                    </div>

                  </div>

                  {/* Mitigation Chart Comparing Before vs After (SVG styled) */}
                  <div className="bg-slate-850 p-6 rounded-3xl border border-slate-800">
                    <h3 className="text-sm font-bold text-white font-display mb-1">Impacto de Mitigación por Recurso Comunitario</h3>
                    <p className="text-xs text-slate-450 mb-6">Comparativa mensual acumulativa expresada en kg de CO₂ equivalentes.</p>
                    
                    {/* SVG Side-by-Side Dual-Bar Chart */}
                    <div className="h-56 w-full border-b border-slate-800 relative flex items-end justify-around px-2 sm:px-12 mt-4">
                      
                      <div className="absolute inset-x-0 top-1/3 h-px bg-slate-800/50 border-dashed" />
                      <div className="absolute inset-x-0 top-2/3 h-px bg-slate-800/50 border-dashed" />

                      {/* Electricidad Pair */}
                      <div className="flex flex-col items-center">
                        <div className="flex items-end gap-2 h-36">
                          {/* Antes */}
                          <div 
                            className="w-7 sm:w-10 rounded-t bg-rose-500/80 transition-all duration-500" 
                            style={{ height: `${Math.max(10, (mitigationMetrics.co2ElecAntes / 6000) * 100)}px` }}
                          />
                          {/* Despues */}
                          <div 
                            className="w-7 sm:w-10 rounded-t bg-emerald-500 transition-all duration-500" 
                            style={{ height: `${Math.max(10, (mitigationMetrics.co2ElecDespues / 6000) * 100)}px` }}
                          />
                        </div>
                        <span className="text-[10px] font-mono font-bold text-slate-400 mt-2">Luz (Red)</span>
                      </div>

                      {/* Agua Pair */}
                      <div className="flex flex-col items-center">
                        <div className="flex items-end gap-2 h-36">
                          {/* Antes */}
                          <div 
                            className="w-7 sm:w-10 rounded-t bg-rose-500/80 transition-all duration-500" 
                            style={{ height: `${Math.max(10, (mitigationMetrics.co2AguaAntes / 6000) * 100)}px` }}
                          />
                          {/* Despues */}
                          <div 
                            className="w-7 sm:w-10 rounded-t bg-emerald-500 transition-all duration-500" 
                            style={{ height: `${Math.max(10, (mitigationMetrics.co2AguaDespues / 6000) * 100)}px` }}
                          />
                        </div>
                        <span className="text-[10px] font-mono font-bold text-slate-400 mt-2">Agua Corriente</span>
                      </div>

                      {/* Gas Pair */}
                      <div className="flex flex-col items-center">
                        <div className="flex items-end gap-2 h-36">
                          {/* Antes */}
                          <div 
                            className="w-7 sm:w-10 rounded-t bg-rose-500/80 transition-all duration-500" 
                            style={{ height: `${Math.max(10, (mitigationMetrics.co2GasAntes / 6000) * 100)}px` }}
                          />
                          {/* Despues */}
                          <div 
                            className="w-7 sm:w-10 rounded-t bg-emerald-500 transition-all duration-500" 
                            style={{ height: `${Math.max(10, (mitigationMetrics.co2GasDespues / 6000) * 100)}px` }}
                          />
                        </div>
                        <span className="text-[10px] font-mono font-bold text-slate-400 mt-2">Gas Natural</span>
                      </div>

                    </div>

                    <div className="flex justify-center gap-6 mt-6 pt-4 border-t border-slate-800 text-[10px] font-mono text-slate-400">
                      <div className="flex items-center gap-1.5 animate-pulse">
                        <div className="w-3 h-3 rounded bg-rose-500" />
                        <span>Consumo Inicial (Medición)</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded bg-emerald-500" />
                        <span>Mitigación Sostenible Activa</span>
                      </div>
                    </div>

                  </div>

                  {/* Ecological Equivalency Metrics matching layout exactly */}
                  <div className="bg-emerald-950 text-white p-6 rounded-2xl shadow-md grid grid-cols-1 sm:grid-cols-3 gap-6 border border-emerald-900/40">
                    
                    <div className="flex items-center gap-3.5">
                      <div className="p-3 bg-emerald-800/80 text-emerald-250 rounded-xl">
                        <TreePine className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-[10px] text-emerald-350 font-bold uppercase tracking-wider">Árboles Plantados</h4>
                        <p className="text-lg font-black text-white">{mitigationMetrics.arboles} Árboles</p>
                        <p className="text-[9px] text-emerald-400 leading-none">Absorbiendo CO₂/año en Río Cuarto</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5 border-y sm:border-y-0 sm:border-x border-emerald-900/30 py-4 sm:py-0">
                      <div className="p-3 bg-emerald-800/80 text-emerald-250 rounded-xl">
                        <TrendingDown className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-[10px] text-emerald-350 font-bold uppercase tracking-wider">Autos Retirados</h4>
                        <p className="text-lg font-black text-white">{mitigationMetrics.autos} Vehículos</p>
                        <p className="text-[9px] text-emerald-400 leading-none">Fuera de circulación comunal</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5">
                      <div className="p-3 bg-emerald-800/80 text-emerald-250 rounded-xl">
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-[10px] text-emerald-350 font-bold uppercase tracking-wider">Hogares Sostenibles</h4>
                        <p className="text-lg font-black text-white">{mitigationMetrics.efficientCountDespues} / 30 Hogares</p>
                        <p className="text-[9px] text-emerald-400 leading-none">Logran Eficiencia Clase A!</p>
                      </div>
                    </div>

                  </div>

                </div>

              </div>

              {/* Soluciones Físicas Explicadas */}
              <div className="bg-slate-850 p-6 rounded-3xl border border-slate-800">
                <h3 className="text-sm font-bold text-white font-display mb-4 flex items-center gap-2">
                  <Info className="w-5 h-5 text-emerald-400" />
                  Fichas Técnicas de Mitigación en Río Cuarto
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  <div className="p-4 border border-slate-800 rounded-xl bg-slate-900/60">
                    <span className="text-[9px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded uppercase font-mono">Electricidad</span>
                    <h4 className="text-xs font-bold text-slate-100 mt-2 font-display">Tecnología Solar & LED</h4>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                      Río Cuarto cuenta con excelente radiación solar media anual. Instalar paneles y luminarias de alta eficiencia clase A+++ estabiliza la red de la Cooperativa Eléctrica local y reduce significativamente la huella ecológica.
                    </p>
                  </div>

                  <div className="p-4 border border-slate-800 rounded-xl bg-slate-900/60">
                    <span className="text-[9px] font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded uppercase font-mono">Gas Natural</span>
                    <h4 className="text-xs font-bold text-slate-100 mt-2 font-display">Calefacción Eficiente</h4>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                      Los inviernos con vientos del sur en Río Cuarto demandan un alto consumo de gas. El uso de burletes de alta resistencia y termostatos programables reduce el desperdicio calórico en más de un 15% por unidad familiar.
                    </p>
                  </div>

                  <div className="p-4 border border-slate-800 rounded-xl bg-slate-900/60">
                    <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded uppercase font-mono">Agua Corriente</span>
                    <h4 className="text-xs font-bold text-slate-100 mt-2 font-display">Preservación de Cuenca</h4>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                      Cuidar el caudal del Río Chocancharava es crítico. Los reductores de flujo en griferías reducen el volumen de agua de lavado sin perder confort, disminuyendo la energía requerida en las plantas potabilizadoras de EMOS.
                    </p>
                  </div>

                </div>
              </div>

            </motion.div>
          )}

          {/* ======================= TAB 3: PERSONAL SIMULATOR ======================= */}
          {activeTab === "simulador" && (
            <motion.div
              key="simulador-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8"
            >
              
              <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800">
                
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-brand-500/10 text-brand-400 rounded-2xl flex items-center justify-center">
                    <Calculator className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-display">Simulador Interactivo de Huella Personal</h3>
                    <p className="text-xs text-slate-400">Ajuste los consumos estimados de su hogar en Río Cuarto y presencie la optimización ambiental instantánea.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                  
                  {/* Electricity input */}
                  <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">Electricidad Mensual</span>
                      <span className="text-[10px] bg-amber-500/15 text-amber-400 px-2 py-0.5 rounded font-bold font-mono">kWh</span>
                    </div>
                    <input
                      type="number"
                      value={simElec}
                      onChange={(e) => setSimElec(Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white font-bold text-xl outline-none focus:border-emerald-500"
                    />
                    <p className="text-[9.5px] text-slate-500">Factor local de emisión: 0.39 kg CO₂ por cada kWh de red.</p>
                  </div>

                  {/* Water input */}
                  <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">Agua Dulce Mensual</span>
                      <span className="text-[10px] bg-sky-500/15 text-sky-400 px-2 py-0.5 rounded font-bold font-mono">m³</span>
                    </div>
                    <input
                      type="number"
                      value={simAgua}
                      onChange={(e) => setSimAgua(Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white font-bold text-xl outline-none focus:border-emerald-500"
                    />
                    <p className="text-[9.5px] text-slate-500">Bombeo y salubridad EMOS: 0.20 kg CO₂ por cada m³.</p>
                  </div>

                  {/* Gas input */}
                  <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">Gas Natural Mensual</span>
                      <span className="text-[10px] bg-rose-500/15 text-rose-400 px-2 py-0.5 rounded font-bold font-mono">m³</span>
                    </div>
                    <input
                      type="number"
                      value={simGas}
                      onChange={(e) => setSimGas(Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white font-bold text-xl outline-none focus:border-emerald-500"
                    />
                    <p className="text-[9.5px] text-slate-500">Combustión en calefactores: 1.95 kg CO₂ por cada m³.</p>
                  </div>

                </div>

                {/* Calculation outcomes panel */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mt-8 pt-8 border-t border-slate-800 text-center sm:text-left">
                  
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-mono font-bold">Huella de Carbono Original</p>
                    <p className="text-2xl font-black text-white mt-1 font-display">
                      {simulationResults.co2.toFixed(1)} <span className="text-sm text-slate-500">kg CO₂</span>
                    </p>
                  </div>

                  <div className="border-y sm:border-y-0 sm:border-x border-slate-800 py-4 sm:py-0 sm:px-4">
                    <p className="text-[10px] text-slate-400 uppercase font-mono font-bold">Meta con Prácticas (-10%)</p>
                    <p className="text-2xl font-black text-emerald-450 mt-1 font-display">
                      {simulationResults.co2Red.toFixed(1)} <span className="text-sm text-emerald-600">kg</span>
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-mono font-bold">Ahorro Financiero Estimado</p>
                    <p className="text-2xl font-black text-emerald-400 mt-1 font-display">
                      $ {simulationResults.ahorroCosto.toLocaleString("es-AR", { maximumFractionDigits: 0 })} <span className="text-xs text-slate-500">ARS/m</span>
                    </p>
                  </div>

                  <div className="border-t sm:border-t-0 sm:border-l border-slate-800 pt-4 sm:pt-0 sm:pl-4 flex flex-col items-center sm:items-start">
                    <p className="text-[10px] text-slate-400 uppercase font-mono font-bold mb-1.5">Eficiencia Energética (Río IV)</p>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-black border ${simulationResults.badgeStyle}`}>
                      Clase {simulationResults.categoria}
                    </span>
                  </div>

                </div>

              </div>

              {/* Consejos Prácticos */}
              <div className="bg-slate-850 rounded-2xl p-6 border border-slate-800">
                <h3 className="text-sm font-bold text-white font-display mb-4">Recomendaciones de Acción Doméstica</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-[11px] text-slate-455 leading-relaxed">
                  
                  <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-slate-700 transition duration-300">
                    <p className="text-lg mb-2">🌡️</p>
                    <h4 className="font-bold text-slate-200 mb-1 text-xs font-display">Climatización Inteligente</h4>
                    <p>Fijar el aire acondicionado en 24°C en verano y calefacción a 18°C en invierno en la zona de Río Cuarto ayuda a recortar hasta un 20% de factura.</p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-slate-700 transition duration-300">
                    <p className="text-lg mb-2">🔌</p>
                    <h4 className="font-bold text-slate-200 mb-1 text-xs font-display">Evitar Consumo Vampiro</h4>
                    <p>Desenchufar electrodomésticos en modo stand-by (televisores, cargadores). Esto representa hasta el 8% de tu factura eléctrica mensual.</p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-slate-700 transition duration-300">
                    <p className="text-lg mb-2">🚿</p>
                    <h4 className="font-bold text-slate-200 mb-1 text-xs font-display">Carga Completa</h4>
                    <p>Utilizar el lavarropas siempre a carga completa y con programas de lavado en agua fría para optimizar los m³ y el consumo eléctrico.</p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-slate-700 transition duration-300">
                    <p className="text-lg mb-2">☀️</p>
                    <h4 className="font-bold text-slate-200 mb-1 text-xs font-display">Iluminación Natural</h4>
                    <p>Maximizar el uso de luz solar durante el día. Orientar escritorios y espacios de ocio cerca de las aberturas para evitar encender focos artificiales.</p>
                  </div>

                </div>
              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </main>

      {/* Footer copyright */}
      <footer className="bg-slate-950 text-slate-500 py-8 border-t border-slate-800 mt-12 text-xs text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white text-sm">Huella Verde Comunal</span>
            <span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-mono text-[9px]">v3.0</span>
            <span>Río Cuarto, Córdoba</span>
          </div>
          <p>© 2026 Proyecto Huella Verde Río Cuarto. Diseñado de forma interdisciplinaria para la gestión pedagógica.</p>
        </div>
      </footer>

    </div>
  );
}
