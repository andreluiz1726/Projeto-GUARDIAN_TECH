import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Search, 
  Star, 
  MapPin, 
  ShieldCheck, 
  Check, 
  Calendar, 
  Sparkles, 
  MessageCircle,
  Clock,
  Compass,
  ArrowRight,
  ChevronRight,
  Navigation,
  Loader2,
  Users,
  CreditCard
} from "lucide-react";

interface SearchCaregiverModalProps {
  isOpen: boolean;
  onClose: () => void;
  ownerName: string | null;
  onTriggerFeedback: (msg: string) => void;
  onGoToTracking?: () => void;
}

interface Caregiver {
  id: string;
  name: string;
  avatar: string;
  rating: string;
  reviews: number;
  specialty: string;
  bio: string;
  distance: string;
  price: string;
  phone: string;
  isCustom?: boolean;
}

interface PetItem {
  id: string;
  name: string;
  species: string;
  image: string;
}

interface MapCity {
  id: string;
  name: string;
  uf: string;
  x: number; // custom SVG grid x coordinate
  y: number; // custom SVG grid y coordinate
  activePetsCount: number;
}

export default function SearchCaregiverModal({ 
  isOpen, 
  onClose, 
  ownerName, 
  onTriggerFeedback,
  onGoToTracking
}: SearchCaregiverModalProps) {
  // Modal Workflow Steps: "search" | "list" | "date" | "success" | "payment" | "payment_success"
  const [simulatedStep, setSimulatedStep] = useState<"search" | "list" | "date" | "success" | "payment" | "payment_success">("search");
  
  // Custom states for fields
  const [myPets, setMyPets] = useState<PetItem[]>([]);
  const [selectedPetId, setSelectedPetId] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("");
  const [startTime, setStartTime] = useState<string>("09:00");
  const [endDate, setEndDate] = useState<string>("");
  const [endTime, setEndTime] = useState<string>("18:00");
  const [selectedCity, setSelectedCity] = useState<string>("Curitiba, PR");
  
  // Payment States
  const [paymentMethod, setPaymentMethod] = useState<"credit" | "debit" | "pix">("credit");
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  
  // Map and loaders states
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isSearchingSpinner, setIsSearchingSpinner] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [caregivers, setCaregivers] = useState<Caregiver[]>([]);
  
  // Simulated booking details
  const [submittingId, setSubmittingId] = useState<string | null>(null);
  const [successCaregiver, setSuccessCaregiver] = useState<Caregiver | null>(null);
  const [activeCarerForBooking, setActiveCarerForBooking] = useState<Caregiver | null>(null);

  // Futuristic Holographic Map Style and Synthesizer States
  const [mapStyle, setMapStyle] = useState<"cyan" | "amber" | "crimson">("cyan");

  const playSynthBeep = (type: "radar" | "click" | "success" | "sonar" | "neon") => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      if (type === "click") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(1000, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1500, audioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.08);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.08);
      } else if (type === "sonar") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(880, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.4);
        gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.4);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.4);
      } else if (type === "neon") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(150, audioCtx.currentTime);
        osc.frequency.linearRampToValueAtTime(600, audioCtx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.25);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.25);
      } else if (type === "radar") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(1200, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.15);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.15);
      } else if (type === "success") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(600, audioCtx.currentTime);
        osc.frequency.setValueAtTime(1200, audioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.2);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.2);
      }
    } catch (e) {
      // AudioContext is either blocked or not supported
    }
  };

  // Styled cities list for vector interactive map
  const CITIES_LIST: MapCity[] = [
    { id: "c-1", name: "Curitiba", uf: "PR", x: 180, y: 320, activePetsCount: 42 },
    { id: "c-2", name: "São Paulo", uf: "SP", x: 310, y: 190, activePetsCount: 154 },
    { id: "c-3", name: "Rio de Janeiro", uf: "RJ", x: 440, y: 160, activePetsCount: 98 },
    { id: "c-4", name: "Toledo", uf: "PR", x: 100, y: 280, activePetsCount: 19 },
    { id: "c-5", name: "Pinhais", uf: "PR", x: 210, y: 310, activePetsCount: 12 },
    { id: "c-6", name: "Florianópolis", uf: "SC", x: 230, y: 400, activePetsCount: 37 }
  ];

  // Initialize and load dynamic data
  useEffect(() => {
    if (isOpen) {
      // 1. Initialise Dates
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const formattedTomorrow = tomorrow.toISOString().split("T")[0];

      const dayAfter = new Date();
      dayAfter.setDate(dayAfter.getDate() + 3);
      const formattedDayAfter = dayAfter.toISOString().split("T")[0];

      setStartDate(formattedTomorrow);
      setEndDate(formattedDayAfter);

      // 2. Load my registered pets
      const loadedPets: PetItem[] = [];
      try {
        const storedPetsStr = localStorage.getItem("my_pet_custom_registered_pets");
        if (storedPetsStr) {
          const parsed = JSON.parse(storedPetsStr);
          parsed.forEach((p: any) => {
            loadedPets.push({
              id: p.id || `custom-pet-${Math.random()}`,
              name: p.name || "Pet Amigo",
              species: p.species || "Cão / Gato",
              image: p.image || "🐶"
            });
          });
        }
      } catch (e) {
        console.error("Erro ao carregar pets de passeio:", e);
      }

      // Add default presets to ensure beautiful options are always available
      const presetPets: PetItem[] = [
        { id: "preset-1", name: "Pipoca", species: "Golden Retriever 🐶", image: "🐶" },
        { id: "preset-2", name: "Frajola", species: "Gato Persa 🐱", image: "🐱" },
        { id: "preset-3", name: "Amendoim", species: "Hamster Fofo 🐹", image: "🐹" }
      ];

      const merged = loadedPets.length > 0 ? [...loadedPets, ...presetPets] : presetPets;
      setMyPets(merged);
      setSelectedPetId(merged[0]?.id || "preset-1");

      // 3. Load caregivers list
      const staticList: Caregiver[] = [
        {
          id: "cg-1",
          name: "Marieta Souza",
          avatar: "👩‍🦱",
          rating: "5.0",
          reviews: 48,
          specialty: "Hospedagem & Gatos",
          bio: "Amor e segurança para seu gatinho ou cão de pequeno porte! Trabalho em casa e tenho um apartamento super seguro e adaptado.",
          distance: "0.8 km de você",
          price: "R$ 45/dia",
          phone: "(41) 98877-6655"
        },
        {
          id: "cg-2",
          name: "Henrique Silva",
          avatar: "👨‍🦰",
          rating: "4.9",
          reviews: 32,
          specialty: "Passeios & Gasto de Energia",
          bio: "Especialista em cães enérgicos! Ofereço rotinas intensas de passeios ao ar livre e recreação educativa no seu próprio condomínio.",
          distance: "1.5 km de você",
          price: "R$ 35/hora",
          phone: "(41) 97766-5544"
        },
        {
          id: "cg-3",
          name: "Bianca Costa",
          avatar: "👩‍⚕️",
          rating: "5.0",
          reviews: 57,
          specialty: "Medicamento & Casos Especiais",
          bio: "Técnica em veterinária. Experiência em aplicar remédios controlados, insulinoterapia, curativos e cuidados pós-operatórios carinhosos.",
          distance: "2.1 km de você",
          price: "R$ 60/dia",
          phone: "(41) 96655-4433"
        },
        {
          id: "cg-4",
          name: "Roberto Santos",
          avatar: "🧔",
          rating: "4.8",
          reviews: 19,
          specialty: "Adestramento & Grandes Portes",
          bio: "Pacotes completos de dog sitting unindo disciplina com rotinas saudáveis. Paciência de sobra com pets gigantes e reativos.",
          distance: "3.2 km de você",
          price: "R$ 50/dia",
          phone: "(41) 95544-3322"
        },
        {
          id: "cg-5",
          name: "Luciana Ramos",
          avatar: "👩",
          rating: "4.9",
          reviews: 24,
          specialty: "Hospedagem & Pequenos Animais",
          bio: "Seu pet receberá acompanhamento e monitoramento 24h com muito carinho e conforto. Quintal grande gramado e seguro totalmente adaptado.",
          distance: "1.1 km de você",
          price: "R$ 40/dia",
          phone: "(41) 94433-2211"
        },
        {
          id: "cg-6",
          name: "Marcos Oliveira",
          avatar: "👨",
          rating: "5.0",
          reviews: 15,
          specialty: "Passeios & Recreação Diária",
          bio: "Passeador certificado. Especializado em manter rotinas de caminhada ativa, brincadeiras com bolinha e socialização enriquecedora de cães.",
          distance: "0.5 km de você",
          price: "R$ 48/dia",
          phone: "(41) 93322-1100"
        }
      ];

      // Retrieve registered caregivers from local database
      try {
        const storedStr = localStorage.getItem("my_pet_registered_users");
        if (storedStr) {
          const stored = JSON.parse(storedStr);
          const mappedStored = stored.map((cg: any, index: number) => ({
            id: `cg-custom-${index}-${Date.now()}`,
            name: cg.name,
            avatar: "🐶",
            rating: "5.0",
            reviews: 1,
            specialty: cg.specialty || "Pet Sitter Geral",
            bio: `Cuidador cadastrado recentemente no GUARDIAN TECH! Atendimento afetuoso e seguro no seu próprio bairro de residência.`,
            distance: "Próximo a você em " + (selectedCity || "sua cidade"),
            price: "R$ 40/dia",
            phone: "(41) 99900-8811",
            isCustom: true
          }));
          setCaregivers([...staticList, ...mappedStored]);
        } else {
          setCaregivers(staticList);
        }
      } catch (e) {
        setCaregivers(staticList);
      }

      // Reset Wizard
      setSimulatedStep("search");
      setActiveCarerForBooking(null);
      setSuccessCaregiver(null);
      setSearchQuery("");
      setSelectedCategory("Todos");
      setIsMapOpen(false);
      setIsSearchingSpinner(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Selected pet visual indicator helper
  const currentSelectedPet = myPets.find(p => p.id === selectedPetId);

  // Filter caregiver matching city and specialty category
  const filteredCaregivers = caregivers.filter((cg) => {
    const matchesSearch = 
      cg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cg.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cg.bio.toLowerCase().includes(searchQuery.toLowerCase());

    if (selectedCategory === "Todos") return matchesSearch;
    if (selectedCategory === "Gatos") return matchesSearch && cg.specialty.toLowerCase().includes("gato");
    if (selectedCategory === "Passeio") return matchesSearch && cg.specialty.toLowerCase().includes("passeio");
    if (selectedCategory === "Especiais") return matchesSearch && (cg.specialty.toLowerCase().includes("medicamento") || cg.specialty.toLowerCase().includes("especial"));
    if (selectedCategory === "Grandes") return matchesSearch && cg.specialty.toLowerCase().includes("grande");
    return matchesSearch;
  });

  // Action: Launch Search Criteria Simulation
  const handlePerformSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchingSpinner(true);

    // Dynamic feedback based on selections
    const petLabel = currentSelectedPet ? currentSelectedPet.name : "seu pet";
    onTriggerFeedback(`🔍 Buscando cuidadores certificados em ${selectedCity} para o pet ${petLabel}...`);

    setTimeout(() => {
      setIsSearchingSpinner(false);
      setSimulatedStep("list");
      onTriggerFeedback(`✨ Encontramos os melhores profissionais em ${selectedCity}!`);
    }, 1200);
  };

  // Step 2: Request Booking Clicked
  const handleInitiateBooking = (carer: Caregiver) => {
    setActiveCarerForBooking(carer);
    setSimulatedStep("date");
  };

  // Step 3: Finalize Booking Reservation
  const handleConfirmReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate) return;
    if (!activeCarerForBooking) return;

    setSubmittingId(activeCarerForBooking.id);

    setTimeout(() => {
      setSubmittingId(null);
      setSuccessCaregiver(activeCarerForBooking);
      setSimulatedStep("success");
      onTriggerFeedback(`🎉 Convite de Cuidado enviado com sucesso para ${activeCarerForBooking.name}!`);
    }, 1500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-md"
        />

        {/* Modal content glass container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-850 rounded-[1.8rem] sm:rounded-[2rem] overflow-hidden shadow-2xl flex flex-col max-h-[96vh] sm:max-h-[88vh] md:max-h-[92vh] text-left z-10 animate-fade-in"
        >
          {/* Main Title Header bar */}
          <div className="p-4 sm:p-6 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md flex items-center justify-between flex-shrink-0">
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-blue-400 font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                Dono conectado: {ownerName || "Tutor Especial"}
              </span>
              <h2 className="text-base sm:text-xl font-bold tracking-tight text-white">Buscar Cuidador Parceiro</h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400 hover:text-white transition-all cursor-pointer"
              id="close-search-modal-btn"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* SIMULATED STEP 0: FORM DE BUSQUEDA CON TODOS LOS FILTROS EXIGIDOS */}
          {simulatedStep === "search" && (
            <form onSubmit={handlePerformSearch} className="flex-grow overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-5">
              
              {/* SELECT YOUR PET DROPDOWN CONTAINER */}
              <div className="p-3.5 sm:p-4.5 bg-gradient-to-r from-zinc-900/60 to-zinc-900/20 border border-zinc-850 rounded-2xl space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-1">
                  <label htmlFor="select-pet-dropdown" className="font-bold text-xs text-zinc-300 flex items-center gap-1.5 uppercase tracking-wide">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                    Selecionar Seu Pet *
                  </label>
                  <span className="text-[10px] text-zinc-500">Qual bichinho receberá o carinho?</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                  <div className="sm:col-span-8">
                    <div className="relative">
                      <select
                        id="select-pet-dropdown"
                        value={selectedPetId}
                        onChange={(e) => setSelectedPetId(e.target.value)}
                        className="w-full pl-3 pr-10 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer transition-all font-sans appearance-none"
                      >
                        {myPets.map((pet) => (
                          <option key={pet.id} value={pet.id} className="bg-zinc-950 text-white">
                            {pet.image} {pet.name} ({pet.species})
                          </option>
                        ))}
                      </select>
                      <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400 text-[10px] font-semibold uppercase">
                        ▼
                      </div>
                    </div>
                  </div>

                  {/* Pre-Selected Pet Preview bubble */}
                  {currentSelectedPet && (
                    <div className="sm:col-span-4 p-2 bg-zinc-950/80 border border-zinc-800/80 rounded-xl flex items-center gap-2.5">
                      <span className="text-2xl bg-zinc-900 p-1 rounded-lg border border-zinc-800/50 block leading-none">{currentSelectedPet.image}</span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-white truncate">{currentSelectedPet.name}</p>
                        <p className="text-[9px] text-zinc-500 truncate">{currentSelectedPet.species}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* TWO COLUMN GRID LAYOUT FOR DATE INTERVALS (INITIAL vs FINAL) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* START STEP CARD */}
                <div className="p-3.5 sm:p-4 bg-zinc-900/20 border border-zinc-850 rounded-2xl space-y-3">
                  <span className="block text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold border-b border-cyan-950/30 pb-1.5">
                    📅 START ORBIT SYSTEM TIME
                  </span>
                  
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    <div>
                      <label className="block text-cyan-400 text-[10px] font-mono font-bold mb-1.5 uppercase tracking-widest">// START_DATE_ORBIT *</label>
                      <div className="relative">
                        <Calendar className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-cyan-500 pointer-events-none" />
                        <input
                          type="date"
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                          className="w-full pl-7 pr-1.5 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono"
                          style={{ colorScheme: "dark" }}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-cyan-400 text-[10px] font-mono font-bold mb-1.5 uppercase tracking-widest">// START_CLOCK_ZONE *</label>
                      <div className="relative">
                        <Clock className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-cyan-500 pointer-events-none" />
                        <input
                          type="time"
                          value={startTime}
                          onChange={(e) => setStartTime(e.target.value)}
                          className="w-full pl-7 pr-1.5 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono"
                          style={{ colorScheme: "dark" }}
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* END STEP CARD */}
                <div className="p-3.5 sm:p-4 bg-zinc-950/90 border border-cyan-950/30 rounded-2xl space-y-3">
                  <span className="block text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold border-b border-cyan-950/30 pb-1.5">
                    📅 FINAL ORBIT SYSTEM TIME
                  </span>
                  
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    <div>
                      <label className="block text-cyan-400 text-[10px] font-mono font-bold mb-1.5 uppercase tracking-widest">// END_DATE_ORBIT *</label>
                      <div className="relative">
                        <Calendar className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-cyan-500 pointer-events-none" />
                        <input
                          type="date"
                          value={endDate}
                          onChange={(e) => setEndDate(e.target.value)}
                          className="w-full pl-7 pr-1.5 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono"
                          style={{ colorScheme: "dark" }}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-cyan-400 text-[10px] font-mono font-bold mb-1.5 uppercase tracking-widest">// END_CLOCK_ZONE *</label>
                      <div className="relative">
                        <Clock className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-cyan-500 pointer-events-none" />
                        <input
                          type="time"
                          value={endTime}
                          onChange={(e) => setEndTime(e.target.value)}
                          className="w-full pl-7 pr-1.5 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all font-mono"
                          style={{ colorScheme: "dark" }}
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* INTERACTIVE GEOGRAPHIC VECTOR MAP WITH CITIES */}
              <div className="p-4 sm:p-5 bg-zinc-900/40 border border-zinc-850 rounded-2xl space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-900 pb-3">
                  <div className="space-y-1">
                    <p className="font-bold text-xs text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                      <Navigation className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
                      Cidade de Atendimento *
                    </p>
                    <p className="text-[10px] text-zinc-500">Encontre cuidadores integrados no seu município exato.</p>
                  </div>
                  
                  {/* Selected Town tag */}
                  <div className="px-3 py-1.5 bg-blue-500/10 border border-blue-500/30 rounded-xl flex items-center gap-2 self-start sm:self-auto">
                    <span className="w-2 h-2 rounded-full bg-blue-400" />
                    <span className="text-xs font-bold text-blue-400 font-sans">{selectedCity}</span>
                  </div>
                </div>

                {/* Abrir um mapa trigger / expander */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        setIsMapOpen(!isMapOpen);
                        onTriggerFeedback(isMapOpen ? "Mapa minimizado." : "🗺️ Mapa interativo de cidades parceiras aberto!");
                      }}
                      className="px-4 py-2.5 bg-zinc-950 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-sm w-full sm:w-auto"
                      id="toggle-map-button"
                    >
                      <Compass className={`w-4 h-4 text-blue-400 transition-transform duration-500 ${isMapOpen ? "rotate-90" : ""}`} />
                      <span>{isMapOpen ? "Recolher Mapa Interativo" : "📍 Abrir Mapa de Cidades"}</span>
                    </button>
                    {!isMapOpen && (
                      <p className="hidden md:block text-[10px] text-zinc-500">Selecione clicando no botão para ver os pinos interativos nas proximidades.</p>
                    )}
                  </div>

                  {/* EMBEDDED MAP PANEL */}
                  <AnimatePresence>
                    {isMapOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden bg-[#0a0c14] border border-blue-950/40 rounded-2xl p-4 space-y-4 shadow-xl"
                      >
                        {/* Map Mode Selector Panel */}
                        <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-950/90 p-3.5 rounded-xl border border-zinc-900 shadow-xl">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                            <span className="text-[10px] font-mono tracking-widest uppercase font-extrabold text-zinc-300">// RESOLUÇÃO DE VISUALIZAÇÃO HOLOGRÁFICA:</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            {[
                              { mode: "cyan", label: "TÁTICO GLACIAR", color: "text-cyan-400 hover:bg-cyan-500/10 border-cyan-500/35", activeColor: "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.3)]" },
                              { mode: "amber", label: "RADAR SOLAR", color: "text-amber-400 hover:bg-amber-500/10 border-amber-500/35", activeColor: "bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.3)]" },
                              { mode: "crimson", label: "MATRIZ NEON", color: "text-rose-400 hover:bg-rose-500/10 border-rose-500/35", activeColor: "bg-rose-500/20 border-rose-400 text-rose-300 shadow-[0_0_10px_rgba(244,63,94,0.3)]" }
                            ].map((opt) => (
                              <button
                                key={opt.mode}
                                type="button"
                                onClick={() => {
                                  setMapStyle(opt.mode as any);
                                  playSynthBeep("neon");
                                  onTriggerFeedback(`🧬 Holograma alterado para o modo ${opt.label}!`);
                                }}
                                className={`px-2.5 py-1 text-[9px] font-bold font-mono border rounded-lg transition-all cursor-pointer ${
                                  mapStyle === opt.mode ? opt.activeColor : `${opt.color} bg-zinc-900/60`
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Map Header Instructions / Legend HUD */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[10px] text-zinc-400 bg-zinc-950/80 p-3 rounded-xl border border-zinc-900">
                          <span className="flex items-center gap-2">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                            </span>
                            <span className="text-zinc-300 font-sans">
                              Selecione clicando nos pinos luminosos para associar a cidade do atendimento
                            </span>
                          </span>
                          <div className="flex items-center gap-3 text-zinc-500 font-mono text-[9px]">
                            <span className="flex items-center gap-1">
                              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full inline-block" /> Ativo
                            </span>
                            <span className="flex items-center gap-1">
                              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full inline-block" /> Hub PR/SP
                            </span>
                            <span className="flex items-center gap-1 font-bold text-emerald-400">
                              🟢 72% de Desconto ID
                            </span>
                          </div>
                        </div>

                        {/* Interactive Dark Grid Map - Upgraded to look futuristic and premium */}
                        <div className={`relative w-full h-[290px] border-2 rounded-2xl overflow-hidden flex items-center justify-center select-none transition-all duration-500 ${
                          mapStyle === "cyan" 
                            ? "bg-[#05070c] border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.15)]" 
                            : mapStyle === "amber"
                            ? "bg-[#0a0703] border-amber-500/35 shadow-[0_0_30px_rgba(245,158,11,0.15)]"
                            : "bg-[#0c0406] border-rose-500/35 shadow-[0_0_30px_rgba(244,63,94,0.15)]"
                        }`}>
                          
                          {/* Embedded CSS Animations for Sci-Fi visual splendor */}
                          <style dangerouslySetInnerHTML={{ __html: `
                            @keyframes sweep-laser {
                              0% { top: -10%; opacity: 0; }
                              15% { opacity: 0.7; }
                              85% { opacity: 0.7; }
                              100% { top: 110%; opacity: 0; }
                            }
                            @keyframes map-rotate {
                              from { transform: rotate(360deg); }
                              to { transform: rotate(0deg); }
                            }
                            @keyframes pulse-bracket {
                              0%, 100% { opacity: 0.4; border-color: ${mapStyle === "cyan" ? "rgba(6, 182, 212, 0.4)" : mapStyle === "amber" ? "rgba(245, 158, 11, 0.4)" : "rgba(244, 63, 94, 0.4)"}; }
                              50% { opacity: 1; border-color: ${mapStyle === "cyan" ? "rgba(6, 182, 212, 1)" : mapStyle === "amber" ? "rgba(245, 158, 11, 1)" : "rgba(244, 63, 94, 1)"}; }
                            }
                            @keyframes orbit-dash {
                              to { stroke-dashoffset: -40; }
                            }
                            .animate-sweep-laser {
                              position: absolute;
                              left: 0;
                              width: 100%;
                              height: 6px;
                              background: linear-gradient(to bottom, transparent, ${mapStyle === "cyan" ? "rgba(6,182,212,0.8)" : mapStyle === "amber" ? "rgba(245,158,11,0.8)" : "rgba(244,63,94,0.8)"}, transparent);
                              box-shadow: 0 0 12px ${mapStyle === "cyan" ? "rgba(6,182,212,0.6)" : mapStyle === "amber" ? "rgba(245,158,11,0.6)" : "rgba(244,63,94,0.6)"};
                              animation: sweep-laser 6s cubic-bezier(0.4, 0, 0.6, 1) infinite;
                              pointer-events: none;
                            }
                            .animate-rotate-radar {
                              animation: map-rotate 16s linear infinite;
                            }
                            .animate-bracket-tech {
                              animation: pulse-bracket 2s infinite ease-in-out;
                            }
                            .animate-orbit-flow {
                              stroke-dasharray: 8 4;
                              animation: orbit-dash 2s linear infinite;
                            }
                          `}} />

                          {/* Dynamic Scanning Laser Bar */}
                          <div className="animate-sweep-laser" />

                          {/* Radial Ambient glowing grids */}
                          <div className="absolute inset-0 opacity-80 transition-all duration-500" style={{
                            background: `radial-gradient(circle at center, ${
                              mapStyle === "cyan" 
                                ? "rgba(8,47,73,0.4)" 
                                : mapStyle === "amber"
                                ? "rgba(120,53,4,0.4)"
                                : "rgba(136,19,55,0.4)"
                            } 0%, transparent 80%)`
                          }} />
                          
                          {/* Grid Overlay lines - radar aesthetic */}
                          <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />
                          
                          {/* Compass Rose Ring in the background */}
                          <div className={`absolute w-56 h-56 rounded-full border flex items-center justify-center opacity-60 pointer-events-none transition-all duration-500 ${
                            mapStyle === "cyan" ? "border-cyan-500/10" : mapStyle === "amber" ? "border-amber-500/10" : "border-rose-500/10"
                          }`}>
                            <div className={`w-48 h-48 rounded-full border border-dashed flex items-center justify-center animate-spin ${
                              mapStyle === "cyan" ? "border-cyan-400/20" : mapStyle === "amber" ? "border-amber-400/20" : "border-rose-400/20"
                            }`} style={{ animationDuration: '40s' }}>
                              <div className="w-36 h-36 rounded-full border border-cyan-500/5 flex items-center justify-center">
                                {/* Crosshair lines */}
                                <div className={`absolute w-full h-[1px] ${mapStyle === "cyan" ? "bg-cyan-500/10" : mapStyle === "amber" ? "bg-amber-500/10" : "bg-rose-500/10"}`} />
                                <div className={`absolute h-full w-[1px] ${mapStyle === "cyan" ? "bg-cyan-500/10" : mapStyle === "amber" ? "bg-amber-500/10" : "bg-rose-500/10"}`} />
                              </div>
                            </div>
                          </div>

                          {/* Radar sweep effect */}
                          <div className="absolute w-[600px] h-[600px] bg-[conic-gradient(from_0deg,_transparent_40%,_rgba(6,182,212,0.08)_100%)] rounded-full animate-rotate-radar pointer-events-none" />

                          {/* Complex, beautiful georeferenced outlines for South & Southeast Brazil */}
                          <svg className="absolute inset-0 w-full h-full text-zinc-800/40 opacity-55 pointer-events-none" viewBox="0 0 520 430" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                            {/* Coastline pathway with hyper-glow stroke representing tactical mapping border */}
                            <path 
                              d="M 520 120 Q 420 150 370 200 T 260 300 T 210 330 T 230 430" 
                              fill="none" 
                              stroke={mapStyle === "cyan" ? "#0891b2" : mapStyle === "amber" ? "#d97706" : "#e11d48"} 
                              strokeWidth="2.5" 
                              className="opacity-80 transition-all duration-500" 
                              style={{ filter: `drop-shadow(0 0 8px ${mapStyle === "cyan" ? "rgba(6,182,212,0.5)" : mapStyle === "amber" ? "rgba(245,158,11,0.5)" : "rgba(244,63,94,0.5)"})` }}
                            />
                            <path d="M 520 122 Q 422 152 372 202 T 262 302 T 212 332 T 232 432" fill="none" stroke="#2563eb" strokeWidth="1" strokeDasharray="3 6" className="opacity-40" />
                            
                            {/* Paranapanema and Paraná River aesthetic pathways */}
                            <path d="M 100 240 Q 150 220 200 230 T 310 190" fill="none" stroke="#0f172a" strokeWidth="1.5" />
                            <path d="M 50 150 Q 80 180 100 240 T 180 320" fill="none" stroke="#0f172a" strokeWidth="1.5" />

                            {/* State borders (Dashed lines separating PR-SP, PR-SC) */}
                            <path d="M 120 250 L 170 260 L 230 255 L 285 270 L 305 240" fill="none" stroke="#164e63" strokeWidth="1.5" strokeDasharray="4 4" className="opacity-80" />
                            <path d="M 90 340 L 150 345 L 190 355 L 215 348" fill="none" stroke="#164e63" strokeWidth="1.5" strokeDasharray="4 4" className="opacity-80" />

                            {/* Hypothetical Major Highways connecting the partner cities (glowing connections) */}
                            {/* BR-116 highway (Floripa - Curitiba - SP - Rio) */}
                            <path 
                              d="M 230 400 Q 200 345 180 320 T 210 310 T 310 190 T 440 160" 
                              fill="none" 
                              stroke={mapStyle === "cyan" ? "#06b6d4" : mapStyle === "amber" ? "#f59e0b" : "#f43f5e"} 
                              strokeWidth="2" 
                              className="opacity-70 animate-orbit-flow transition-all duration-500" 
                            />
                            
                            {/* Orbit scope telemetry circles */}
                            <circle cx="180" cy="320" r="50" fill="none" stroke={mapStyle === "cyan" ? "#06b6d4" : mapStyle === "amber" ? "#f59e0b" : "#f43f5e"} strokeWidth="1" strokeDasharray="6 12" className="opacity-30 transition-all duration-500" />
                            <circle cx="310" cy="190" r="75" fill="none" stroke="#3b82f6" strokeWidth="0.8" strokeDasharray="2 4" className="opacity-25" />
                            <circle cx="210" cy="310" r="110" fill="none" stroke={mapStyle === "cyan" ? "#0891b2" : mapStyle === "amber" ? "#d97706" : "#e11d48"} strokeWidth="0.5" className="opacity-15 transition-all duration-500" />
                          </svg>

                          {/* Dynamic Glowing pins for each city */}
                          {CITIES_LIST.map((city) => {
                            const isThisCitySelected = selectedCity.startsWith(city.name);
                            return (
                              <button
                                key={city.id}
                                type="button"
                                onClick={() => {
                                  setSelectedCity(`${city.name}, ${city.uf}`);
                                  playSynthBeep("sonar");
                                  onTriggerFeedback(`📍 Cidade de atendimento atualizada para ${city.name} (${city.uf})!`);
                                }}
                                className="absolute group cursor-pointer -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                                style={{ left: `${(city.x / 520) * 100}%`, top: `${(city.y / 430) * 100}%` }}
                                title={`Selecionar ${city.name} - ${city.uf}`}
                              >
                                {/* Futuristic targeting crosshair bracket animations */}
                                <span className={`absolute -inset-4 rounded-lg border border-dashed transition-all duration-500 pointer-events-none ${
                                  isThisCitySelected 
                                    ? mapStyle === "cyan" ? "border-cyan-400 rotate-45 scale-110 opacity-100 animate-bracket-tech" 
                                      : mapStyle === "amber" ? "border-amber-400 rotate-45 scale-110 opacity-100 animate-bracket-tech"
                                      : "border-rose-400 rotate-45 scale-110 opacity-100 animate-bracket-tech"
                                    : "border-transparent opacity-0 group-hover:opacity-45 group-hover:rotate-12"
                                }`} style={{
                                  borderColor: isThisCitySelected ? "" : mapStyle === "cyan" ? "rgba(6,182,212,0.4)" : mapStyle === "amber" ? "rgba(245,158,11,0.4)" : "rgba(244,63,94,0.4)"
                                }} />
                                
                                <span className={`absolute -inset-2.5 rounded-full filter blur-sm transition-all duration-700 ${
                                  isThisCitySelected 
                                    ? mapStyle === "cyan" ? "bg-cyan-500/40 animate-ping scale-125"
                                      : mapStyle === "amber" ? "bg-amber-500/40 animate-ping scale-125"
                                      : "bg-rose-500/40 animate-ping scale-125" 
                                    : "bg-transparent"
                                }`} />

                                {/* High-tech Tactical Indicator Badge */}
                                <div className={`relative px-3 py-2 rounded-xl border-2 flex items-center gap-2 shadow-[0_4px_20px_rgba(0,0,0,0.8)] transition-all duration-300 ${
                                  isThisCitySelected 
                                    ? mapStyle === "cyan" ? "bg-zinc-950 border-cyan-400 text-white scale-110 z-20 shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                                      : mapStyle === "amber" ? "bg-zinc-950 border-amber-400 text-white scale-110 z-20 shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                                      : "bg-zinc-950 border-rose-400 text-white scale-110 z-20 shadow-[0_0_15px_rgba(244,63,94,0.4)]"
                                    : mapStyle === "cyan" ? "bg-zinc-950/95 border-zinc-900 text-zinc-400 group-hover:border-cyan-500/45 group-hover:text-cyan-200 z-10"
                                      : mapStyle === "amber" ? "bg-zinc-950/95 border-zinc-900 text-zinc-400 group-hover:border-amber-500/45 group-hover:text-amber-200 z-10"
                                      : "bg-zinc-950/95 border-zinc-900 text-zinc-400 group-hover:border-rose-500/45 group-hover:text-rose-200 z-10"
                                }`}>
                                  <div className="flex flex-col items-center justify-center">
                                    <span className={`w-2 h-2 rounded-full ${
                                      isThisCitySelected 
                                        ? mapStyle === "cyan" ? "bg-cyan-400 animate-ping" : mapStyle === "amber" ? "bg-amber-400 animate-ping" : "bg-rose-400 animate-ping"
                                        : "bg-zinc-600"
                                    }`} />
                                    <span className={`text-[6px] font-mono mt-1 font-bold tracking-widest ${
                                      mapStyle === "cyan" ? "text-cyan-500" : mapStyle === "amber" ? "text-amber-500" : "text-rose-500"
                                    }`}>[CG]</span>
                                  </div>
                                  
                                  <div className="text-left font-mono leading-none border-l border-zinc-800 pl-2">
                                    <div className="flex items-center gap-1">
                                      <p className="text-[10px] font-extrabold tracking-tight block uppercase text-zinc-100">{city.name}</p>
                                      <span className={`text-[7px] font-bold font-mono ${
                                        mapStyle === "cyan" ? "text-cyan-400" : mapStyle === "amber" ? "text-amber-400" : "text-rose-400"
                                      }`}>[{city.uf}]</span>
                                    </div>
                                    <p className={`text-[7px] truncate mt-1 block uppercase font-bold tracking-wider ${
                                      isThisCitySelected 
                                        ? mapStyle === "cyan" ? "text-cyan-300" : mapStyle === "amber" ? "text-amber-300" : "text-rose-300"
                                        : "text-zinc-500"
                                    }`}>
                                      // {city.activePetsCount} UNITS_ONLINE
                                    </p>
                                  </div>
                                </div>

                                {/* Pulse locator indicator dot exactly on coordinates */}
                                <div className={`absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full border-2 border-black ${
                                  isThisCitySelected 
                                    ? mapStyle === "cyan" ? "bg-cyan-400 animate-pulse" : mapStyle === "amber" ? "bg-amber-400 animate-pulse" : "bg-rose-400 animate-pulse"
                                    : "bg-zinc-650"
                                }`} />
                              </button>
                            );
                          })}

                          {/* Tactical Sci-Fi HUD Coordinates Overlay */}
                          <div className={`absolute bottom-3 left-3 flex items-center gap-3 px-3 py-2 bg-zinc-950/95 border-2 rounded-xl text-[9px] font-mono shadow-2xl transition-all duration-500 ${
                            mapStyle === "cyan" ? "border-cyan-500/25 text-cyan-400" : mapStyle === "amber" ? "border-amber-500/25 text-amber-400" : "border-rose-500/25 text-rose-400"
                          }`}>
                            <Compass className={`w-4 h-4 animate-spin ${mapStyle === "cyan" ? "text-cyan-400" : mapStyle === "amber" ? "text-amber-400" : "text-rose-400"}`} style={{ animationDuration: '24s' }} />
                            <div className="flex flex-col text-[8px] leading-snug">
                              <span className="text-zinc-400 uppercase tracking-widest font-bold">// SEC_RANGE_COORDINATES // ACTIVE</span>
                              <div className="flex gap-2 text-zinc-300 font-bold mt-0.5">
                                <span>LAT: 25.4284° S</span>
                                <span className={mapStyle === "cyan" ? "text-cyan-500" : mapStyle === "amber" ? "text-amber-500" : "text-rose-500"}>|</span>
                                <span>LON: 49.2733° W</span>
                              </div>
                            </div>
                          </div>

                          {/* System Grid Stats Block */}
                          <div className={`absolute top-3 right-3 text-[9px] font-mono flex items-center gap-2 bg-zinc-950/95 px-3 py-1.5 rounded-xl border-2 shadow-2xl transition-all duration-500 ${
                            mapStyle === "cyan" ? "border-cyan-500/25 text-cyan-400" : mapStyle === "amber" ? "border-amber-500/25 text-amber-400" : "border-rose-500/25 text-rose-400"
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full animate-ping ${
                              mapStyle === "cyan" ? "bg-cyan-400" : mapStyle === "amber" ? "bg-amber-400" : "bg-rose-400"
                            }`} />
                            <span className="font-bold uppercase tracking-widest">// ORBITAL_GRID_LOCK: ONLINE [0x4D]</span>
                          </div>
                        </div>

                        {/* List grid alternative inside map view - custom styled buttons */}
                        <div className="space-y-1.5">
                          <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold font-mono pl-1">Ou toque diretamente para alterar:</p>
                          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                            {CITIES_LIST.map((city) => {
                              const isThisCitySelected = selectedCity.startsWith(city.name);
                              return (
                                <button
                                  key={city.id}
                                  type="button"
                                  onClick={() => {
                                    setSelectedCity(`${city.name}, ${city.uf}`);
                                    onTriggerFeedback(`📍 Cidade atualizada para ${city.name} (${city.uf})!`);
                                  }}
                                  className={`px-2.5 py-2 rounded-xl border text-[10px] font-bold text-center truncate transition-all cursor-pointer ${
                                    isThisCitySelected 
                                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 border-blue-500 text-white shadow-lg shadow-blue-500/10" 
                                      : "bg-zinc-950 border-zinc-850 text-zinc-400 hover:border-zinc-800 hover:text-white"
                                  }`}
                                >
                                  {city.name} ({city.uf})
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* ACTION: HUGE SEARCH TRIGGER BUTTON */}
              <div className="pt-2 space-y-2">
                <button
                  type="submit"
                  disabled={isSearchingSpinner}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:from-blue-800 disabled:to-indigo-900 rounded-2xl font-bold text-white text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer shadow-lg shadow-blue-500/15 flex items-center justify-center gap-2.5"
                  id="search-caregiver-explore-submit"
                >
                  {isSearchingSpinner ? (
                    <>
                      <Loader2 className="w-5 h-5 text-white animate-spin" />
                      <span>Buscando os melhores cuidadores em {selectedCity}...</span>
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4 text-white" />
                      <span>Buscar Cuidador Parceiro</span>
                    </>
                  )}
                </button>

                {/* Sair button underneath specifically for mobile devices */}
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3.5 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 hover:text-white rounded-2xl font-bold text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 sm:hidden"
                  id="search-caregiver-mobile-exit"
                >
                  <X className="w-4 h-4 text-rose-500" />
                  <span>Sair / Cancelar</span>
                </button>
              </div>

            </form>
          )}

          {/* SIMULATED STEP 1: CAREHIVERS DRILLDOWN LIST - FILTERED ACCORDING TO USER'S PREVIOUS FORM SEARCH */}
          {simulatedStep === "list" && (
            <>
              {/* Cuidadores perto de você Title Banner */}
              <div className="px-5 py-4 bg-zinc-950 border-b border-zinc-90 w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Localização detectada por satélite
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-500" />
                    Cuidadores perto de você
                  </h3>
                </div>
                
                <div className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-[11px] font-semibold text-blue-400 self-start sm:self-auto">
                  6 cuidadores ativos na área
                </div>
              </div>

              {/* Search results recap header */}
              <div className="p-4 bg-zinc-900/30 border-b border-zinc-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="space-y-1">
                  <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">Critério de agendamento:</p>
                  <p className="font-bold text-zinc-350">
                    📍 {selectedCity} • 🐶 {currentSelectedPet ? currentSelectedPet.name : "Pet"} • 📅 {startDate} (às {startTime}) até {endDate} (às {endTime})
                  </p>
                </div>
                
                <button
                  onClick={() => setSimulatedStep("search")}
                  className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-850 hover:text-white border border-zinc-800 rounded-xl text-[11px] text-zinc-400 font-semibold cursor-pointer select-none transition-colors"
                  id="go-back-to-filters-btn"
                >
                  ◀ Alterar Critérios
                </button>
              </div>

              {/* Subtitle specialties chips */}
              <div className="px-5 pt-4 pb-2 bg-zinc-950 space-y-2">
                <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">Filtros de especialidade rápida:</p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { key: "Todos", label: "🌟 Todos" },
                    { key: "Gatos", label: "🐱 Gatos" },
                    { key: "Passeio", label: "🐕 Passeios" },
                    { key: "Especiais", label: "❤️ Cuidados Especiais/Remédios" },
                    { key: "Grandes", label: "🐾 Cães Grandes" }
                  ].map((cat) => (
                    <button
                      key={cat.key}
                      onClick={() => setSelectedCategory(cat.key)}
                      className={`px-3 py-1 rounded-full border text-[10px] font-semibold transition-all cursor-pointer ${
                        selectedCategory === cat.key
                          ? "bg-blue-600 text-white border-blue-500"
                          : "bg-zinc-900 text-zinc-400 border-zinc-805 hover:text-white"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrollable list of caregivers */}
              <div className="flex-grow overflow-y-auto p-5 space-y-4 max-h-[440px]">
                {filteredCaregivers.length === 0 ? (
                  <div className="py-12 text-center space-y-3">
                    <p className="text-sm text-zinc-500">Nenhum cuidador correspondente às buscas e filtros ativos.</p>
                    <button 
                      onClick={() => { setSearchQuery(""); setSelectedCategory("Todos"); }}
                      className="px-4 py-1.5 bg-zinc-900 border border-zinc-800 text-xs text-blue-400 hover:bg-zinc-850 rounded-xl transition-colors cursor-pointer"
                    >
                      Resetar todos filtros
                    </button>
                  </div>
                ) : (
                  filteredCaregivers.map((cg) => (
                    <div 
                      key={cg.id}
                      className="p-4 bg-zinc-900/30 border border-zinc-850 rounded-2xl flex flex-col md:flex-row gap-4 items-start md:items-center justify-between hover:border-zinc-800 transition-all"
                    >
                      {/* Avatar and description */}
                      <div className="flex items-start gap-3.5">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-600/10 to-indigo-600/5 border border-blue-500/20 rounded-xl flex items-center justify-center text-3xl shadow-sm flex-shrink-0 select-none">
                          {cg.avatar}
                        </div>
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-bold text-sm text-white">{cg.name}</h3>
                            <div className="flex items-center gap-1 px-1.5 py-0.5 bg-zinc-850 rounded-md text-[10px] text-zinc-400">
                              <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                              <span>{cg.rating} ({cg.reviews})</span>
                            </div>
                            {cg.isCustom && (
                              <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/10 px-1.5 py-0.5 rounded-full font-mono">
                                Recém-Cadastrado
                              </span>
                            )}
                          </div>
                          
                          <p className="text-[11px] text-blue-400 font-semibold flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
                            {cg.specialty}
                          </p>

                          <p className="text-[11px] text-zinc-400 leading-relaxed max-w-md">
                            {cg.bio}
                          </p>

                          <div className="flex items-center gap-3 pt-0.5 text-[10px] text-zinc-500 font-mono">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-zinc-400" />
                              {selectedCity} • {cg.distance}
                            </span>
                            <span className="w-1 h-1 rounded-full bg-zinc-800" />
                            <span className="text-zinc-300 font-bold">{cg.price}</span>
                          </div>
                        </div>
                      </div>

                      {/* Action CTA Button */}
                      <div className="w-full md:w-auto pt-2 md:pt-0 flex-shrink-0">
                        <button
                          onClick={() => handleInitiateBooking(cg)}
                          className="w-full md:w-auto px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-blue-500/5 border border-blue-400/20"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Solicitar Cuidado</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}

          {/* SIMULATED STEP 2: CONFIGURE BOOKING DATE / DURATION */}
          {simulatedStep === "date" && activeCarerForBooking && (
            <form onSubmit={handleConfirmReservationSubmit} className="p-5 sm:p-6 space-y-4 overflow-y-auto">
              <div className="p-4 bg-zinc-950 border border-zinc-850 rounded-2xl space-y-2">
                <p className="text-xs font-mono text-blue-400 uppercase tracking-wider">Você está fechando agendamento para:</p>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{activeCarerForBooking.avatar}</span>
                  <div>
                    <h4 className="font-bold text-sm text-white">{activeCarerForBooking.name}</h4>
                    <p className="text-[11px] text-zinc-400">{activeCarerForBooking.specialty} • {activeCarerForBooking.price}</p>
                  </div>
                </div>
              </div>

              {/* Booking Criteria Recap card */}
              <div className="p-4 bg-zinc-900/40 border border-zinc-800 rounded-2xl space-y-3">
                <p className="text-[11px] font-bold text-zinc-300 uppercase tracking-wide">Ficha Técnica da Reserva</p>
                
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-zinc-500 block text-[10px]">Pet do Atendimento:</span>
                    <span className="text-white font-semibold">
                      {currentSelectedPet?.image} {currentSelectedPet?.name}
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block text-[10px]">Cidade / Local:</span>
                    <span className="text-white font-semibold">📍 {selectedCity}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block text-[10px]">De (Data/Hora):</span>
                    <span className="text-white font-semibold font-mono">{startDate} às {startTime}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block text-[10px]">Até (Data/Hora):</span>
                    <span className="text-white font-semibold font-mono">{endDate} às {endTime}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="block text-cyan-400 font-mono font-bold mb-1.5 text-[11px] uppercase tracking-widest">// CRITICAL_EMERGENCY_INSTRUCTION_SET</label>
                <textarea
                  placeholder="EX: PROTOCOLO_INTERVENCAO: Aplicar calibrador auditivo às 12:00, restringir aproximação de zonas abertas de escape..."
                  className="w-full px-3.5 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 focus:shadow-[0_0_10px_rgba(6,182,212,0.3)] transition-all font-mono"
                  rows={2}
                />
              </div>

              {/* Booking Buttons panel */}
              <div className="flex gap-2.5 pt-4 border-t border-zinc-900 justify-end">
                <button
                  type="button"
                  onClick={() => setSimulatedStep("list")}
                  className="px-4 py-2.5 bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white hover:bg-zinc-850 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
                >
                  Voltar para Lista
                </button>
                <button
                  type="submit"
                  disabled={submittingId !== null}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-bold rounded-xl text-xs transition-all flex items-center gap-2 cursor-pointer shadow-md shadow-blue-500/15 border border-blue-400/20"
                >
                  {submittingId ? (
                    <>
                      <Loader2 className="animate-spin h-3.5 w-3.5 text-white" />
                      <span>Processando Convite...</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Confirmar e Agendar</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* SIMULATED STEP 3: BOOKING SUCCESS COMPLETED ACCORDING TO REQUIREMENTS */}
          {simulatedStep === "success" && successCaregiver && (
            <div className="p-8 text-center space-y-6 flex flex-col items-center overflow-y-auto">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-4xl text-emerald-400 animate-bounce">
                🎉
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white">Solicitação de Cuidado Enviada!</h3>
                <p className="text-xs text-zinc-400 max-w-md mx-auto">
                  Excelente escolha! O cuidador parceiro <strong>{successCaregiver.name}</strong> recebeu uma notificação com a ficha completa de seus pets e responderá em instantes.
                </p>
              </div>

              <div className="p-4 bg-zinc-900/30 border border-zinc-850 rounded-2xl w-full max-w-sm space-y-3.5 text-[11px] text-zinc-400">
                <div className="flex justify-between border-b border-zinc-900 pb-2">
                  <span>Cuidador Selecionado:</span>
                  <strong className="text-zinc-200">{successCaregiver.name}</strong>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-2">
                  <span>Pet a receber cuidados:</span>
                  <strong className="text-emerald-400">{currentSelectedPet?.image} {currentSelectedPet?.name}</strong>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-2">
                  <span>Período Agendado:</span>
                  <strong className="text-zinc-200 font-mono text-[10px]">{startDate} até {endDate}</strong>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-2">
                  <span>Diário de Bordo Gerado:</span>
                  <strong className="text-emerald-400 flex items-center gap-1">
                    <Check className="w-3 h-3 text-emerald-400" /> Ativado
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span>Telefone para Contato:</span>
                  <strong className="text-zinc-200 font-mono">{successCaregiver.phone}</strong>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 bg-zinc-900 hover:bg-zinc-850 hover:text-white border border-zinc-800 text-zinc-300 font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  Concluir e Voltar ao Início
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onTriggerFeedback("💳 Abrindo formulário de checkout seguro do GUARDIAN PAY...");
                    setSimulatedStep("payment");
                  }}
                  className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shadow-md shadow-emerald-500/10 border border-emerald-400/20 flex items-center justify-center gap-1.5 animate-pulse"
                >
                  <CreditCard className="w-4 h-4 shrink-0 text-white" />
                  Ir para o Pagamento
                </button>
              </div>
            </div>
          )}

          {/* SIMULATED STEP 4: SECURE PAYMENT GATEWAY (GUARDIAN PAY) */}
          {simulatedStep === "payment" && (
            <div className="flex-grow overflow-y-auto p-4 sm:p-6 space-y-4 flex flex-col justify-between max-h-[60vh] sm:max-h-[500px]">
               <div className="space-y-4">
                {/* Header overview */}
                <div className="flex items-center justify-between p-3.5 bg-zinc-900/30 border border-zinc-850 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💳</span>
                    <div>
                      <p className="text-[10px] uppercase font-mono text-zinc-500">Checkout Seguro</p>
                      <h4 className="font-bold text-sm text-white">GUARDIAN PAY</h4>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-zinc-500">Valor Cobrado</p>
                    <p className="text-sm font-extrabold text-emerald-400 font-mono">
                      {successCaregiver?.price || activeCarerForBooking?.price || "R$ 45/dia"}
                    </p>
                  </div>
                </div>

                {/* Caregiver mini summary */}
                <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl flex items-center justify-between text-xs text-zinc-400">
                  <span>Profissional: <strong className="text-zinc-200">{successCaregiver?.name || activeCarerForBooking?.name || "Cuidador Parceiro"}</strong></span>
                  <span>Pet: <strong className="text-emerald-400">{currentSelectedPet?.name || "Pet"}</strong></span>
                </div>

                {/* Formas de pagamento selectors */}
                <div className="space-y-2">
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold">
                    Forma de Pagamento *
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { key: "credit", label: "Cartão de Crédito", icon: "💳" },
                      { key: "debit", label: "Cartão de Débito", icon: "🏦" },
                      { key: "pix", label: "PIX instantâneo", icon: "⚡" }
                    ].map((method) => (
                      <button
                        key={method.key}
                        type="button"
                        onClick={() => {
                          setPaymentMethod(method.key as any);
                          onTriggerFeedback(`Método de pagamento alterado para ${method.label}`);
                        }}
                        className={`py-3 px-2 rounded-xl border text-center flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                          paymentMethod === method.key
                            ? "bg-blue-600/10 border-blue-500 text-white shadow-md shadow-blue-500/5"
                            : "bg-zinc-900/40 border-zinc-850 text-zinc-400 hover:border-zinc-800 hover:text-white"
                        }`}
                      >
                        <span className="text-lg">{method.icon}</span>
                        <span className="text-[10px] font-bold tracking-tight leading-tight md:text-xs">
                          {method.key === "credit" ? "C. Crédito" : method.key === "debit" ? "C. Débito" : "Pix"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Conditionals fields */}
                <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-2xl min-h-[140px] flex flex-col justify-center">
                  {(paymentMethod === "credit" || paymentMethod === "debit") && (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-cyan-400 text-[10px] font-mono font-bold mb-1.5 uppercase tracking-widest">// CARD_SERIAL_NUMBER *</label>
                        <input
                          type="text"
                          required
                          value={cardNumber}
                          onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, "").substring(0, 16);
                            setCardNumber(val.replace(/(.{4})/g, "$1 ").trim());
                          }}
                          placeholder="4444 5555 6666 7777"
                          className="w-full px-3.5 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 font-mono focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-1">
                          <label className="block text-cyan-400 text-[10px] font-mono font-bold mb-1.5 uppercase tracking-widest">// VALID_EXPIRY_DATE *</label>
                          <input
                            type="text"
                            required
                            maxLength={5}
                            value={cardExpiry}
                            onChange={(e) => {
                              let val = e.target.value.replace(/\D/g, "");
                              if (val.length > 2) {
                                val = val.substring(0,2) + "/" + val.substring(2,4);
                              }
                              setCardExpiry(val);
                            }}
                            placeholder="MM/AA"
                            className="w-full px-3.5 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 font-mono text-center focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all"
                          />
                        </div>
                        <div className="sm:col-span-1">
                          <label className="block text-cyan-400 text-[10px] font-mono font-bold mb-1.5 uppercase tracking-widest">// CVV_CODE *</label>
                          <input
                            type="text"
                            required
                            maxLength={3}
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ""))}
                            placeholder="123"
                            className="w-full px-3.5 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 font-mono text-center focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all"
                          />
                        </div>
                        <div className="sm:col-span-1">
                          <label className="block text-cyan-400 text-[10px] font-mono font-bold mb-1.5 uppercase tracking-widest">// CARD_HOLDER_ID *</label>
                          <input
                            type="text"
                            required
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            placeholder="EX: DONO DA CONTA INT"
                            className="w-full px-3.5 py-2.5 bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl text-xs text-white placeholder-cyan-500/30 font-mono focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 focus:shadow-[0_0_8px_rgba(6,182,212,0.3)] transition-all"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === "pix" && (
                    <div className="flex flex-col sm:flex-row items-center gap-4 py-2">
                      <div className="bg-white p-2 rounded-xl flex-shrink-0 shadow-md">
                        {/* High quality stylised SVG QR Code to represent Pix */}
                        <svg className="w-20 h-20 text-zinc-950" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                          <rect width="100" height="100" fill="none" />
                          <path d="M10 10 h20 v20 h-20 z M15 15 h10 v10 h-10 z" fill="currentColor" />
                          <path d="M70 10 h20 v20 h-20 z M75 15 h10 v10 h-10 z" fill="currentColor" />
                          <path d="M10 70 h20 v20 h-20 z M15 75 h10 v10 h-10 z" fill="currentColor" />
                          <path d="M40 10 h10 v10 h-10 z M55 10 h10 v10 h-10 z" fill="currentColor" />
                          <path d="M10 40 h10 v10 h-10 z M10 55 h10 v10 h-10 z" fill="currentColor" />
                          <path d="M40 40 h20 v20 h-20 z" fill="currentColor" opacity="0.3" />
                          <circle cx="45" cy="25" r="3" fill="currentColor" />
                          <circle cx="55" cy="35" r="3" fill="currentColor" />
                          <circle cx="35" cy="45" r="3" fill="currentColor" />
                          <circle cx="65" cy="55" r="3" fill="currentColor" />
                          <circle cx="45" cy="65" r="3" fill="currentColor" />
                          <circle cx="55" cy="75" r="3" fill="currentColor" />
                          <circle cx="75" cy="45" r="3" fill="currentColor" />
                          <circle cx="85" cy="65" r="3" fill="currentColor" />
                          <rect x="75" y="75" width="15" height="15" fill="currentColor" />
                          <rect x="80" y="80" width="5" height="5" fill="white" />
                        </svg>
                      </div>

                      <div className="space-y-1.5 text-center sm:text-left">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[9px] uppercase tracking-wider text-emerald-400 font-mono font-bold leading-none inline-block">
                          Chave PIX Ativa
                        </span>
                        <p className="text-xs text-zinc-300 font-bold">CPF do Cuidador Parceiro:</p>
                        
                        <div className="flex flex-col sm:flex-row items-center gap-2">
                          <code className="text-xs bg-zinc-900 border border-zinc-850 px-2.5 py-1 rounded-lg text-emerald-400 font-mono font-semibold">
                            {successCaregiver?.id === "cg-2" ? "210.455.332-98" : successCaregiver?.id === "cg-3" ? "415.892.411-00" : "129.589.330-81"}
                          </code>
                          <button
                            type="button"
                            onClick={() => {
                              const cpf = successCaregiver?.id === "cg-2" ? "210.455.332-98" : successCaregiver?.id === "cg-3" ? "415.892.411-00" : "129.589.330-81";
                              navigator.clipboard.writeText(cpf);
                              onTriggerFeedback("📋 Pix Copia e Cola! CPF copiado com sucesso para a área de transferência.");
                            }}
                            className="p-1 px-2.5 bg-zinc-900 hover:bg-zinc-850 hover:text-white border border-zinc-800 rounded-lg text-zinc-400 transition-colors text-[10px] uppercase font-mono cursor-pointer"
                          >
                            Copiar CPF
                          </button>
                        </div>
                        <p className="text-[10px] text-zinc-500">Escaneie o QR Code ou faça o Pix Copia e Cola com o CPF do cuidador parceiro.</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Secure checkout footer triggers */}
              <div className="flex gap-2.5 pt-4 border-t border-zinc-900 bg-zinc-950">
                <button
                  type="button"
                  onClick={() => setSimulatedStep("success")}
                  className="px-4 py-2.5 bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white hover:bg-zinc-850 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
                >
                  Voltar
                </button>
                <button
                  type="button"
                  disabled={isProcessingPayment}
                  onClick={() => {
                    if (paymentMethod === "credit" || paymentMethod === "debit") {
                      if (!cardNumber.trim() || cardNumber.replace(/\s/g, "").length < 13) {
                        onTriggerFeedback("⚠️ Por favor, informe um número de cartão válido com pelo menos 13 dígitos.");
                        return;
                      }
                      if (!cardExpiry.trim() || cardExpiry.length < 5) {
                        onTriggerFeedback("⚠️ Por favor, preencha a data de validade completa (MM/AA).");
                        return;
                      }
                      if (!cardCvv.trim() || cardCvv.length < 3) {
                        onTriggerFeedback("⚠️ Por favor, insira o código de segurança do cartão (CVV com 3 dígitos).");
                        return;
                      }
                      if (!cardName.trim() || cardName.trim().length < 3) {
                        onTriggerFeedback("⚠️ Por favor, preencha o nome completo impresso no titular do cartão.");
                        return;
                      }
                    }
                    setIsProcessingPayment(true);
                    onTriggerFeedback("💳 Comunicando com a Rede Interbancária e processando pagamento...");
                    setTimeout(() => {
                      setIsProcessingPayment(false);
                      setSimulatedStep("payment_success");
                      onTriggerFeedback("🌟 Pagamento autorizado com sucesso pelo GUARDIAN PAY!");
                      
                      const hired = successCaregiver || activeCarerForBooking;
                      if (hired) {
                        localStorage.setItem("my_pet_active_hired_caregiver", JSON.stringify({
                          name: hired.name,
                          avatar: hired.avatar,
                          price: hired.price,
                          phone: hired.phone,
                          petName: currentSelectedPet?.name || "Thor"
                        }));
                        localStorage.setItem("my_pet_tracking_active", "true");
                      }
                    }, 1500);
                  }}
                  className="flex-grow py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 text-white font-extrabold rounded-xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-emerald-500/10 border border-emerald-400/20"
                >
                  {isProcessingPayment ? (
                    <>
                      <Loader2 className="animate-spin h-4 w-4 text-white" />
                      <span>Autorizando pagamento...</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4 text-white" />
                      <span>Finalizar Pagamento</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* SIMULATED STEP 5: FINAL CHECKOUT SUCCESS */}
          {simulatedStep === "payment_success" && (
            <div className="p-8 text-center space-y-6 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-4xl text-emerald-400 animate-bounce">
                ✅
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white">Pagamento Confirmado!</h3>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                  Sua transação através do <strong>GUARDIAN PAY</strong> foi autorizada com total segurança eletrônica.
                </p>
              </div>

              <div className="p-4 bg-zinc-900/30 border border-zinc-850 rounded-2xl w-full max-w-sm space-y-3.5 text-[11px] text-zinc-400">
                <div className="flex justify-between border-b border-zinc-900 pb-2">
                  <span>Profissional Contratado:</span>
                  <strong className="text-zinc-200">{successCaregiver?.name || "Cuidador Parceiro"}</strong>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-2">
                  <span>Forma de Pagamento:</span>
                  <strong className="text-emerald-400 font-bold uppercase font-mono">
                    {paymentMethod === "credit" ? "Cartão de Crédito" : paymentMethod === "debit" ? "Cartão de Débito" : "PIX Instantâneo"}
                  </strong>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-2">
                  <span>Valor Pago com Sucesso:</span>
                  <strong className="text-emerald-400 font-extrabold">{successCaregiver?.price || activeCarerForBooking?.price || "R$ 45/dia"}</strong>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-2">
                  <span>ID da Transação:</span>
                  <strong className="text-zinc-500 font-mono text-[9px]">GDT-{(Math.random() * 1000000).toFixed(0)}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Status do Contrato:</span>
                  <span className="text-emerald-400 font-bold">● VÍNCULO SEGURO ATIVO</span>
                </div>
              </div>

              <div className="w-full max-w-sm flex flex-col gap-2.5">
                <button
                  type="button"
                  id="checkout-tracking-redirect-btn"
                  onClick={() => {
                    onClose();
                    if (onGoToTracking) {
                      onGoToTracking();
                    }
                  }}
                  className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs rounded-xl transition-all cursor-pointer shadow-lg shadow-emerald-500/10 border border-emerald-400/20 flex items-center justify-center gap-2"
                >
                  📡 Rastrear meu Dispositivo no Painel
                </button>
                <button
                  type="button"
                  id="checkout-success-close-btn"
                  onClick={onClose}
                  className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-850 hover:text-white border border-zinc-800 text-zinc-400 font-bold text-xs rounded-xl transition-all cursor-pointer text-center"
                >
                  Concluir e Voltar ao Início
                </button>
              </div>
            </div>
          )}

          {/* Footer branding */}
          <div className="p-4 bg-zinc-950 border-t border-zinc-900 flex justify-between items-center text-[10px] text-zinc-500 font-mono flex-shrink-0">
            <span><span>● Cuidadores homologados com segurança</span></span>
            <span className="flex items-center gap-1.5 text-zinc-400">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> GUARDIAN TECH Verified // SECURE
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
