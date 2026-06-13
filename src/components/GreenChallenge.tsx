import React, { useState } from "react";
import { CHALLENGE_QUESTIONS } from "../data";
import { QuestionOption } from "../types";
import { 
  Plus, 
  RotateCcw, 
  Award, 
  CheckCircle2, 
  ChevronRight, 
  Lightbulb, 
  Droplet, 
  Car, 
  Trash2, 
  Zap,
  Sparkles,
  HelpCircle,
  Leaf
} from "lucide-react";
import HuellaVerdeAvatar from "./HuellaVerdeAvatar";

export default function GreenChallenge() {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, QuestionOption>>({});
  const [showResults, setShowResults] = useState<boolean>(false);

  // Pick category icon
  const getCategoryIcon = (category: string, cls: string = "w-5 h-5") => {
    switch (category) {
      case "transporte":
        return <Car className={cls} />;
      case "reciclaje":
        return <Trash2 className={cls} />;
      case "iluminacion":
        return <Lightbulb className={cls} />;
      case "agua":
        return <Droplet className={cls} />;
      case "energia":
        return <Zap className={cls} />;
      default:
        return <HelpCircle className={cls} />;
    }
  };

  const handleSelectOption = (option: QuestionOption) => {
    const currentQuestion = CHALLENGE_QUESTIONS[currentIdx];
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: option
    }));

    // Auto advance after a slight block to feel fluid but deliberate
    setTimeout(() => {
      if (currentIdx < CHALLENGE_QUESTIONS.length - 1) {
        setCurrentIdx((prev) => prev + 1);
      } else {
        setShowResults(true);
      }
    }, 350);
  };

  const prevQuestion = () => {
    if (currentIdx > 0) {
      setCurrentIdx((prev) => prev - 1);
    }
  };

  const resetQuiz = () => {
    setCurrentIdx(0);
    setSelectedAnswers({});
    setShowResults(false);
  };

  // Calculations
  const totalScore = CHALLENGE_QUESTIONS.reduce((sum, q) => {
    return sum + (selectedAnswers[q.id]?.points || 0);
  }, 0);
  const averageScore = Math.round(totalScore / CHALLENGE_QUESTIONS.length);

  // Badge determination
  let badgeName = "Eco Inicial 🌱";
  let badgeDescription = "Estás dando tus primeros pasos ecológicos. Con cambios pequeños y guiados, pronto verás una gran diferencia.";
  let badgeDetails = "Insignia de Bronce";
  let badgeColor = "bg-rose-50 text-rose-700 border-rose-200";
  let badgeIconColor = "text-rose-500 bg-rose-100";
  let feedbackColor = "text-rose-700 bg-rose-50 border-rose-200";
  let scoreClass = "text-rose-600 bg-rose-50 border-rose-100";
  let scoreLabel = "Alto impacto ambiental";

  if (averageScore >= 80) {
    badgeName = "Eco Experto 🏆";
    badgeDescription = "¡Increíble compromiso! Eres un modelo de vida sustentable que lidera el cambio medioambiental en tu comunidad.";
    badgeDetails = "Insignia de Oro";
    badgeColor = "bg-emerald-50 text-emerald-800 border-emerald-200";
    badgeIconColor = "text-emerald-500 bg-emerald-100";
    feedbackColor = "text-emerald-700 bg-emerald-50 border-emerald-200";
    scoreClass = "text-emerald-600 bg-emerald-50 border-emerald-100";
    scoreLabel = "Excelente";
  } else if (averageScore >= 45) {
    badgeName = "Eco Consciente 🌿";
    badgeDescription = "¡Buen trabajo en tu rutina! Tienes una base ambiental sólida y hábitos saludables, aunque aún hay espacio para maximizar el ahorro.";
    badgeDetails = "Insignia de Plata";
    badgeColor = "bg-amber-50 text-amber-800 border-amber-200";
    badgeIconColor = "text-amber-500 bg-amber-100";
    feedbackColor = "text-amber-700 bg-amber-50 border-amber-200";
    scoreClass = "text-amber-600 bg-amber-50 border-amber-100";
    scoreLabel = "Puede mejorar";
  }

  let mascotMessage = "¡Buen comienzo! Cada paso cuenta en este viaje sustentable. Revisá mis consejos y empecemos hoy mismo.";
  if (averageScore >= 80) {
    mascotMessage = "¡Asombroso! Tu compromiso ecológico es insuperable. Río Cuarto florece gracias a personas como vos. ¡Seguí así!";
  } else if (averageScore >= 45) {
    mascotMessage = "¡Muy buen trabajo! Tenés hábitos muy fuertes. Con mínimos de ajuste podemos neutralizar tu huella.";
  }

  const currentQuestion = CHALLENGE_QUESTIONS[currentIdx];
  const progressPercent = Math.round(((currentIdx + 1) / CHALLENGE_QUESTIONS.length) * 100);

  return (
    <div className="bg-gradient-to-br from-emerald-900 via-emerald-950 to-slate-950 rounded-3xl p-6 lg:p-8 text-white relative overflow-hidden shadow-xl" id="calculator-section">
      {/* Background decorations */}
      <div className="absolute right-0 top-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-10 bottom-0 w-60 h-60 bg-teal-500/15 rounded-full blur-2xl pointer-events-none" />
      
      {!showResults ? (
        // Quiz View
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-emerald-900">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-800/60 rounded-full text-xs text-brand-300 font-medium border border-emerald-700/60 mb-2">
                <Sparkles className="w-3 h-3 text-yellow-400" />
                <span>Desafío Verde Interactivo</span>
              </div>
              <h2 className="text-2xl lg:text-3xl font-display font-medium text-white">
                Calcula tu Huella Verde
              </h2>
            </div>
            
            {/* Steps tracker */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-emerald-300">
                Pregunta {currentIdx + 1} de {CHALLENGE_QUESTIONS.length}
              </span>
              <div className="w-24 bg-emerald-950 h-2 rounded-full overflow-hidden border border-emerald-800">
                <div 
                  className="bg-brand-400 h-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Question Box */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 bg-emerald-800/80 text-brand-300 rounded-xl border border-emerald-750/50">
                {getCategoryIcon(currentQuestion.category, "w-6 h-6")}
              </div>
              <span className="text-sm font-semibold tracking-wider text-emerald-400 uppercase font-mono">
                {currentQuestion.category}
              </span>
            </div>
            <h3 className="text-xl lg:text-2xl font-semibold leading-snug text-slate-100 max-w-3xl">
              {currentQuestion.title}
            </h3>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedAnswers[currentQuestion.id]?.text === option.text;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(option)}
                  className={`p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex items-start gap-4 hover:scale-[1.01] outline-none ${
                    isSelected
                      ? "bg-emerald-500/20 border-brand-400 text-white shadow-lg shadow-brand-500/10"
                      : "bg-emerald-950/40 border-emerald-850 hover:bg-emerald-900/40 hover:border-emerald-700 text-slate-300"
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold font-mono transition-colors shrink-0 mt-0.5 ${
                    isSelected
                      ? "bg-brand-500 border-brand-400 text-emerald-950"
                      : "border-emerald-700 text-emerald-400"
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-sm font-medium leading-relaxed">
                    {option.text}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Nav Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-emerald-900/60">
            <button
              onClick={prevQuestion}
              disabled={currentIdx === 0}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
                currentIdx === 0
                  ? "text-slate-600 cursor-not-allowed opacity-50"
                  : "text-emerald-300 hover:bg-emerald-900/50 hover:text-white"
              }`}
            >
              ← Pregunta Anterior
            </button>
            <div className="text-slate-500 text-xs flex items-center gap-1">
              <Leaf className="w-3.5 h-3.5 text-brand-400" />
              <span>Evalúa tu potencial ecológico</span>
            </div>
          </div>
        </div>
      ) : (
        // Results & Insignia View !!
        <div className="relative z-10">
          <div className="text-center mb-8">
            <h2 className="text-2xl lg:text-3xl font-display font-medium text-white mb-2">
              ¡Tu Diagnóstico Huella Verde está listo!
            </h2>
            <p className="text-slate-400 text-sm max-w-xl mx-auto">
              Analizamos tus hábitos domésticos y de consumo diario para calcular tu nivel de impacto planetario.
            </p>
          </div>

          {/* Results Bento Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Score & Badge Card (Left) */}
            <div className="lg:col-span-5 bg-emerald-950/50 border border-emerald-850 p-6 rounded-2xl flex flex-col justify-between text-center relative overflow-hidden">
              <div className="relative z-10">
                <div className="mb-4">
                  <span className="text-slate-400 text-xs font-medium uppercase tracking-widest font-mono">
                    Puntaje Ecológico
                  </span>
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <span className="text-5xl lg:text-6xl font-black font-display tracking-tight text-white">
                      {averageScore}
                    </span>
                    <span className="text-xl text-slate-500 font-bold">/100</span>
                  </div>
                  <div className={`mt-2.5 inline-block text-[11px] font-bold px-3 py-1 rounded-full border ${scoreClass}`}>
                    {scoreLabel}
                  </div>
                </div>

                {/* Badge Insignia Showcase with our gorgeous animated Mascot! */}
                <div className={`mt-6 p-5 rounded-2xl border flex flex-col items-center justify-center ${badgeColor}`}>
                  <div className="mb-2 w-full flex justify-center">
                    <HuellaVerdeAvatar 
                      className="w-32 h-32 md:w-36 md:h-36" 
                      speechBubbleText={mascotMessage} 
                      bubblePosition="top" 
                      animateWaving={true} 
                    />
                  </div>
                  <div className="text-xs font-mono uppercase tracking-wider opacity-70 mb-1 font-semibold">{badgeDetails}</div>
                  <h4 className="text-lg font-bold font-display leading-tight">{badgeName}</h4>
                  <p className="text-xs leading-relaxed mt-2 opacity-90 text-center max-w-xs">
                    {badgeDescription}
                  </p>
                </div>
              </div>

              <button
                onClick={resetQuiz}
                className="mt-6 w-full py-3 bg-emerald-900/50 hover:bg-emerald-900 text-emerald-300 hover:text-white rounded-xl border border-emerald-800 transition-all font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> Recalcular mi Huella
              </button>
            </div>

            {/* Custom Targeted Tips (Right) */}
            <div className="lg:col-span-7 bg-emerald-950/30 border border-emerald-900/80 p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <h3 className="text-base font-semibold font-display text-emerald-400 flex items-center gap-2 mb-4 pb-3 border-b border-emerald-900">
                  <CheckCircle2 className="w-5 h-5 text-brand-400" />
                  Eco-Consejos Personalizados para tí:
                </h3>

                <div className="space-y-4 max-h-[340px] overflow-y-auto pr-1">
                  {CHALLENGE_QUESTIONS.map((q) => {
                    const ans = selectedAnswers[q.id];
                    if (!ans) return null;
                    const isOptimal = ans.points >= 85;

                    return (
                      <div key={q.id} className="p-3.5 bg-emerald-950/70 rounded-xl border border-emerald-900/40 flex items-start gap-3">
                        <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${isOptimal ? "bg-emerald-950 text-brand-400 border border-emerald-850" : "bg-emerald-950 text-amber-400 border border-emerald-850"}`}>
                          {getCategoryIcon(q.category, "w-4 h-4")}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs text-slate-400 font-extrabold capitalize font-mono">
                              {q.category}
                            </span>
                            <span className="text-[10px] bg-slate-800 text-slate-300 font-mono font-medium px-1.5 py-0.2 rounded">
                              {ans.points} pts
                            </span>
                          </div>
                          <p className="text-slate-200 text-xs font-semibold italic mb-1.5">
                            Tu hábito: "{ans.text}"
                          </p>
                          <p className="text-slate-400 text-xs leading-relaxed">
                            {ans.tip}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* CTA footer for ODS action */}
              <div className="mt-6 p-3 bg-emerald-900/15 rounded-xl border border-brand-500/10 flex items-center justify-between gap-4 text-xs">
                <span className="text-emerald-300/80">Compartiendo tu puntuación inspiras a otros a reforestar su estilo de vida.</span>
                <span className="font-mono text-brand-400 font-bold shrink-0">Huella Verde v1.0</span>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
