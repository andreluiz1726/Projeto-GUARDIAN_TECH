import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MapPin, 
  Calendar, 
  Heart, 
  Users, 
  ShieldAlert, 
  Check, 
  Info,
  LogOut,
  Map,
  Sparkles,
  ArrowRight,
  User
} from "lucide-react";
import Logo from "./components/Logo";
import LoginModal from "./components/LoginModal";
import SearchCaregiverModal from "./components/SearchCaregiverModal";
import TrackPetModal from "./components/TrackPetModal";
import RateCaregiverModal from "./components/RateCaregiverModal";
import DashboardSuggestions from "./components/DashboardSuggestions";
import { MOCK_PETS, CORE_BENEFITS } from "./data";
import { ScreenSuggestion } from "./types";

export default function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [loginInitialMode, setLoginInitialMode] = useState<"login" | "register">("login");
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);
  const [loggedInUserType, setLoggedInUserType] = useState<string | null>(null);
  const [loggedInUserAvatar, setLoggedInUserAvatar] = useState<string | null>(null);
  const [selectedPetId, setSelectedPetId] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const [chosenScreen, setChosenScreen] = useState<string | null>(null);
  const [isSearchCaregiverOpen, setIsSearchCaregiverOpen] = useState(false);
  const [isTrackPetOpen, setIsTrackPetOpen] = useState(false);
  const [isRateCaregiverOpen, setIsRateCaregiverOpen] = useState(false);

  const openLogin = () => {
    setLoginInitialMode("login");
    setIsLoginOpen(true);
  };

  const openRegister = () => {
    setLoginInitialMode("register");
    setIsLoginOpen(true);
  };

  // Simple feedback message system on click
  const triggerFeedback = (message: string) => {
    setFeedbackMsg(message);
    setTimeout(() => {
      setFeedbackMsg(null);
    }, 4500);
  };

  const handleApplyCare = (petName: string, ownerName: string) => {
    if (!loggedInUser) {
      openLogin();
      triggerFeedback(`Para se candidatar a cuidar de ${petName}, por favor realize o Login simulado primeiro!`);
      return;
    }
    triggerFeedback(`✅ Sucesso! Como ${loggedInUser}, você se candidatou para cuidar de ${petName}. O tutor ${ownerName} receberá sua geolocalização.`);
  };

  const handleSelectSuggestion = (suggestion: ScreenSuggestion) => {
    setChosenScreen(suggestion.title);
    triggerFeedback(`💡 Excelente escolha! Você escolheu "${suggestion.title}" como próxima tela. Peça para eu implementá-la no chat quando quiser!`);
  };

  return (
    <div className="min-h-screen bg-elegant-dark bg-grid-pattern text-white font-sans antialiased selection:bg-cyan-600 selection:text-white relative overflow-hidden" id="main-root-container">
      {/* Scanline layer for sci-fi look */}
      <div className="absolute inset-0 scanline pointer-events-none opacity-20 z-40" />

      {/* Cyberpunk laser coordinates grid HUD on corners */}
      <div className="absolute top-4 left-4 font-mono text-[7px] text-cyan-500/30 tracking-widest uppercase select-none pointer-events-none hidden lg:block">SYS_STATUS: ACTIVE // PORT_3000</div>
      <div className="absolute bottom-4 right-4 font-mono text-[7px] text-cyan-500/30 tracking-widest uppercase select-none pointer-events-none hidden lg:block">COORDINATES_LOCK: 25.4284_S_49.2733_W</div>

      {/* Background Decorative Glow Panels matching Elegant Dark theme */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-cyan-950/20 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-blue-950/20 blur-[110px] pointer-events-none" />

      {/* Floating Dynamic System Warning or Feedback */}
      <AnimatePresence>
        {feedbackMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md px-5 py-3.5 bg-zinc-950/95 border-2 border-cyan-500/40 text-zinc-100 shadow-2xl shadow-cyan-500/10 rounded-2xl flex items-start gap-3.5"
            id="system-notification"
          >
            <div className="p-1.5 rounded-xl bg-cyan-600 text-white mt-0.5 flex-shrink-0 animate-pulse">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="flex-grow">
              <p className="text-[10px] font-extrabold uppercase font-mono tracking-widest text-cyan-400">// SYS_INTELLIGENCE: FEEDBACK</p>
              <p className="text-xs font-semibold mt-0.5 text-zinc-200">{feedbackMsg}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Header / Navigation */}
      <nav className="relative z-10 border-b border-cyan-950/30 bg-zinc-950/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Logo size="md" />

          <div className="flex items-center gap-4">
            {/* Simulation Badge */}
            <span className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-zinc-950 border border-cyan-500/20 rounded-xl text-[9px] font-mono tracking-widest uppercase text-cyan-400 select-none">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              CONECTADO AO SATÉLITE MeuPet-PR01
            </span>

            {loggedInUser ? (
              <div className="flex items-center gap-3.5" id="user-profile-badge">
                <div className="flex items-center gap-2">
                  {loggedInUserAvatar ? (
                    loggedInUserAvatar.startsWith("data:") ? (
                      <img src={loggedInUserAvatar} alt={loggedInUser} className="w-8 h-8 rounded-full border border-cyan-500/30 object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-8 h-8 rounded-xl bg-cyan-600/10 border border-cyan-500/20 flex items-center justify-center text-lg select-none">
                        {loggedInUserAvatar}
                      </div>
                    )
                  ) : (
                    <div className="w-8 h-8 rounded-xl bg-cyan-600/10 border border-cyan-500/20 flex items-center justify-center text-zinc-400">
                      <User className="w-4 h-4 text-xs" />
                    </div>
                  )}
                  <span className="text-xs text-zinc-400 hidden sm:inline font-mono">
                    ID: <strong className="text-cyan-400 uppercase">{loggedInUser}</strong>
                    {loggedInUserType && (
                      <span className="ml-1.5 text-[8px] px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 font-mono tracking-wider uppercase font-bold border border-cyan-550/15">
                        {loggedInUserType === "owner" ? "TUTOR_CORE" : "CUIDADOR_PR"}
                      </span>
                    )}
                  </span>
                </div>
                {loggedInUserType === "owner" && (
                  <button
                    onClick={() => {
                      setIsSearchCaregiverOpen(true);
                      triggerFeedback("Iniciando busca inteligente de cuidadores...");
                    }}
                    className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-550 hover:to-blue-500 hover:scale-[1.02] active:scale-95 text-white border border-cyan-400/25 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-lg shadow-cyan-500/5 font-display tracking-wider"
                    id="search-caregiver-button"
                  >
                    <Users className="w-3.5 h-3.5" />
                    <span>BUSCAR CUIDADOR</span>
                  </button>
                )}
                <button
                  onClick={() => {
                    setLoggedInUser(null);
                    setLoggedInUserType(null);
                    setLoggedInUserAvatar(null);
                    triggerFeedback("Desconectado do modo de teste.");
                  }}
                  className="px-3.5 py-2 bg-red-950/40 hover:bg-red-950/80 text-red-400 border border-red-900/40 rounded-xl text-xs font-extrabold transition-colors flex items-center gap-1.5 cursor-pointer font-mono tracking-wider"
                  id="logout-button"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">OFFLINE</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={openLogin}
                  className="px-4 py-2 text-zinc-400 hover:text-white hover:bg-zinc-900/60 transition-colors rounded-xl text-xs font-bold cursor-pointer font-mono uppercase tracking-widest"
                  id="header-login-btn"
                >
                  Entrar
                </button>
                <button
                  onClick={openRegister}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white border border-cyan-400/25 rounded-xl text-xs font-bold font-display tracking-wider transition-all shadow-lg shadow-cyan-500/10 cursor-pointer"
                  id="header-register-btn"
                >
                  CADASTRAR-SE
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Welcome Container */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-20 flex flex-col gap-16">
        
        {/* Core Jumbotron Panel */}
        <section className="text-center max-w-3xl mx-auto flex flex-col items-center animate-fade-in" id="hero-welcome">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            {/* Elegant Rotated Logo from Design Mock - Futuristic cyber styled background wrapper */}
            <div className="mb-10 relative group">
              <div className="w-28 h-28 bg-zinc-950 border-2 border-cyan-500/50 rounded-[2.2rem] flex items-center justify-center shadow-2xl shadow-cyan-500/15 rotate-12 transition-all duration-500 hover:rotate-6 hover:scale-105 hover:border-cyan-400">
                <svg
                  viewBox="0 0 100 100"
                  className="w-[82%] h-[82%] -rotate-12"
                >
                  <g transform="translate(0, -1)">
                    {/* 1. Outer cyan glow outline */}
                    <path 
                      d="M 32,64 C 32,77 40,84 50,84 C 60,84 68,77 68,64 C 68,56 58,51 50,56 C 42,51 32,56 32,64 Z" 
                      fill="none" 
                      stroke="#06b6d4" 
                      strokeWidth="11" 
                      strokeLinejoin="round" 
                      strokeLinecap="round"
                    />
                    <ellipse cx="23" cy="51" rx="8" ry="11" transform="rotate(-25 23 51)" fill="none" stroke="#2563eb" strokeWidth="8" />
                    <ellipse cx="38" cy="37" rx="10" ry="14" transform="rotate(-11 38 37)" fill="none" stroke="#06b6d4" strokeWidth="8" />
                    <ellipse cx="62" cy="37" rx="10" ry="14" transform="rotate(11 62 37)" fill="none" stroke="#06b6d4" strokeWidth="8" />
                    <ellipse cx="77" cy="51" rx="8" ry="11" transform="rotate(25 77 51)" fill="none" stroke="#2563eb" strokeWidth="8" />

                    {/* 2. Cybernetic core bright filled points */}
                    <path 
                      d="M 32,64 C 32,77 40,84 50,84 C 65,84 68,77 68,64 C 68,56 58,51 50,56 C 42,51 32,56 32,64 Z" 
                      fill="#0c0e17" 
                    />
                    <circle cx="50" cy="68" r="8" fill="#06b6d4" />
                    <circle cx="23" cy="51" r="3" fill="#2563eb" />
                    <circle cx="38" cy="37" r="4" fill="#06b6d4" />
                    <circle cx="62" cy="37" r="4" fill="#06b6d4" />
                    <circle cx="77" cy="51" r="3" fill="#2563eb" />
                  </g>
                </svg>
              </div>
              <div className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-cyan-400 rounded-full border-4 border-[#080914] animate-ping"></div>
              <div className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-cyan-400 rounded-full border-4 border-[#080914]"></div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-xs font-semibold tracking-widest uppercase text-cyan-400 mb-6 font-mono">
              ⚡ SATELLITE RANGING: ONLINE v4.0
            </span>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-medium tracking-tight text-zinc-100 mb-6 leading-tight select-none uppercase">
              GUARDIAN <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 cyber-glow-cyan">TECH</span>
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl text-zinc-400 font-sans font-medium tracking-wide max-w-xl text-center leading-relaxed px-4">
              A mais avançada rede satelital para acompanhamento em tempo real, monitoramento de saúde e contratação de cuidadores parceiros certificados.
            </p>
          </motion.div>

          {/* Core Interactive Onboarding buttons */}
          <motion.div
            className={`mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full ${loggedInUser && loggedInUserType === "owner" ? "max-w-3xl" : "max-w-md"}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {loggedInUser && loggedInUserType === "owner" ? (
              <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center font-display">
                <button
                  onClick={() => {
                    setIsSearchCaregiverOpen(true);
                    triggerFeedback("Abrindo busca inteligente de cuidadores...");
                  }}
                  className="w-full sm:w-auto px-6 py-4.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-extrabold rounded-2xl text-base transition-all hover:scale-[1.02] shadow-xl hover:shadow-cyan-500/25 flex items-center justify-center gap-2.5 cursor-pointer border border-cyan-400/30 tracking-wider"
                  id="cta-buscar-cuidador-hero"
                >
                  <Users className="w-5 h-5 text-white animate-pulse" />
                  <span>BUSCAR CUIDADOR SMART</span>
                </button>
                <button
                  onClick={() => {
                    setIsTrackPetOpen(true);
                    triggerFeedback("Acessando painel eletrônico de rastreamento em tempo real...");
                  }}
                  className="w-full sm:w-auto px-6 py-4.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold rounded-2xl text-base transition-all hover:scale-[1.02] shadow-xl hover:shadow-emerald-500/25 flex items-center justify-center gap-2.5 cursor-pointer border border-emerald-400/30 tracking-wider"
                  id="cta-acompanhe-pet-hero"
                >
                  <span className="text-xl animate-bounce">📡</span>
                  <span>PAINEL DE RASTREAMENTO</span>
                </button>
                <button
                  onClick={() => {
                    setIsRateCaregiverOpen(true);
                    triggerFeedback("Abrindo formulário de avaliação do cuidador...");
                  }}
                  className="w-full sm:w-auto px-6 py-4.5 bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-white font-extrabold rounded-2xl text-base transition-all hover:scale-[1.02] shadow-xl hover:shadow-amber-500/25 flex items-center justify-center gap-2.5 cursor-pointer border border-amber-400/30 tracking-wider"
                  id="cta-avaliar-cuidador-hero"
                >
                  <span className="text-xl">⭐</span>
                  <span>AVALIAR PARCEIRO</span>
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => {
                    const element = document.getElementById("mock-pets-showcase");
                    element?.scrollIntoView({ behavior: "smooth" });
                    triggerFeedback("Deslize para ver os pets fictícios cadastrados próximo de você!");
                  }}
                  className="w-full sm:w-auto px-8 py-4.5 bg-zinc-950 border-2 border-cyan-500/50 hover:border-cyan-400 text-cyan-400 hover:text-white font-display font-bold rounded-2xl text-base transition-all hover:scale-[1.02] shadow-xl shadow-cyan-500/5 flex items-center justify-center gap-3.5 cursor-pointer"
                  id="cta-explore"
                >
                  <span>MONITORAR DISPOSITIVOS PET</span>
                  <ArrowRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Prompt login link below - AS REQUESTED */}
                <button
                  onClick={() => setIsLoginOpen(true)}
                  className="w-full sm:w-auto px-6 py-4.5 bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-800 text-zinc-300 font-medium rounded-2xl text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  id="cta-login-trigger"
                >
                  <span>Já tenho conta: </span>
                  <span className="text-blue-400 hover:underline">Ir para Tela de Login</span>
                </button>
              </>
            )}
          </motion.div>
        </section>


        {/* Benefits Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6" id="benefits-section">
          {CORE_BENEFITS.map((benefit, idx) => (
            <motion.div
              key={benefit.id}
              className="p-6 rounded-2xl border border-cyan-500/20 bg-zinc-950/70 backdrop-blur-md hover:border-cyan-400/40 shadow-xs shadow-cyan-500/5 transition-all group"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              id={`benefit-${benefit.id}`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono tracking-widest text-[#06b6d4] uppercase font-bold">// TELEMETRY_METRIC</span>
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-lg">
                  {benefit.metric}
                </span>
              </div>
              <h3 className="text-lg font-display font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">{benefit.title}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">{benefit.description}</p>
            </motion.div>
          ))}
        </section>

        {/* Interactive Simulated Pets Database */}
        <section className="space-y-6 pt-6 border-t border-cyan-950/30 w-full" id="mock-pets-showcase">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan-950 border border-cyan-500/30 text-cyan-400 rounded-lg text-[9px] font-mono uppercase tracking-widest mb-2 font-bold select-none">
                📊 SAT_DATA: CADASTROS_ATIVOS // REG_PR
              </div>
              <h2 className="text-3xl font-display font-semibold tracking-tight text-white flex items-center gap-2">
                Dispositivos de Rastreamento Próximos
              </h2>
              <p className="text-xs text-zinc-400 mt-1 font-sans">
                Selecione um colar de geolocalização ativo sob monitoramento. Dados simulados integrados à rede local.
              </p>
            </div>

            <div className="flex gap-2">
              <span className="px-3.5 py-1.5 bg-cyan-500/10 text-cyan-400 rounded-xl text-xs font-mono font-bold border border-cyan-500/20 animate-pulse">
                ● MATRIX_RESONANCE: SUCESSO
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MOCK_PETS.map((pet) => {
              const isSelected = selectedPetId === pet.id;
              
              return (
                <div
                  key={pet.id}
                  onClick={() => setSelectedPetId(isSelected ? null : pet.id)}
                  className={`relative overflow-hidden rounded-2xl border p-5 transition-all text-left group cursor-pointer h-full flex flex-col justify-between
                    ${isSelected ? "border-cyan-400 ring-2 ring-cyan-500/50 bg-zinc-950 shadow-xl shadow-cyan-500/15" : "border-zinc-900 bg-zinc-950/50 hover:border-cyan-500/20 hover:bg-zinc-90 w-full"}`}
                  id={`pet-card-${pet.id}`}
                >
                  <div>
                    {/* Header card info */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="text-4xl bg-zinc-900 w-12 h-12 rounded-xl flex items-center justify-center border border-zinc-800 select-none shadow-inner group-hover:border-cyan-500/40 transition-colors">
                        {pet.image}
                      </div>

                      <div className="text-right">
                        <span className="text-[9px] font-mono text-cyan-500/60 block uppercase font-bold tracking-widest">// VIRTUAL_RANGE</span>
                        <span className="inline-flex items-center gap-1 text-xs font-mono font-extrabold text-cyan-400 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                          {pet.distance}
                        </span>
                      </div>
                    </div>

                    {/* Pet Title & Owner status */}
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-display font-bold text-lg text-white group-hover:text-cyan-400 transition-colors">{pet.name}</h3>
                        <span className="text-xs text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-2 py-0.5 rounded-md font-mono font-bold">{pet.rating} ★</span>
                      </div>
                      <p className="text-xs text-zinc-400 font-semibold">{pet.type}</p>
                      
                      <div className="pt-2 flex items-center gap-2 text-xs text-zinc-400 font-mono">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                        <span>TUTOR: {pet.ownerName.toUpperCase()}</span>
                      </div>
                      <p className="text-xs text-cyan-500/70 italic mt-0.5">"{pet.ownerStatus}"</p>
                    </div>

                    {/* Needs / Requirements */}
                    <div className="mt-4 pt-3.5 border-t border-cyan-950/40">
                      <span className="text-[8px] uppercase font-mono tracking-widest text-cyan-500 block mb-2 font-bold">// SYS_REQUIREMENTS:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {pet.needs.map((need, idx) => (
                          <span key={idx} className="text-[10px] font-mono font-bold bg-zinc-900 border border-cyan-500/10 px-2.5 py-1 rounded-md text-zinc-300">
                            {need}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-3.5">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleApplyCare(pet.name, pet.ownerName);
                      }}
                      className="w-full py-2.5 bg-cyan-550/10 hover:bg-gradient-to-r hover:from-cyan-600 hover:to-blue-600 text-cyan-400 hover:text-white border border-cyan-500/25 font-display font-extrabold rounded-xl text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md shadow-cyan-500/5 hover:border-cyan-450 tracking-wider"
                      id={`apply-care-${pet.id}`}
                    >
                      <Heart className="w-3.5 h-3.5 text-current fill-transparent hover:fill-current animate-pulse" />
                      <span>CUIDAR COMO CUIDADOR_SMART</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* PROPOSE SUCCEEDING SCREENS ACCORDING TO PROMPT */}
        <section id="suggestions">
          <DashboardSuggestions onSelectSuggestion={handleSelectSuggestion} />
        </section>

      </main>

      {/* Footer Details (Aesthetic, minimalist, matches requested palette) */}
      <footer className="border-t border-cyan-950/40 bg-zinc-950/80 mt-20 py-12 relative z-10 text-center sm:text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          
          <div className="space-y-3.5">
            <Logo size="sm" />
            <p className="text-xs text-zinc-500 leading-relaxed max-w-xs font-sans">
              Segurança e telemetria avançada de ponta a ponta na contratação e acompanhamento de cuidadores locais certificados.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-display font-bold text-white uppercase tracking-widest mb-3 text-cyan-500">// AMBIENTE_INFO</h4>
            <ul className="space-y-2 text-xs text-zinc-500 font-mono">
              <li>STATUS_SYS: <span className="text-emerald-400 font-bold">OPERATIONAL</span></li>
              <li>RED_INTEGRITY: <span className="text-cyan-400">100% SECURE</span></li>
              <li>ENGINE_SRC: TypeScript 5.8 / Vite</li>
              <li>PORT_INGRESS: Node.js 3000</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-display font-bold text-white uppercase tracking-widest mb-3 text-cyan-500">// TELEMETRY_MODULES</h4>
            <ul className="space-y-2 text-xs text-zinc-500 font-mono">
              <li>- SATELLITE TRACING</li>
              <li>- MeuPetPay v2 SECURE</li>
              <li>- BIOMETRIC HEALTH</li>
              <li>- INCIDENT TELEGRAM</li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-cyan-950/10 border border-cyan-500/20">
            <h4 className="text-xs font-display font-bold text-cyan-400 uppercase tracking-widest mb-2">// INTEL_ASSISTANT</h4>
            <p className="text-[11px] text-zinc-400 leading-relaxed font-sans font-medium">
              A arquitetura cibernética do GUARDIAN TECH utiliza redes de geolocalização refinadas por satélite para manter seu companheiro seguro e integrado.
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-8 border-t border-cyan-950/30 text-center flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-mono">
          <p>© 2026 GUARDIAN TECH SATELLITE CORP. SOFTWARE SOB LICENÇA DEMONSTRATIVA PROJETADA EM REACT.</p>
          <div className="flex gap-4">
            <a href="#termos" onClick={(e) => { e.preventDefault(); triggerFeedback("Licenciado sob termos de uso de demonstração tecnológica Apache-2.0."); }} className="hover:text-cyan-400 transition-colors">Termos</a>
            <a href="#privacidade" onClick={(e) => { e.preventDefault(); triggerFeedback("Os dados do colar são salvos em Sandbox Local (localStorage). Sem vazamento de dados."); }} className="hover:text-cyan-400 transition-colors">Privacidade</a>
          </div>
        </div>
      </footer>

      {/* Embedded Simulated Login Modal */}
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        initialMode={loginInitialMode}
        onLoginSuccess={(userName, userType, avatar) => {
          setLoggedInUser(userName);
          setLoggedInUserType(userType || "caregiver");
          setLoggedInUserAvatar(avatar || null);
          const typeLabel = userType === "owner" ? "Tutor" : "Cuidador";
          triggerFeedback(`👋 Excelente! Seja bem-vindo ao GUARDIAN TECH, ${userName}! Agora você está autenticado no modo de testes como ${typeLabel}.`);
        }}
      />

      {/* Embedded Simulated Search Caregiver Modal */}
      <SearchCaregiverModal
        isOpen={isSearchCaregiverOpen}
        onClose={() => setIsSearchCaregiverOpen(false)}
        ownerName={loggedInUser}
        onTriggerFeedback={triggerFeedback}
        onGoToTracking={() => {
          setIsSearchCaregiverOpen(false);
          setIsTrackPetOpen(true);
          triggerFeedback("📡 Redirecionando você diretamente para o Painel de Acompanhamento do seu Pet!");
        }}
      />

      {/* Embedded Simulated Track Pet Modal */}
      <TrackPetModal
        isOpen={isTrackPetOpen}
        onClose={() => setIsTrackPetOpen(false)}
        ownerName={loggedInUser}
        onTriggerFeedback={triggerFeedback}
      />

      {/* Embedded Simulated Rate Caregiver Modal */}
      <RateCaregiverModal
        isOpen={isRateCaregiverOpen}
        onClose={() => setIsRateCaregiverOpen(false)}
        ownerName={loggedInUser}
        onTriggerFeedback={triggerFeedback}
      />
    </div>
  );
}
