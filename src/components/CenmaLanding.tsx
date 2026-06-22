import React, { useState } from "react";
import { 
  ArrowLeft, 
  BookOpen, 
  Cpu, 
  FileText, 
  Palette, 
  Code, 
  CheckCircle, 
  Users, 
  HelpCircle,
  TrendingDown,
  Sparkles,
  Zap,
  Globe,
  Award,
  BookMarked,
  Layers,
  Heart,
  ChevronRight,
  Calculator,
  ArrowRight,
  Video,
  Play
} from "lucide-react";
import CenmaLogo from "./CenmaLogo";
import AgecLogo from "./AgecLogo";
import HuellaVerdeLogo from "./HuellaVerdeLogo";
import HuellaVerdeAvatar from "./HuellaVerdeAvatar";

// @ts-ignore
import video1 from "../video1.mp4";
// @ts-ignore
import video2 from "../video2.mp4";

interface CenmaLandingProps {
  onBack: () => void;
}

export default function CenmaLanding({ onBack }: CenmaLandingProps) {
  // Active course tab state
  const [activeCourseId, setActiveCourseId] = useState<string>("excel");

  const COURSES = [
    {
      id: "excel",
      title: "Curso de Excel",
      subtitle: "Recolección y cálculo de la huella de carbono",
      desc: "Los alumnos del curso de Excel fueron los encargados de desarrollar la base empírica del proyecto. A partir de datos reales de facturas de servicios públicos y hábitos de transporte familiar, diseñaron una potente planilla integrada que calcula las equivalencias directas de consumo a kilogramos de dióxido de carbono (CO₂). Esto proveyó gráficas cuantitativas que rigen el simulador del sitio.",
      icon: Calculator,
      color: "from-emerald-500 to-teal-600",
      bgSoft: "bg-emerald-50 text-emerald-800 border-emerald-100",
      badgeColor: "bg-emerald-100 text-emerald-800",
      bulletTitle: "Aporte clave al proyecto",
      bullets: [
        "Planilla de cálculo parametrizada para huella de carbono.",
        "Fórmulas especializadas de conversión de consumos familiares directos a kg de CO₂.",
        "Generación de gráficos interactivos y análisis estadísticos de consumo.",
        "Procesamiento preliminar, filtrado y organización formal de los datos brutos."
      ]
    },
    {
      id: "ai",
      title: "Introducción a la Inteligencia Artificial",
      subtitle: "Análisis inteligente y generación de propuestas",
      desc: "El curso de Introducción a la Inteligencia Artificial tomó los resultados cuantitativos estructurados por el curso de Excel para someterlos a análisis inteligentes. El alumnado diseñó sofisticados prompts de rol que interactúan con tecnologías avanzadas de IA generativa (ChatGPT, Gemini y Claude) para producir diagnósticos vecinales adaptados de bajo costo energético.",
      icon: Cpu,
      color: "from-blue-500 to-indigo-600",
      bgSoft: "bg-blue-50 text-blue-800 border-blue-100",
      badgeColor: "bg-blue-100 text-blue-800",
      bulletTitle: "Aporte clave al proyecto",
      bullets: [
        "Desarrollo de diagnósticos sustentables hiper-personalizados con IA.",
        "Análisis comparativo técnico entre distintos Large Language Models (LLMs).",
        "Propuestas inteligentes automatizadas para disminuir las emisiones de CO₂.",
        "Inserción práctica de la IA solucionando problemas vecinales reales de Río Cuarto.",
        "Estímulo del razonamiento crítico sobre la veracidad y sesgo de la IA."
      ]
    },
    {
      id: "ofimatica",
      title: "Curso de Ofimática I",
      subtitle: "Organización y documentación profesional",
      desc: "Los estudiantes del curso de Ofimática I organizaron, formalizaron y estructuraron la documentación del proyecto. Redactaron informes y reportes técnicos unificados que documentan los hallazgos de cada grupo de trabajo e integraron los análisis cuantitativos con descripciones claras dirigidas a los evaluadores de la Feria de Ciencias.",
      icon: FileText,
      color: "from-amber-500 to-orange-650",
      bgSoft: "bg-amber-50 text-amber-800 border-amber-100",
      badgeColor: "bg-amber-100 text-amber-800",
      bulletTitle: "Aporte clave al proyecto",
      bullets: [
        "Elaboración exhaustiva del informe técnico formal del proyecto.",
        "Estructuración jerárquica de la información recabada por los cursos hermanos.",
        "Diseño de presentaciones dinámicas para exposiciones orales en PowerPoint.",
        "Fortalecimiento de la comunicación escrita, redacción corporativa y síntesis visual."
      ]
    },
    {
      id: "diseno",
      title: "Curso de Diseño Gráfico",
      subtitle: "Comunicación visual y concientización ambiental",
      desc: "El curso de Diseño Gráfico aportó la impronta creativa, dándole identidad al proyecto. Crearon una serie de infografías informativas y recursos vectoriales limpios utilizando herramientas de edición modernas y asistentes de IA creativos. Transformaron las tablas de datos de Excel en llamados de atención atractivos para la concientización ciudadana.",
      icon: Palette,
      color: "from-purple-500 to-pink-600",
      bgSoft: "bg-purple-50 text-purple-800 border-purple-100",
      badgeColor: "bg-purple-100 text-purple-800",
      bulletTitle: "Aporte clave al proyecto",
      bullets: [
        "Creación de infografías intuitivas que simplifican el entendimiento de la huella de carbono.",
        "Estructuración de kits de diseño para campañas en redes sociales comunitarias.",
        "Generación y retoque de assets visuales e ilustraciones vectoriales ecológicas.",
        "Dirección artística general de la cartelería ambiental escolar."
      ]
    },
    {
      id: "web",
      title: "Diseño de Páginas Web",
      subtitle: "Desarrollo del sitio web del proyecto",
      desc: "Los alumnos del curso de Diseño de Páginas Web lideraron la digitalización total. Se encargaron de diseñar la arquitectura de la información y codificar el sitio web adaptándolo para dispositivos móviles. Lograron unificar de forma interactiva todo el proyecto 'Huella Verde Digital' para permitir simular datos online, educar a familias y garantizar un alcance interactivo ilimitado.",
      icon: Code,
      color: "from-brand-500 to-emerald-600",
      bgSoft: "bg-emerald-50 text-emerald-800 border-emerald-100",
      badgeColor: "bg-emerald-100 text-emerald-800",
      bulletTitle: "Aporte clave al proyecto",
      bullets: [
        "Diseño Web Responsivo enfocado en accesibilidad móvil y de escritorio.",
        "Maquetado e integración de contenidos elaborados por todos los cursos del CENMA.",
        "Implementación directa de algoritmos interactivos (Calculador local y Simulador de ahorros).",
        "Garantizar el acceso público permanente al proyecto en Internet."
      ]
    }
  ];

  const activeCourse = COURSES.find(c => c.id === activeCourseId) || COURSES[0];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 pb-20 animate-fade-in">
      {/* CENMA Institutional Top Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-brand-950 text-white relative overflow-hidden py-10 border-b border-brand-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/30 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          
          {/* Back button */}
          <button 
            onClick={onBack}
            className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all cursor-pointer border border-white/10"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Volver a App Interactiva</span>
          </button>

          {/* Institutional Stamp Info */}
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-mono font-bold tracking-widest text-slate-300 uppercase">CENMA N.º 73 • Río Cuarto • Año 2026</span>
          </div>

        </div>
      </div>

      {/* Main Hero Header */}
      <div className="max-w-7xl mx-auto px-6 pt-12">
        <div className="bg-white rounded-3xl p-6 md:p-10 border border-slate-200/80 shadow-md relative overflow-hidden mb-12">
          
          {/* Top subtle organic decoration */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 relative z-10">
            {/* Integrated Logo Trio Badge */}
            <div className="flex flex-wrap justify-center items-center gap-4 bg-slate-50 p-4 rounded-3xl border border-slate-100 shadow-sm shrink-0">
              <CenmaLogo className="w-20 h-20 sm:w-24 sm:h-24" />
              <div className="h-12 w-px bg-slate-200 hidden sm:block" />
              <AgecLogo className="w-20 h-20 sm:w-24 sm:h-24" />
              <div className="h-12 w-px bg-slate-200 hidden sm:block" />
              <HuellaVerdeLogo className="w-20 h-20 sm:w-24 sm:h-24" />
            </div>

            {/* School Hero Text */}
            <div className="space-y-4 text-center lg:text-left flex-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-800 rounded-full text-xs font-semibold uppercase tracking-wider border border-blue-105">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Proyecto Institucional Integrado</span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight text-slate-900 leading-tight">
                Huella Verde Digital
              </h1>
              
              <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-3xl">
                Una innovadora propuesta interdisciplinaria desarrollada por el <strong>Área No Formal del CENMA N.º 73 (Río Cuarto)</strong>, orientada a la aplicación práctica de herramientas de gestión digital, planillas cuantitativas y modelos de Inteligencia Artificial para promover la conciencia sustentable local y el uso responsable de recursos.
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500 font-mono pt-1">
                <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-emerald-500" /> 5 Cursos Coop.</span>
                <span className="flex items-center gap-1.5"><Award className="w-4 h-4 text-brand-500" /> Feria de Ciencias 2026</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-blue-500" /> Datos de Consumo Reales</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Course Content Explorer */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Navigation Sidebar of Courses (Left) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-slate-400" />
              Cursos del Área No Formal
            </h3>

            <div className="space-y-2">
              {COURSES.map((course) => {
                const Icon = course.icon;
                const isActive = activeCourseId === course.id;
                return (
                  <button
                    key={course.id}
                    onClick={() => setActiveCourseId(course.id)}
                    className={`w-full text-left p-4 rounded-xl border flex items-center gap-3.5 transition-all outline-none cursor-pointer group ${
                      isActive 
                        ? `bg-gradient-to-r ${course.color} text-white border-transparent shadow-lg shadow-brand-950/5 font-semibold` 
                        : "bg-slate-50 hover:bg-slate-100/80 text-slate-700 border-slate-200/60"
                    }`}
                  >
                    <div className={`p-2 rounded-lg shrink-0 transition-all ${
                      isActive ? "bg-white/15 text-white" : "bg-white text-slate-600 shadow-xs border border-slate-100"
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-mono uppercase tracking-wide opacity-75 hidden">ÁREA NO FORMAL</div>
                      <h4 className="text-xs md:text-sm truncate leading-snug">{course.title}</h4>
                      <p className={`text-[10px] truncate ${isActive ? "text-white/80" : "text-slate-400"}`}>
                        {course.subtitle}
                      </p>
                    </div>
                    <ChevronRight className={`w-3.5 h-3.5 opacity-60 transition-transform ${isActive ? "translate-x-0.5" : "group-hover:translate-x-0.5"}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Supportive Mascot Banner */}
          <div className="bg-gradient-to-br from-emerald-950 to-slate-900 text-white rounded-2xl p-5 border border-slate-800 shadow-md">
            <div className="flex flex-col items-center text-center">
              <HuellaVerdeAvatar 
                className="w-24 h-24 mb-2 shrink-0" 
                speechBubbleText="¡Hola! Soy Huellita. Te invito a explorar qué diseñó cada curso para construirme e implementar este portal digital en su totalidad. ¡Un gran esfuerzo colaborativo!" 
                bubblePosition="top" 
                animateWaving={true} 
              />
              <p className="text-[11px] text-slate-400 italic mt-3">
                «Conocer nuestra huella es el primer paso para reducirla y construir un futuro más sostenible».
              </p>
            </div>
          </div>
        </div>

        {/* Course Detailed View Area (Right) */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Colored Banner Accent */}
            <div className={`h-2.5 bg-gradient-to-r ${activeCourse.color}`} />

            <div className="p-6 md:p-8 space-y-6">
              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <div className={`inline-flex items-center text-[10px] font-mono uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full mb-2 ${activeCourse.badgeColor}`}>
                    Curso Colaborador
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black font-display text-slate-900">
                    {activeCourse.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-brand-600 font-medium font-mono mt-1">
                    {activeCourse.subtitle}
                  </p>
                </div>
                
                {/* Graphic Icon circle representing the craft */}
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${activeCourse.color} text-white flex items-center justify-center shadow-md shadow-brand-950/5 shrink-0`}>
                  <activeCourse.icon className="w-7 h-7" />
                </div>
              </div>

              {/* Description */}
              <div className="space-y-4">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">Descripción del trabajo</h4>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {activeCourse.desc}
                </p>
              </div>

              {/* Specific contributions list */}
              <div className={`p-5 rounded-xl border border-dashed ${activeCourse.bgSoft} space-y-4`}>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider opacity-80 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  {activeCourse.bulletTitle}
                </h4>
                
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-1">
                  {activeCourse.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0 mt-2" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Institutional quote/stamp card */}
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200/50 text-[11px] text-slate-500">
                <BookMarked className="w-10 h-10 text-slate-400 shrink-0" />
                <div>
                  Este curso cumple con la currícula no formal adaptada para el desarrollo integral del alumno adulto, combinando competencias informáticas inmediatas con compromiso ecológico municipal.
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Gallery / Interactive Video presentation Section */}
      <div className="max-w-7xl mx-auto px-6 mt-16 sm:mt-24">
        <div className="border-b border-slate-100 pb-4 mb-8">
          <h3 className="text-2xl font-display font-medium text-slate-900">
            Registros y Presentación en Aula
          </h3>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Producciones audiovisuales del proyecto "Huella Verde Digital" del CENMA N.º 73.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold text-emerald-600 uppercase tracking-widest block">
              Video 1: Concientización Ecológica - Huellita
            </span>
            <div className="rounded-2xl overflow-hidden bg-black border border-slate-200 shadow-lg aspect-video flex">
              <video 
                src={video1} 
                controls 
                className="w-full h-full object-contain"
                preload="metadata"
              />
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest block">
              Video 2: Compromiso y Mensaje de Huellita
            </span>
            <div className="rounded-2xl overflow-hidden bg-black border border-slate-200 shadow-lg aspect-video flex">
              <video 
                src={video2} 
                controls 
                className="w-full h-full object-contain"
                preload="metadata"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Synthesis Section: Un Proyecto, Cinco Cursos, Un Mismo Objetivo */}
      <div className="max-w-7xl mx-auto px-6 mt-16">
        <div className="bg-gradient-to-br from-white to-emerald-50/20 rounded-3xl p-6 md:p-10 border border-emerald-100 shadow-md">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-8">
            <span className="text-xs text-brand-700 uppercase tracking-widest font-mono font-bold">Sinergia Académica</span>
            <h2 className="text-2xl sm:text-3xl font-display font-medium text-slate-900">
              Un proyecto, cinco cursos, un mismo objetivo
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              El proyecto "Huella Verde Digital" demuestra cómo distintas áreas de formación pueden trabajar de manera colaborativa para abordar una problemática de gran importancia como el cuidado del medio ambiente.
            </p>
          </div>

          {/* Interactive grid of values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1 */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-slate-900 font-display">Integración Dinámica</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                La articulación unifica el análisis estadístico de <strong>Excel</strong>, la documentación formal de <strong>Ofimática</strong>, la potencia predictiva de la <strong>IA</strong>, el arte de <strong>Diseño Gráfico</strong> y los servidores de <strong>Diseño Web</strong>.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Cpu className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-slate-900 font-display">Pensamiento Crítico e IA</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Nuestros alumnos no solo consumen tecnología, sino que la cuestionan y calibran. Elaboran prompts, comparan diagnósticos y eligen las mejores ideas para su aplicación comunal real.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-slate-900 font-display">Desarrollo Sostenible Real</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Formamos ciudadanos críticos y técnicamente capaces. La labor colaborativa dota al egresado de un portafolio pragmático, listo para la inserción laboral y el desarrollo de Río Cuarto.
              </p>
            </div>

          </div>

          {/* Call to action at bottom */}
          <div className="mt-8 pt-8 border-t border-slate-150 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 bg-slate-50 p-2 rounded-xl border border-slate-150">
                <CenmaLogo className="w-10 h-10" />
                <AgecLogo className="w-10 h-10" />
              </div>
              <div className="text-left font-display">
                <div className="text-xs text-slate-400 font-mono">AUTORES DEL PORTAL</div>
                <div className="text-sm font-bold text-slate-900">Área No Formal - CENMA N.º 73 • AGEC</div>
              </div>
            </div>

            <button 
              onClick={onBack}
              className="px-6 py-2.5 rounded-full bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-md shadow-brand-500/10 hover:scale-102"
            >
              <span>Probar Simulador e Impacto</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
