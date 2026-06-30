import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Camera, 
  Activity, 
  Compass, 
  Clock, 
  Heart,
  RefreshCw,
  MessageSquare,
  Send,
  Video,
  Image as ImageIcon,
  User,
  Plus,
  Trash2,
  CheckCircle2,
  Sparkles,
  Play,
  Pause,
  Volume2,
  Maximize2,
  Download,
  ZoomIn
} from "lucide-react";

interface TrackPetModalProps {
  isOpen: boolean;
  onClose: () => void;
  ownerName: string | null;
  onTriggerFeedback: (message: string) => void;
}

interface ActivityEvent {
  time: string;
  status: string;
  description: string;
  type: "walk" | "food" | "sleep" | "health";
  icon: string;
}

interface MediaComment {
  id: string;
  author: string;
  role: "caregiver" | "owner";
  time: string;
  comment: string;
  mediaType?: "photo" | "video" | null;
  mediaName?: string;
  mediaIcon?: string;
  mediaColor?: string;
}

export default function TrackPetModal({ 
  isOpen, 
  onClose, 
  ownerName, 
  onTriggerFeedback 
}: TrackPetModalProps) {
  
  // Custom states for the tracking simulator
  const [activeTab, setActiveTab] = useState<"status" | "media_comments" | "history">("media_comments");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [gpsLatitude, setGpsLatitude] = useState(-25.4290); // Curitiba PR coords
  const [gpsLongitude, setGpsLongitude] = useState(-49.2671);
  const [petStatus, setPetStatus] = useState("Passeando e feliz");
  const [caregiverName, setCaregiverName] = useState("Ana Silva (Cuidadora Parceira)");
  const [petName, setPetName] = useState("Thor");
  const [petSpecies, setPetSpecies] = useState("Golden Retriever");
  
  // High-Tech Drone Reconnaissance & Thermal Map States
  const [trackStyle, setTrackStyle] = useState<"emerald" | "cyan" | "amber">("emerald");
  const [droneStatus, setDroneStatus] = useState<"idle" | "flying" | "scanning" | "locked">("idle");
  const [droneProgress, setDroneProgress] = useState(0);

  const playGpsSynth = (type: "sonar" | "drone_launch" | "drone_lock" | "radar_ping" | "success") => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      if (type === "sonar") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(950, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.6);
        gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.6);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.6);
      } else if (type === "drone_launch") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(100, audioCtx.currentTime);
        osc.frequency.linearRampToValueAtTime(800, audioCtx.currentTime + 0.8);
        gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.8);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.8);
      } else if (type === "drone_lock") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(1200, audioCtx.currentTime);
        osc.frequency.setValueAtTime(1800, audioCtx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.3);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.3);
      } else if (type === "radar_ping") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(1100, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.2);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.2);
      } else if (type === "success") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.08); // E5
        osc.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.16); // G5
        osc.frequency.setValueAtTime(1046.50, audioCtx.currentTime + 0.24); // C6
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.4);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.4);
      }
    } catch (e) {
      // Not supported or blocked
    }
  };

  const startDroneRecon = () => {
    if (droneStatus !== "idle") {
      setDroneStatus("idle");
      setDroneProgress(0);
      playGpsSynth("sonar");
      onTriggerFeedback("🛸 Unidade drone recolhida para a doca de carregamento.");
      return;
    }
    setDroneStatus("flying");
    setDroneProgress(5);
    playGpsSynth("drone_launch");
    onTriggerFeedback("🛸 Drone Reconnaissance Unit lançado! Posicionando acima das coordenadas do pet...");
    
    // Simulate flying progress
    let progress = 5;
    const interval = setInterval(() => {
      progress += 15;
      if (progress >= 100) {
        clearInterval(interval);
        setDroneProgress(100);
        setDroneStatus("scanning");
        playGpsSynth("sonar");
        onTriggerFeedback("📡 Conexão restabelecida! Iniciando varredura termográfica multiespectral de sinais de vida...");
        
        // Next phase: scanning
        setTimeout(() => {
          setDroneStatus("locked");
          playGpsSynth("success");
          onTriggerFeedback("🔒 ALVO CONFIRMADO! Localização trancada com sucesso. Drone de Recon e IA acoplados ao Thor.");
        }, 2200);
      } else {
        setDroneProgress(progress);
        playGpsSynth("radar_ping");
      }
    }, 450);
  };
  
  // Media Viewer Simulator States
  const [openedMedia, setOpenedMedia] = useState<{
    type: "photo" | "video";
    title: string;
    time: string;
    author: string;
    emoji?: string;
    description?: string;
  } | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoVolume, setVideoVolume] = useState(80);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isLiked, setIsLiked] = useState(false);
  const [photoFilter, setPhotoFilter] = useState<"normal" | "cinematic" | "warm" | "cyberpunk" | "monochrome">("normal");

  // Automatic playback seek-timer for video
  useEffect(() => {
    let interval: any;
    if (openedMedia && openedMedia.type === "video" && isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= 15) {
            setIsPlaying(false);
            return 0; // reset
          }
          return prev + 1;
        });
      }, 1000 / playbackSpeed);
    }
    return () => clearInterval(interval);
  }, [openedMedia, isPlaying, playbackSpeed]);

  // Recover active hired caregiver and pet name in state when opening Tracking Panel
  useEffect(() => {
    if (isOpen) {
      try {
        const stored = localStorage.getItem("my_pet_active_hired_caregiver");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed.name) {
            setCaregiverName(parsed.name + " (Cuidador Parceiro Contratado)");
          }
          if (parsed.petName) {
            setPetName(parsed.petName);
            if (parsed.petName.toLowerCase().includes("frajola")) {
              setPetSpecies("Gato Persa");
            } else if (parsed.petName.toLowerCase().includes("amendoim")) {
              setPetSpecies("Hamster Fofo");
            } else {
              setPetSpecies("Cão / Pet");
            }
          }
          setPetStatus(`Acompanhado por ${parsed.name} • Em Atividade`);
          
          // Prepend interactive welcoming checkin if not added already
          const sessionCommentKey = `my_pet_welcome_comment_added_${parsed.name}_${parsed.petName}`;
          if (!localStorage.getItem(sessionCommentKey)) {
            const now = new Date();
            const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
            const welcomeCommentObj: MediaComment = {
              id: `comment-auto-${Date.now()}`,
              author: parsed.name,
              role: "caregiver",
              time: timeStr,
              comment: `Olá! Já comecei a cuidar de ${parsed.petName}! O pagamento do GUARDIAN PAY foi confirmado com sucesso e o rastreador GPS do colar já está integrado ao nosso satélite. Aguarde novas atualizações ao vivo! ❤️`,
              mediaType: "photo",
              mediaName: `Foto: ${parsed.petName} recebendo amor do cuidador 🏡`,
              mediaIcon: "🐾",
              mediaColor: "from-emerald-500/10 to-teal-500/10"
            };
            setMediaComments(prev => [welcomeCommentObj, ...prev]);
            localStorage.setItem(sessionCommentKey, "true");
          }
        }
      } catch (err) {
        console.error("Erro ao ler localStorage do cuidador contratado:", err);
      }
    }
  }, [isOpen]);
  
  // Custom input form states
  const [newComment, setNewComment] = useState("");
  const [selectedMediaType, setSelectedMediaType] = useState<"photo" | "video" | "none">("none");
  const [senderRole, setSenderRole] = useState<"caregiver" | "owner">("caregiver");
  
  // Preset files simulation
  const [selectedPhotoPreset, setSelectedPhotoPreset] = useState("Foto: Thor brincando com a bolinha azul 🥎");
  const [selectedVideoPreset, setSelectedVideoPreset] = useState("Vídeo: Thor fazendo truque de dar a pata 🐾 (0:12)");

  const photoPresets = [
    "Foto: Thor saltando atrás do frisbee 🥏",
    "Foto: Thor deitado pegando um solzinho no gramado ☀️",
    "Foto: Thor cansado e rindo com a língua de fora 👅",
    "Foto: Thor lambendo a câmera bem de perto 📸"
  ];

  const videoPresets = [
    "Vídeo: Thor correndo em câmera lenta no Parque Barigui 🏃‍♂️ (0:08)",
    "Vídeo: Thor interagindo com outros pets no parquinho 🦮 (0:22)",
    "Vídeo: Hora do lanchinho e sentando sob comando 🍖 (0:15)",
    "Vídeo: Thor tomando banho de mangueira super refrescante 💦 (0:10)"
  ];

  // Live stream for media & comments
  const [mediaComments, setMediaComments] = useState<MediaComment[]>([
    {
      id: "comment-1",
      author: "Ana Silva",
      role: "caregiver",
      time: "16:45",
      comment: "Thor está se comportando maravilhosamente bem! Fizemos uma bela caminhada e agora ele está curtindo um descansinho refrescante. Olhem só como ele adora o brinquedo novo!",
      mediaType: "photo",
      mediaName: "Foto: Thor brincando com a bolinha azul 🥎",
      mediaIcon: "🥎",
      mediaColor: "from-blue-500/20 to-indigo-500/20"
    },
    {
      id: "comment-2",
      author: "Ana Silva",
      role: "caregiver",
      time: "15:30",
      comment: "Vídeo rápido da nossa sessão de treinos de hoje à tarde. Ele aprendeu super rápido a sentar e dar a pata sob comando de voz! Um orgulho de aluno.",
      mediaType: "video",
      mediaName: "Vídeo: Thor fazendo truque de dar a pata 🐾 (0:12)",
      mediaIcon: "🐾",
      mediaColor: "from-rose-500/20 to-amber-500/20"
    },
    {
      id: "comment-3",
      author: ownerName || "Carlos (Tutor)",
      role: "owner",
      time: "15:40",
      comment: "Que vídeo perfeito! Ele é muito apegado a petiscos. Fico muito feliz em ver como ele está alegre com você, Ana. Obrigado pela entrega!",
      mediaType: null
    },
    {
      id: "comment-4",
      author: "Ana Silva",
      role: "caregiver",
      time: "13:15",
      comment: "Almoço servido e devorado! Ele tomou bastante água e tirou um cochilo gostoso de quase uma hora na caminha.",
      mediaType: "photo",
      mediaName: "Foto: Thor dormindo igual um anjinho no tapete 😴",
      mediaIcon: "😴",
      mediaColor: "from-purple-500/20 to-pink-500/20"
    }
  ]);

  // Dynamic lists of logged activities
  const [events, setEvents] = useState<ActivityEvent[]>([
    { time: "16:45", status: "Mídia Enviada", description: "Foto 'Thor brincando com a bolinha azul 🥎' postada no diário de bordo.", type: "health", icon: "📸" },
    { time: "16:20", status: "Passeio do Dia", description: "Passeando pelo gramado do Parque Barigui, socializando com outros pets.", type: "walk", icon: "🌳" },
    { time: "15:30", status: "Vídeo de Treinamento", description: "Vídeo demonstrativo de obediência e agilidade cadastrado com sucesso.", type: "walk", icon: "📹" },
    { time: "15:15", status: "Alimentação", description: "Ração premium servida e devorada por completo. Bebeu 250ml de água fria.", type: "food", icon: "🍖" },
    { time: "13:30", status: "Check-in de Saúde", description: "Temperatura normal, batimentos excelentes e pelagem higienizada.", type: "health", icon: "🩺" }
  ]);

  // Handle fake status simulation
  const handleSimulateUpdate = () => {
    setIsRefreshing(true);
    onTriggerFeedback("🐾 Sincronizando com os sensores IoT do pet e carregamento de novas mídias campestres...");

    setTimeout(() => {
      // Create a new random event to append
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      
      const potentialEvents: ActivityEvent[] = [
        { time: timeStr, status: "Passeio", description: "Brincando de buscar bolinha de tênis. Está super entusiasmado!", type: "walk", icon: "🎾" },
        { time: timeStr, status: "Alimentação", description: "Recebeu um ossinho desidratado natural de excelente absorção digestiva.", type: "food", icon: "🥩" },
        { time: timeStr, status: "Hidratação", description: "Água limpa reabastecida. Thor se mantendo super hidratado sob temperatura de 24°C.", type: "health", icon: "💧" }
      ];

      const chosen = potentialEvents[Math.floor(Math.random() * potentialEvents.length)];
      
      setGpsLatitude(prev => prev + (Math.random() - 0.5) * 0.0015);
      setGpsLongitude(prev => prev + (Math.random() - 0.5) * 0.0015);
      
      setPetStatus(chosen.status + " - " + chosen.description.substring(0, 30));
      setEvents(prev => [chosen, ...prev]);
      
      setIsRefreshing(false);
      onTriggerFeedback("🌟 Dispositivo atualizado! Novas informações recebidas online.");
    }, 1000);
  };

  // Add Comment With Optional Media
  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) {
      onTriggerFeedback("⚠️ Por favor, digite um comentário antes de enviar.");
      return;
    }

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    // Choose selected media metadata if applicable
    let mediaName: string | undefined;
    let mediaIcon = "🐶";
    let mediaColor = "from-emerald-500/20 to-teal-500/20";

    if (selectedMediaType === "photo") {
      mediaName = selectedPhotoPreset;
      mediaIcon = "📸";
      mediaColor = "from-blue-500/20 to-cyan-500/10";
    } else if (selectedMediaType === "video") {
      mediaName = selectedVideoPreset;
      mediaIcon = "🎥";
      mediaColor = "from-amber-500/20 to-orange-500/10";
    }

    const newCommentObj: MediaComment = {
      id: `comment-${Date.now()}`,
      author: senderRole === "caregiver" ? "Ana Silva (Cuidadora)" : (ownerName || "Tutor do Thor"),
      role: senderRole,
      time: timeStr,
      comment: newComment.trim(),
      mediaType: selectedMediaType === "none" ? null : selectedMediaType,
      mediaName,
      mediaIcon,
      mediaColor
    };

    // Prepend to list
    setMediaComments(prev => [newCommentObj, ...prev]);

    // Add activity log
    if (selectedMediaType !== "none") {
      const logObj: ActivityEvent = {
        time: timeStr,
        status: senderRole === "caregiver" ? "Cuidador Postou Mídia" : "Tutor Comentou",
        description: selectedMediaType === "photo" 
          ? `Foto enviada: "${mediaName}" com observação.` 
          : `Vídeo enviado: "${mediaName}" com observação.`,
        type: "health",
        icon: selectedMediaType === "photo" ? "📸" : "📹"
      };
      setEvents(prev => [logObj, ...prev]);
    }

    // Feedback
    onTriggerFeedback(`✅ Novo comentário publicado como ${senderRole === "caregiver" ? "Cuidador" : "Tutor"}!`);

    // Reset inputs
    setNewComment("");
    setSelectedMediaType("none");
    
    // Cycle presets so next upload gets different mock info
    const randomIdx = Math.floor(Math.random() * photoPresets.length);
    setSelectedPhotoPreset(photoPresets[randomIdx]);
    setSelectedVideoPreset(videoPresets[randomIdx]);
  };

  const handleDeleteComment = (id: string) => {
    setMediaComments(prev => prev.filter(c => c.id !== id));
    onTriggerFeedback("🗑️ Registro de atualização removido com sucesso.");
  };

  if (!isOpen) return null;

  // Filter lists of photos and videos for quick display
  const photoMedia = mediaComments.filter(m => m.mediaType === "photo");
  const videoMedia = mediaComments.filter(m => m.mediaType === "video");

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto" 
        id="track-pet-modal-overlay"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="w-full max-w-4xl bg-zinc-950 border-2 border-cyan-500/40 rounded-[2rem] overflow-hidden flex flex-col shadow-2xl shadow-cyan-500/10 my-8 relative text-left bg-grid-pattern font-sans"
          id="track-pet-modal-card"
        >
          {/* Header */}
          <div className="p-6 bg-slate-950/80 border-b border-cyan-950/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-lg select-none shadow-md shadow-cyan-500/5">
                📡
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest text-cyan-400 font-extrabold block flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  SISTEMA DE TELEMETRIA ESPACIAL v4.0
                </span>
                <h3 className="text-base font-display font-bold text-white leading-tight uppercase tracking-wider">Painel de Acompanhamento do Pet</h3>
              </div>
            </div>
            
            <button
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-xl transition-colors cursor-pointer border border-transparent hover:border-cyan-500/20"
              aria-label="Voltar para a página principal"
              id="track-pet-close-btn"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Pet Information Ribbon */}
          <div className="px-6 py-4 bg-zinc-950/90 border-b border-cyan-950/20 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
            <div className="space-y-1">
              <span className="text-cyan-500/60 text-[9px] uppercase tracking-widest block font-bold">// DISPOSITIVO_ID</span>
              <strong className="text-zinc-200 block md:text-sm font-sans">{petName} 🦮 ({petSpecies})</strong>
            </div>
            <div className="space-y-1 border-l border-cyan-950/30 pl-4">
              <span className="text-cyan-500/60 text-[9px] uppercase tracking-widest block font-bold">// OPERADOR_PARCEIRO</span>
              <strong className="text-zinc-200 block truncate md:text-sm font-sans" title={caregiverName}>
                {caregiverName.split(" (")[0]}
              </strong>
            </div>
            <div className="space-y-1 border-l border-cyan-950/30 pl-4">
              <span className="text-cyan-500/60 text-[9px] uppercase tracking-widest block font-bold">// SINAIS_VITAIS</span>
              <strong className="text-cyan-400 font-mono block md:text-sm flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse inline" /> 88 bpm (CRÍTICO_NIVEL_OTIMO)
              </strong>
            </div>
            <div className="space-y-1 border-l border-cyan-950/30 pl-4">
              <span className="text-cyan-500/60 text-[9px] uppercase tracking-widest block font-bold">// TELEMETRY_ATTACH</span>
              <strong className="text-cyan-400 font-mono block md:text-sm">
                {photoMedia.length} CH-IMG / {videoMedia.length} FL-VID
              </strong>
            </div>
          </div>

          {/* Navigation tabs */}
          <div className="px-6 pt-3 bg-zinc-950/50 border-b border-cyan-950/20 flex gap-2 font-display">
            {[
              { id: "media_comments", label: "MULTIMÍDIA & CHAT COGNITIVO", icon: <Camera className="w-3.5 h-3.5 text-cyan-400" /> },
              { id: "status", label: "POSICIONAMENTO GPS & SATÉLITE", icon: <Compass className="w-3.5 h-3.5 text-cyan-400" /> },
              { id: "history", label: "LOG GERAL DE COMANDO", icon: <Activity className="w-3.5 h-3.5 text-amber-500" /> }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-3 px-3 relative text-xs font-bold cursor-pointer transition-colors flex items-center gap-2 tracking-wider
                  ${activeTab === tab.id ? "text-cyan-400 font-extrabold" : "text-zinc-400 hover:text-white"}`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {activeTab === tab.id && (
                  <motion.div 
                    layoutId="activeTrackTabGlow" 
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.8)]" 
                  />
                )}
              </button>
            ))}
          </div>

          {/* Content Body */}
          <div className="p-6 overflow-y-auto max-h-[60vh] space-y-6">
            
            {/* TAB INTERACTIVE MEDIA & COMMENTS (PRIMARY USER ATTACHMENT ACTION) */}
            {activeTab === "media_comments" && (
              <div className="space-y-6" id="track-tab-media-comments">
                
                {/* Visual section label */}
                <div className="flex justify-between items-center bg-zinc-950/90 p-4 border border-cyan-950/25 rounded-2xl">
                  <div>
                    <h4 className="text-sm font-display font-semibold text-white flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                      REGISTRO SATELLITE MULTIMÍDIA DO COLO DO PET
                    </h4>
                    <p className="text-[11px] text-zinc-400 mt-0.5 font-sans">
                      Imagens capturadas e registros cronológicos transmitidos em tempo de clock real do colar inteligente.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleSimulateUpdate}
                    disabled={isRefreshing}
                    className="p-2.5 bg-zinc-900 hover:bg-zinc-800 border border-[#06b6d4]/20 rounded-xl text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                    title="Carregar fotos adicionais"
                  >
                    <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`} />
                  </button>
                </div>

                {/* 1. SEÇÃO DE FOTOS E VÍDEOS ENVIADOS */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-bold block">
                    📸 Galeria de Mídias Atuais (Arraste ou Selecione)
                  </span>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Photos Preview Card container */}
                    <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-2xl space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-zinc-300 flex items-center gap-1.5">
                          <ImageIcon className="w-3.5 h-3.5 text-blue-400" />
                          Fotos Recentes ({photoMedia.length})
                        </span>
                        <span className="text-[9px] font-mono text-zinc-500">Clique para ampliar</span>
                      </div>

                      {photoMedia.length === 0 ? (
                        <div className="h-32 rounded-xl border border-dashed border-zinc-850 flex flex-col items-center justify-center text-zinc-600 text-[11px]">
                          <span>Nenhuma foto postada hoje</span>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-2">
                          {photoMedia.map((m) => (
                            <div 
                              key={m.id}
                              onClick={() => {
                                setOpenedMedia({
                                  type: "photo",
                                  title: m.mediaName || "Foto do Thor",
                                  time: m.time,
                                  author: m.author,
                                  emoji: m.mediaIcon || "🥎",
                                  description: m.comment
                                });
                                setIsLiked(false);
                                setPhotoFilter("normal");
                                onTriggerFeedback(`💡 Visualizando arquivo de imagem completo: "${m.mediaName}"`);
                              }}
                              className="group cursor-pointer rounded-xl overflow-hidden border border-zinc-850 p-2 bg-zinc-900/50 hover:border-zinc-700 transition-all flex flex-col justify-between aspect-square"
                            >
                              <div className="bg-zinc-950 rounded-lg flex items-center justify-center text-3xl h-2/3">
                                {m.mediaIcon || "📸"}
                              </div>
                              <div className="p-1">
                                <p className="text-[9px] text-zinc-300 truncate font-semibold font-mono leading-tight">{m.mediaName}</p>
                                <span className="text-[8px] text-zinc-500 font-mono block mt-0.5">{m.time} por {m.author.split(" ")[0]}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Videos Preview Card container */}
                    <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-2xl space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-zinc-300 flex items-center gap-1.5">
                          <Video className="w-3.5 h-3.5 text-rose-400" />
                          Gravador de Vídeos ({videoMedia.length})
                        </span>
                        <span className="text-[9px] font-mono text-zinc-500">Simulador de Filmes</span>
                      </div>

                      {videoMedia.length === 0 ? (
                        <div className="h-32 rounded-xl border border-dashed border-zinc-850 flex flex-col items-center justify-center text-zinc-600 text-[11px]">
                          <span>Nenhum vídeo gravado hoje</span>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-2">
                          {videoMedia.map((m) => (
                            <div 
                              key={m.id}
                              onClick={() => {
                                setOpenedMedia({
                                  type: "video",
                                  title: m.mediaName || "Vídeo de Treinamento",
                                  time: m.time,
                                  author: m.author,
                                  emoji: m.mediaIcon || "📹",
                                  description: m.comment
                                });
                                setIsPlaying(true);
                                setCurrentTime(0);
                                setIsLiked(false);
                                onTriggerFeedback(`🎥 Reproduzindo gravação de vídeo em tempo real: "${m.mediaName}"`);
                              }}
                              className="group cursor-pointer rounded-xl overflow-hidden border border-zinc-850 p-2 bg-rose-950/10 hover:border-zinc-750 transition-all flex flex-col justify-between aspect-square"
                            >
                              <div className="bg-zinc-950 rounded-lg flex items-center justify-center text-3xl h-2/3 relative">
                                {m.mediaIcon || "🎥"}
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity">
                                  <div className="w-7 h-7 rounded-full bg-rose-600 flex items-center justify-center text-[10px] text-white font-bold ml-0.5 animate-pulse">
                                    ▶
                                  </div>
                                </div>
                              </div>
                              <div className="p-1">
                                <p className="text-[9px] text-zinc-300 truncate font-semibold font-mono leading-tight">{m.mediaName}</p>
                                <span className="text-[8px] text-zinc-500 font-mono block mt-0.5">{m.time} por {m.author.split(" ")[0]}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* 2. FORMULÁRIO DE COMENTÁRIOS E EVOLUÇÃO (Com seletor de papel e mídias) */}
                <div className="bg-gradient-to-br from-zinc-950 to-zinc-900 p-5 rounded-3xl border border-zinc-850 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-900 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold bg-blue-600/10 border border-blue-500/20 text-blue-400 px-2 py-1 rounded-lg">
                        Área de Interação Segura
                      </span>
                      <h4 className="text-xs font-bold text-white">Anexar Novo Registro de Atividades</h4>
                    </div>
                    
                    {/* Role selector to easily simulate caregiver posting or tutor replying */}
                    <div className="flex gap-1.5 self-end">
                      <button
                        type="button"
                        onClick={() => {
                          setSenderRole("caregiver");
                          onTriggerFeedback("Simulador configurado para: Ana Silva (Cuidadora)");
                        }}
                        className={`px-2.5 py-1 text-[10px] font-bold rounded-lg cursor-pointer transition-all border ${
                          senderRole === "caregiver"
                            ? "bg-blue-600 text-white border-blue-500"
                            : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200"
                        }`}
                      >
                        Sou a Cuidadora
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSenderRole("owner");
                          onTriggerFeedback("Simulador configurado para você (Tutor)");
                        }}
                        className={`px-2.5 py-1 text-[10px] font-bold rounded-lg cursor-pointer transition-all border ${
                          senderRole === "owner"
                            ? "bg-emerald-600 text-white border-emerald-500"
                            : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200"
                        }`}
                      >
                        Sou o Tutor
                      </button>
                    </div>
                  </div>

                  <form onSubmit={handleAddComment} className="space-y-4">
                    {/* Comment feed input block */}
                    <div>
                      <label className="block text-[10px] font-mono text-cyan-400 uppercase font-bold mb-1.5 tracking-widest">
                        // COMM_TRANSMIT_PAYLOAD // DATA_LOG
                      </label>
                      <textarea
                        required
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder={
                          senderRole === "caregiver"
                             ? "EX: TRANSMISSÃO DO PROTOCOLO_ATIVO... Sinais vitais sob total estabilidade."
                             : "EX: SOLICITAÇÃO DE VERIFICAÇÃO... Por favor, confirme a ingestão do nutriente e hidratação."
                        }
                        rows={3}
                        className="w-full bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl px-4 py-3 text-xs text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 focus:shadow-[0_0_10px_rgba(6,182,212,0.3)] transition-all font-mono"
                      />
                    </div>

                    {/* Media Type Attachment selection */}
                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase font-semibold">
                        📎 Deseja anexar Foto ou Vídeo? (Evidência do pet)
                      </label>
                      
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedMediaType("none");
                            onTriggerFeedback("Nenhuma mídia anexada.");
                          }}
                          className={`py-2 px-3 rounded-xl text-left border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                            selectedMediaType === "none"
                              ? "bg-zinc-900 text-white border-zinc-700 font-bold"
                              : "bg-zinc-950 text-zinc-500 border-zinc-900/60 hover:text-zinc-300"
                          }`}
                        >
                          ❌ Sem Mídia
                        </button>
                        
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedMediaType("photo");
                            onTriggerFeedback(`Anexando arquivo fotográfico: ${selectedPhotoPreset}`);
                          }}
                          className={`py-2 px-3 rounded-xl text-left border text-xs font-semibold flex items-center justify-between gap-1 transition-all cursor-pointer ${
                            selectedMediaType === "photo"
                              ? "bg-blue-600/15 text-blue-300 border-blue-500 animate-pulse font-bold"
                              : "bg-zinc-950 text-zinc-500 border-zinc-900/60 hover:text-zinc-300"
                          }`}
                        >
                          <span className="flex items-center gap-1.5">
                            <ImageIcon className="w-3.5 h-3.5 text-blue-400" />
                            <span>Adicionar Foto</span>
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedMediaType("video");
                            onTriggerFeedback(`Anexando arquivo de vídeo: ${selectedVideoPreset}`);
                          }}
                          className={`py-2 px-3 rounded-xl text-left border text-xs font-semibold flex items-center justify-between gap-1 transition-all cursor-pointer ${
                            selectedMediaType === "video"
                              ? "bg-rose-600/15 text-rose-300 border-rose-500 animate-pulse font-bold"
                              : "bg-zinc-950 text-zinc-500 border-zinc-900/60 hover:text-zinc-300"
                          }`}
                        >
                          <span className="flex items-center gap-1.5">
                            <Video className="w-3.5 h-3.5 text-rose-400" />
                            <span>Adicionar Vídeo</span>
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Preset details for realism if media selected */}
                    {selectedMediaType !== "none" && (
                      <div className="p-3.5 bg-zinc-950/90 rounded-xl border-2 border-cyan-500/25 space-y-2 text-xs">
                        <label className="block text-[10px] font-mono text-cyan-500 uppercase font-bold tracking-wider">
                          {selectedMediaType === "photo" ? "// STATIC_IMAGERY_ATTACHMENT_NODE" : "// CINEMATIC_STREAM_ATTACHMENT_NODE"}
                        </label>
                        
                        <div className="flex flex-col sm:flex-row gap-2">
                          <select
                            value={selectedMediaType === "photo" ? selectedPhotoPreset : selectedVideoPreset}
                            onChange={(e) => {
                              if (selectedMediaType === "photo") {
                                setSelectedPhotoPreset(e.target.value);
                              } else {
                                setSelectedVideoPreset(e.target.value);
                              }
                              onTriggerFeedback(`Anexo alterado para: ${e.target.value}`);
                            }}
                            className="bg-zinc-950 border-2 border-cyan-500/20 text-cyan-400 text-xs rounded-lg p-2 focus:outline-none flex-grow font-mono cursor-pointer focus:border-cyan-400"
                          >
                            {(selectedMediaType === "photo" ? photoPresets : videoPresets).map((p, idx) => (
                              <option key={idx} value={p}>{p}</option>
                            ))}
                          </select>
                          <div className="text-[10px] text-cyan-500/60 leading-tight self-center font-mono font-bold uppercase tracking-wider">
                            {selectedMediaType === "photo" ? "PNG • QUAD_HD_SECURE" : "MP4 • H264_STREAM"}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Submit Comment Button */}
                    <div className="flex justify-end pt-2">
                      <button
                        type="submit"
                        className="py-2.5 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs transition-colors flex items-center gap-2 cursor-pointer shadow-md shadow-blue-500/10"
                        id="submit-media-comment"
                      >
                        <Send className="w-3.5 h-3.5 text-white" />
                        <span>Publicar Comentário com Anexo</span>
                      </button>
                    </div>
                  </form>
                </div>

                {/* 3. COMENTÁRIOS DE EVIDÊNCIA DEBAIXO DA GALERIA */}
                <div className="space-y-4">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold block">
                    💬 Linha do Tempo e Comentários das Cuidadores (GUARDIAN DIÁRIO)
                  </span>

                  <div className="space-y-3.5">
                    {mediaComments.map((comObj) => (
                      <div 
                        key={comObj.id}
                        className={`p-4 rounded-2xl border ${
                          comObj.role === "caregiver" 
                            ? "bg-zinc-950 border-zinc-900" 
                            : "bg-blue-950/20 border-blue-900/30"
                        } space-y-3.5`}
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-2.5">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold leading-none ${
                              comObj.role === "caregiver" ? "bg-blue-600/20 text-blue-400" : "bg-emerald-600/20 text-emerald-400"
                            }`}>
                              {comObj.role === "caregiver" ? <User className="w-4 h-4" /> : "👤"}
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-bold text-zinc-100">{comObj.author}</span>
                                <span className={`text-[8px] uppercase tracking-wider px-1.5 py-0.5 rounded-md font-mono font-bold ${
                                  comObj.role === "caregiver" 
                                    ? "bg-blue-500/10 text-blue-400 border border-blue-500/10" 
                                    : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/10"
                                }`}>
                                  {comObj.role === "caregiver" ? "Cuidador" : "Tutor"}
                                </span>
                              </div>
                              <p className="text-[10px] text-zinc-500 mt-0.5">{comObj.time}</p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleDeleteComment(comObj.id)}
                            className="p-1 text-zinc-600 hover:text-rose-400 rounded transition-colors cursor-pointer"
                            title="Apagar este registro"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Comment message */}
                        <p className="text-xs text-zinc-300 leading-relaxed font-sans pl-1">
                          {comObj.comment}
                        </p>

                        {/* Optional Attached Media Preview right below comment */}
                        {comObj.mediaType && (
                          <div className={`mt-2 p-3.5 bg-gradient-to-r ${comObj.mediaColor} border border-zinc-800 rounded-xl flex items-center gap-3 justify-between`}>
                            <div className="flex items-center gap-3">
                              <span className="text-2xl select-none">{comObj.mediaIcon || "💎"}</span>
                              <div>
                                <p className="text-[8px] font-mono text-zinc-400 uppercase tracking-widest">{comObj.mediaType === "photo" ? "FOTO EM ANEXO" : "VÍDEO EM ANEXO"}</p>
                                <span className="text-xs font-bold text-zinc-200 block font-mono leading-tight">{comObj.mediaName}</span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setOpenedMedia({
                                  type: comObj.mediaType === "photo" ? "photo" : "video",
                                  title: comObj.mediaName || "Mídia do Thor",
                                  time: comObj.time,
                                  author: comObj.author,
                                  emoji: comObj.mediaIcon || "🐶",
                                  description: comObj.comment
                                });
                                if (comObj.mediaType === "photo") {
                                  setIsLiked(false);
                                  setPhotoFilter("normal");
                                  onTriggerFeedback(`🖼️ Carregando imagem de alta resolução: ${comObj.mediaName}`);
                                } else {
                                  setIsPlaying(true);
                                  setCurrentTime(0);
                                  setIsLiked(false);
                                  onTriggerFeedback(`🎥 Iniciando player do vídeo em tempo real: ${comObj.mediaName}`);
                                }
                              }}
                              className="px-3 py-1.5 bg-[#12131a] hover:bg-[#1a1c27] text-zinc-300 hover:text-white border border-zinc-800 text-[10px] font-bold font-mono rounded-lg transition-colors cursor-pointer"
                            >
                              Ver {comObj.mediaType === "photo" ? "Foto" : "Vídeo"}
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* TAB: GPS LATITUDE LANDSCAPE & TELEMETRY */}
            {activeTab === "status" && (
              <div className="space-y-4" id="track-tab-status">
              {(() => {
                // Calculate relative positions on a scale of 0 to 100 mapped to the actual GPS coordinates
                // Center coordinates: Lat -25.4290, Lng -49.2671
                const cartographyX = Math.max(15, Math.min(85, 50 + (gpsLongitude - (-49.2671)) * 38000));
                const cartographyY = Math.max(15, Math.min(85, 50 - (gpsLatitude - (-25.4290)) * 38000));

                const trackTheme = {
                  emerald: {
                    color: "#10b981",
                    colorMuted: "rgba(16, 185, 129, 0.2)",
                    border: "border-emerald-500/30",
                    shadow: "shadow-[0_0_30px_rgba(16,185,129,0.15)]",
                    text: "text-emerald-400",
                    bgMuted: "bg-emerald-500/10",
                    borderMuted: "border-emerald-400/30",
                    accent: "text-emerald-400",
                    glow: "rgba(16,185,129,0.5)",
                    riverStroke: "#047857",
                    riverBorder: "#34d399",
                    dotBorder: "border-emerald-400",
                    pingBg: "bg-emerald-400",
                    dotColor: "#10b981"
                  },
                  cyan: {
                    color: "#06b6d4",
                    colorMuted: "rgba(6, 182, 212, 0.2)",
                    border: "border-cyan-500/30",
                    shadow: "shadow-[0_0_30px_rgba(6,182,212,0.15)]",
                    text: "text-cyan-400",
                    bgMuted: "bg-cyan-500/10",
                    borderMuted: "border-cyan-400/30",
                    accent: "text-sky-400",
                    glow: "rgba(6,182,212,0.5)",
                    riverStroke: "#0891b2",
                    riverBorder: "#22d3ee",
                    dotBorder: "border-cyan-400",
                    pingBg: "bg-cyan-400",
                    dotColor: "#06b6d4"
                  },
                  amber: {
                    color: "#f59e0b",
                    colorMuted: "rgba(245, 158, 11, 0.2)",
                    border: "border-amber-500/30",
                    shadow: "shadow-[0_0_30px_rgba(245,158,11,0.15)]",
                    text: "text-amber-400",
                    bgMuted: "bg-amber-500/10",
                    borderMuted: "border-amber-400/30",
                    accent: "text-orange-400",
                    glow: "rgba(245,158,11,0.5)",
                    riverStroke: "#d97706",
                    riverBorder: "#fbbf24",
                    dotBorder: "border-amber-400",
                    pingBg: "bg-amber-400",
                    dotColor: "#f59e0b"
                  }
                }[trackStyle];

                return (
                  <div className="space-y-4">
                    {/* Top Bar Map Controls & Info */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-zinc-950 p-4 border border-zinc-900 rounded-2xl">
                      <div className="space-y-0.5">
                        <h4 className="text-xs font-bold text-white flex items-center gap-1.5 uppercase font-mono tracking-wider">
                          <span className={`w-2.5 h-2.5 rounded-full ${trackTheme.pingBg} animate-pulse`} />
                          Rastreador Satelital em Tempo Real
                        </h4>
                        <p className="text-[10px] text-zinc-500">
                          Dispositivo IoT acoplado à coleira do Thor retransmite dados via rede 5G privada.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {/* Interactive Sonar Sweep Trigger */}
                        <button
                          type="button"
                          onClick={() => {
                            playGpsSynth("sonar");
                            onTriggerFeedback("📡 Varredura acústica multiespectral iniciada. Enviando pulso sonar...");
                          }}
                          className="px-2.5 py-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl text-[10px] font-mono text-zinc-350 hover:text-white flex items-center gap-1 transition-all"
                        >
                          🔊 Varredura Sonar
                        </button>

                        <div className="px-2.5 py-1 bg-zinc-900 rounded-xl border border-zinc-800 text-[10px] font-mono text-zinc-400">
                          Sinal: <span className="text-emerald-400 font-bold">98% (Excelente)</span>
                        </div>
                        <div className="px-2.5 py-1 bg-zinc-900 rounded-xl border border-zinc-800 text-[10px] font-mono text-zinc-400">
                          Bateria: <span className="text-blue-400 font-bold">🔋 94%</span>
                        </div>
                      </div>
                    </div>

                    {/* Cybernetic Theme Filter Selector & Autonomous Recon Drone Controller */}
                    <div className="flex flex-col sm:flex-row justify-between gap-3 p-4 bg-zinc-950 border border-zinc-900 rounded-2xl text-xs font-mono">
                      <div className="space-y-2">
                        <span className="text-zinc-500 text-[9px] uppercase tracking-widest block font-bold">// FILTROS_HOLOGRAFICOS //</span>
                        <div className="flex gap-2">
                          {(["emerald", "cyan", "amber"] as const).map((style) => (
                            <button
                              key={style}
                              onClick={() => {
                                setTrackStyle(style);
                                playGpsSynth("radar_ping");
                                onTriggerFeedback(`🌌 Filtro de cartografia alterado para: ${style.toUpperCase()}`);
                              }}
                              className={`px-3 py-1 text-[10px] uppercase font-bold rounded-lg border transition-all cursor-pointer ${
                                trackStyle === style
                                  ? style === "emerald"
                                    ? "bg-emerald-500/20 text-emerald-400 border-emerald-400"
                                    : style === "cyan"
                                    ? "bg-cyan-500/20 text-cyan-400 border-cyan-400"
                                    : "bg-amber-500/20 text-amber-400 border-amber-400"
                                  : "bg-zinc-900 text-zinc-450 border-zinc-800 hover:text-zinc-200"
                              }`}
                            >
                              {style === "emerald" ? "🟢 Emerald" : style === "cyan" ? "🔵 Cyan" : "🟡 Amber"}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <span className="text-zinc-500 text-[9px] uppercase tracking-widest block font-bold">// RECON_DRONE_PILOT //</span>
                        <button
                          type="button"
                          onClick={startDroneRecon}
                          className={`px-3 py-1.5 rounded-lg font-bold text-[10px] tracking-wider uppercase transition-all flex items-center gap-1.5 border cursor-pointer ${
                            droneStatus !== "idle"
                              ? "bg-rose-600 text-white border-rose-500 animate-pulse"
                              : "bg-zinc-900 hover:bg-zinc-850 text-cyan-400 border-cyan-500/30"
                          }`}
                        >
                          🛸 {droneStatus !== "idle" ? "Recolher Drone" : "Lançar Drone Recon"}
                        </button>
                      </div>
                    </div>

                    {/* Upgraded Premium Simulated Dynamic Map View */}
                    <div className={`relative rounded-3xl overflow-hidden h-[340px] border-2 ${trackTheme.border} bg-[#04060a] flex items-center justify-center ${trackTheme.shadow} transition-all duration-700`}>
                      
                      {/* Embedded Hyper-Futuristic CSS Keyframe Animations */}
                      <style dangerouslySetInnerHTML={{ __html: `
                        @keyframes scanline-vertical {
                          0% { top: -10%; opacity: 0; }
                          20% { opacity: 0.8; }
                          80% { opacity: 0.8; }
                          100% { top: 110%; opacity: 0; }
                        }
                        @keyframes bracket-ping-scifi {
                          0% { transform: scale(0.6); opacity: 0.8; }
                          50% { opacity: 1; }
                          100% { transform: scale(1.6); opacity: 0; }
                        }
                        @keyframes radar-swirl {
                          from { transform: rotate(0deg); }
                          to { transform: rotate(360deg); }
                        }
                        @keyframes target-blink {
                          0%, 100% { border-color: ${trackTheme.color}; box-shadow: 0 0 10px ${trackTheme.color}66; }
                          50% { border-color: #38bdf8; box-shadow: 0 0 20px #38bdf8; }
                        }
                        .animate-scanline-vertical {
                          position: absolute;
                          left: 0;
                          width: 100%;
                          height: 8px;
                          background: linear-gradient(to bottom, transparent, ${trackTheme.color}, transparent);
                          box-shadow: 0 0 15px ${trackTheme.color};
                          animation: scanline-vertical 5s cubic-bezier(0.1, 0.8, 0.3, 1) infinite;
                          pointer-events: none;
                        }
                        .animate-scifi-radar-spin {
                          animation: radar-swirl 12s linear infinite;
                        }
                        .animate-target-bracket-pulse {
                          animation: target-blink 2.5s infinite ease-in-out;
                        }
                        .animate-trail-flow {
                          stroke-dasharray: 6 4;
                          animation: dashoffset 1.5s linear infinite;
                        }
                        @keyframes dashoffset {
                          to { stroke-dashoffset: -20; }
                        }
                      `}} />

                      {/* Moving Laser Sweep line */}
                      <div className="animate-scanline-vertical" />

                      {/* Background satellite grid lines */}
                      <div className="absolute inset-0 opacity-15" style={{ backgroundImage: `radial-gradient(${trackTheme.color}50 1px, transparent 1px)`, backgroundSize: "16px 16px" }} />
                      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `linear-gradient(to right, ${trackTheme.color}22 1px, transparent 1px), linear-gradient(to bottom, ${trackTheme.color}22 1px, transparent 1px)`, backgroundSize: "32px 32px" }} />
                      
                      {/* Concentric Signal Rings around primary location */}
                      <div className="absolute w-64 h-64 rounded-full border border-sky-500/5 animate-ping pointer-events-none" style={{ animationDuration: '5s' }} />
                      <div className="absolute w-[450px] h-[450px] rounded-full border border-dashed border-sky-500/10 animate-scifi-radar-spin pointer-events-none" />

                      {/* Radar sweep conics */}
                      <div className="absolute w-[500px] h-[500px] rounded-full animate-scifi-radar-spin pointer-events-none" style={{ backgroundImage: `conic-gradient(from 0deg, transparent 35%, ${trackTheme.color}15 100%)`, animationDuration: '10s' }} />

                      {/* Highly detailed vector street map simulation representing Parque Barigui / Curitiba area */}
                      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-45" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 340" preserveAspectRatio="none">
                        {/* Winding Barigui Lake/River in the center in a nice dark blue-teal tone */}
                        <path d="M 220 0 Q 260 80 250 140 T 230 240 T 260 340" fill="none" stroke="#020617" strokeWidth="26" className="opacity-50" />
                        <path d="M 220 0 Q 260 80 250 140 T 230 240 T 260 340" fill="none" stroke={trackTheme.riverStroke} strokeWidth="14" className="opacity-80" />
                        
                        {/* Neon thermal river borders */}
                        <path d="M 220 0 Q 260 80 250 140 T 230 240 T 260 340" fill="none" stroke={trackTheme.riverBorder} strokeWidth="2" strokeDasharray="4 8" className="opacity-80 animate-pulse" />

                        {/* Main Avenues with solid grid look */}
                        <line x1="0" y1="60" x2="500" y2="120" stroke="#0f172a" strokeWidth="6" />
                        <line x1="0" y1="60" x2="500" y2="120" stroke={trackTheme.color} strokeWidth="1.5" strokeDasharray="8 4" className="opacity-60" />

                        {/* Secondary local walking pathways in the park */}
                        <path d="M 80 280 C 130 250, 180 280, 240 210 S 330 300, 420 220" fill="none" stroke={trackTheme.color} strokeWidth="2" strokeDasharray="4 4" className="opacity-50" />
                        <path d="M 120 70 C 160 120, 200 130, 248 110 S 300 40, 360 80" fill="none" stroke={trackTheme.color} strokeWidth="1" strokeDasharray="3 3" />

                        {/* Grid crosshairs */}
                        <line x1="50" y1="0" x2="50" y2="340" stroke={`${trackTheme.color}44`} strokeWidth="0.5" strokeDasharray="4 4" />
                        <line x1="150" y1="0" x2="150" y2="340" stroke={`${trackTheme.color}44`} strokeWidth="0.5" strokeDasharray="4 4" />
                        <line x1="350" y1="0" x2="350" y2="340" stroke={`${trackTheme.color}44`} strokeWidth="0.5" strokeDasharray="4 4" />
                        <line x1="450" y1="0" x2="450" y2="340" stroke={`${trackTheme.color}44`} strokeWidth="0.5" strokeDasharray="4 4" />
                        <line x1="0" y1="200" x2="500" y2="200" stroke={`${trackTheme.color}44`} strokeWidth="0.5" strokeDasharray="4 4" />
                      </svg>

                      {/* Dynamic line tracing Thor's walk from start point */}
                      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
                        <line 
                          x1="32%" 
                          y1="72%" 
                          x2={`${cartographyX}%`} 
                          y2={`${cartographyY}%`} 
                          stroke={trackTheme.color} 
                          strokeWidth="3.5" 
                          className="animate-trail-flow" 
                        />
                        <circle cx={`${(32 + cartographyX) / 2}%`} cy={`${(72 + cartographyY) / 2}%`} r="30" fill="none" stroke="#38bdf8" strokeWidth="1" strokeDasharray="4 4" className="opacity-30" />
                      </svg>

                      {/* Landmarks / Points of Interest */}
                      <div className={`absolute left-[18%] top-[38%] flex items-center gap-1.5 p-1 px-2.5 bg-zinc-950/95 border-2 ${trackTheme.border} rounded-lg text-[8px] text-zinc-350 font-mono shadow-md z-15`}>
                        <span className={`w-1 h-1 ${trackTheme.pingBg} rounded-full animate-ping`} />
                        <span>TACTICAL_ZONE: PARQUE_BARIGUI</span>
                      </div>

                      <div className={`absolute left-[62%] top-[23%] flex items-center gap-1.5 p-1 px-2.5 bg-zinc-950/95 border-2 ${trackTheme.border} rounded-lg text-[8px] text-zinc-350 font-mono shadow-md z-15`}>
                        <span className="w-1 h-1 bg-sky-400 rounded-full animate-ping" />
                        <span>RECREATIONAL_NODE: ESPACO_PET</span>
                      </div>

                      {/* Caregiver start Location Pin (Clinic/House) */}
                      <div className="absolute left-[32%] top-[72%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-15">
                        <div className="bg-zinc-950 border border-zinc-800 rounded px-1.5 py-0.5 text-[7px] text-zinc-400 font-mono mb-1 tracking-wider uppercase">
                          // DEPLOYMENT_ORIGIN (ANA_CASA)
                        </div>
                        <div className="w-5 h-5 rounded-md bg-zinc-950 border border-indigo-500/50 flex items-center justify-center shadow-lg">
                          <span className="text-[9px]">🏠</span>
                        </div>
                      </div>

                      {/* Dynamic Active Pet Pin (Thor is here!) with Target Lock Bracket */}
                      <div 
                        className="absolute flex flex-col items-center -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ease-out z-25"
                        style={{ left: `${cartographyX}%`, top: `${cartographyY}%` }}
                      >
                        {/* Target bracket rotating indicator */}
                        <div className={`absolute w-[44px] h-[44px] rounded-lg border-2 border-dashed ${trackTheme.dotBorder} animate-spin flex items-center justify-center opacity-70 pointer-events-none`} style={{ animationDuration: '8s' }} />

                        {/* Outer pinging alert circle */}
                        <div className="absolute w-[60px] h-[60px] rounded-full border border-sky-400/30 animate-scifi-radar-spin pointer-events-none" />

                        {/* Interactive Holographic Target Info HUD Overlay */}
                        <div className={`absolute -top-11 bg-zinc-950 border-2 ${trackTheme.borderMuted} rounded-lg px-2 py-1 text-[8px] font-mono font-bold ${trackTheme.text} tracking-wider whitespace-nowrap shadow-lg z-30`}>
                          <span className="flex items-center gap-1">
                            <span className={`w-1.5 h-1.5 rounded-full ${trackTheme.pingBg} animate-ping`} />
                            LOCK_ID: {petName.toUpperCase()} [98% SIGNAL]
                          </span>
                        </div>

                        {/* Main Dot with Target Border */}
                        <div className={`bg-zinc-950 border-2 ${trackTheme.dotBorder} text-white rounded-full p-2 shadow-2xl relative animate-target-bracket-pulse flex items-center justify-center w-9 h-9`}>
                          <span className="text-base block">🦮</span>
                          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-400"></span>
                          </span>
                        </div>
                        
                        <span className={`text-[8px] mt-1.5 bg-zinc-950 border ${trackTheme.borderMuted} ${trackTheme.text} font-mono font-black px-2 py-0.5 rounded uppercase shadow-lg whitespace-nowrap tracking-widest leading-none`}>
                          // UNIT_ACQUIRED [{petName.toUpperCase()}]
                        </span>
                      </div>

                      {/* Destination marker */}
                      <div className="absolute left-[80%] top-[30%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center opacity-85 z-15">
                        <div className="bg-zinc-950 border border-zinc-900 rounded px-1.5 py-0.5 text-[7px] text-zinc-500 font-mono mb-1 tracking-wider uppercase">
                          // TARGET_DESTINATION
                        </div>
                        <div className="w-5 h-5 rounded-md bg-zinc-950 border border-emerald-500/50 flex items-center justify-center">
                          <span className="text-[9px]">🥩</span>
                        </div>
                      </div>

                      {/* HUD Coordinates Display Overlay */}
                      <div className={`absolute bottom-3 left-3 bg-zinc-950 border-2 ${trackTheme.borderMuted} px-3 py-2 rounded-xl text-[9px] ${trackTheme.text} font-mono shadow-2xl flex flex-col gap-0.5 z-20`}>
                        <span className="text-[8px] text-zinc-400 uppercase font-sans font-bold tracking-widest">// COORD_LOCKED //</span>
                        <div className="flex gap-2">
                          <span>LAT: {gpsLatitude.toFixed(6)}° S</span>
                          <span>|</span>
                          <span className="text-sky-400">LNG: {gpsLongitude.toFixed(6)}° W</span>
                        </div>
                      </div>

                      {/* Compass Widget and dynamic speed display */}
                      <div className={`absolute bottom-3 right-3 bg-zinc-950 border-2 ${trackTheme.borderMuted} px-3 py-2 rounded-xl text-[9px] ${trackTheme.text} font-mono shadow-2xl flex items-center gap-2.5 z-20`}>
                        <Compass className={`w-5 h-5 ${trackTheme.text} animate-spin`} style={{ animationDuration: '24s' }} />
                        <div className="flex flex-col select-none text-[8px] leading-tight font-mono">
                          <span className="text-zinc-400 uppercase font-sans font-bold tracking-wider">// PHYS_TELEMETRY</span>
                          <span className="text-white font-bold font-sans mt-0.5 text-[9px]">SPEED: 3.6 KM/H</span>
                          <span className="text-zinc-400">STEPS: 2,140_CYC</span>
                        </div>
                      </div>

                      {/* Satellite Active tag */}
                      <div className={`absolute top-3 left-3 px-2.5 py-1 ${trackTheme.bgMuted} border ${trackTheme.borderMuted} rounded-xl text-[9px] font-bold ${trackTheme.text} font-mono tracking-widest flex items-center gap-1.5 shadow-md z-20`}>
                        <span className={`w-1.5 h-1.5 ${trackTheme.pingBg} rounded-full animate-ping`} />
                        <span>// SATELLITE_LINK: ESTABLISHED [ACC-6M]</span>
                      </div>

                      {/* 🛸 DRONE AUTONOMOUS RECON OVERLAY INTERACTION VIEWS */}
                      {droneStatus === "flying" && (
                        <div className="absolute inset-0 bg-black/75 flex flex-col items-center justify-center z-40 backdrop-blur-sm">
                          <div className="w-16 h-16 rounded-full border-4 border-dashed border-cyan-400 animate-spin flex items-center justify-center text-3xl">
                            🛸
                          </div>
                          <span className="text-xs font-mono text-cyan-400 font-extrabold tracking-widest mt-4 uppercase animate-pulse">
                            // PROJETANDO DRONE DE RECONHECIMENTO EM COORD_LOCK...
                          </span>
                          <div className="w-48 bg-zinc-900 h-1.5 rounded-full overflow-hidden mt-3 border border-zinc-850">
                            <div className="bg-cyan-400 h-full transition-all duration-300" style={{ width: `${droneProgress}%` }} />
                          </div>
                          <span className="text-[10px] font-mono text-zinc-500 mt-2">
                            COLETANDO PARÂMETROS RADAR: {droneProgress}%
                          </span>
                        </div>
                      )}

                      {droneStatus === "scanning" && (
                        <div className="absolute inset-0 bg-black/75 flex flex-col items-center justify-center z-40 backdrop-blur-md">
                          <div className="w-20 h-20 rounded-full border border-rose-500/50 animate-ping absolute" />
                          <span className="text-[10px] font-mono text-rose-400 font-black tracking-widest uppercase">// ESCANEANDO COMPOSIÇÃO BIOLÓGICA_IA //</span>
                          <span className="text-xs text-white font-sans font-bold mt-2">PROCESSANDO SINAIS VITAIS DO {petName.toUpperCase()}</span>
                          <div className="flex gap-1.5 mt-4">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                          </div>
                        </div>
                      )}

                      {droneStatus === "locked" && (
                        <div className="absolute inset-0 bg-black/85 flex flex-col items-center justify-center z-40 p-6 text-center border-4 border-double border-emerald-500/50 m-2 rounded-2xl">
                          <div className="absolute top-2 left-2 text-[8px] font-mono text-emerald-500">LIVE FEED FEEDBACK // MULTISPECTRAL CAMERA</div>
                          <div className="absolute bottom-2 right-2 text-[8px] font-mono text-emerald-500">SYS_OPERATIONAL: 100%</div>
                          
                          <div className="text-4xl animate-bounce">🛰️</div>
                          <h5 className="text-emerald-400 font-mono text-xs font-black tracking-widest uppercase mt-3">// CONEXÃO DE VÍDEO COMPROMETIDA POR SINAL SATELITAL //</h5>
                          <p className="text-[11px] text-zinc-300 mt-1 max-w-sm">
                            Drone de IA fixou com sucesso o colar do {petName}! Coordenadas trancadas a laser. O tutor receberá fotos adicionais no diário de bordo automaticamente.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setDroneStatus("idle");
                              playGpsSynth("success");
                              onTriggerFeedback("Conexão fechada. Monitoramento satelital mantido em segundo plano.");
                            }}
                            className="mt-4 px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-[10px] rounded-lg tracking-wider uppercase transition-colors"
                          >
                            Fechar Feed ao Vivo
                          </button>
                        </div>
                      )}

                    </div>

                    {/* Telemetry Dashboard Stats */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                      <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-2xl">
                        <span className="text-[9px] font-mono text-zinc-500 uppercase block">Distância percorrida</span>
                        <strong className="text-xs sm:text-sm text-zinc-100 font-mono">1.4 km de caminhada</strong>
                      </div>
                      <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-2xl">
                        <span className="text-[9px] font-mono text-zinc-500 uppercase block">Tempo de Atividade</span>
                        <strong className="text-xs sm:text-sm text-zinc-100 font-mono">42 minutos ativo</strong>
                      </div>
                      <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-2xl">
                        <span className="text-[9px] font-mono text-zinc-500 uppercase block">Temperatura do Colar</span>
                        <strong className={`text-xs sm:text-sm ${trackTheme.text} font-mono animate-pulse`}>24.2 °C (Estável)</strong>
                      </div>
                      <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-2xl">
                        <span className="text-[9px] font-mono text-zinc-500 uppercase block">Ambiente geográfico</span>
                        <strong className="text-xs sm:text-sm text-blue-400 font-sans">Gramado Aberto 🌳</strong>
                      </div>
                    </div>
                  </div>
                );
              })()}

                {/* Status Box */}
                <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold font-mono uppercase text-zinc-400 tracking-wider">Status Indicado:</span>
                    <span className="text-[11px] text-zinc-500 font-mono flex items-center gap-1">
                      <Clock className="w-3 h-3 text-zinc-600" />
                      Atualizado agora
                    </span>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-emerald-500/10 border border-emerald-500/20 p-2 text-2xl rounded-xl">
                      🦮
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-zinc-100 sm:text-sm">Thor está sob vigilância dinâmica</h4>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                        Atividade ativa: passeando pelas proximidades do Parque com a monitoria credenciada. Próxima checagem de geolocalização automática em 3 minutos.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Instant Action buttons */}
                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    type="button"
                    onClick={handleSimulateUpdate}
                    disabled={isRefreshing}
                    className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-extrabold text-xs tracking-wider uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/10"
                    id="simulate-refresh"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 text-white ${isRefreshing ? "animate-spin" : ""}`} />
                    <span>Forçar Sincronização GPS</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onTriggerFeedback("💬 Chat com Ana Silva estabelecido! Enviando mensagem instantânea...");
                    }}
                    className="py-2.5 px-4 bg-zinc-900 hover:bg-zinc-850 text-zinc-300 font-bold text-xs rounded-xl border border-zinc-800 hover:text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    id="contact-caregiver"
                  >
                    <MessageSquare className="w-4 h-4 text-blue-400" />
                    <span>Ligar/Falar com Ana</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB: GENERAL LOG OF ACTIVITIES */}
            {activeTab === "history" && (
              <div className="space-y-4" id="track-tab-history">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold font-mono uppercase text-zinc-400 tracking-wider">Linha do Tempo das Atividades de Hoje</span>
                  <button
                    type="button"
                    onClick={handleSimulateUpdate}
                    className="text-xs text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1 font-semibold cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Atualizar Log</span>
                  </button>
                </div>

                {/* Timeline flow */}
                <div className="relative pl-6 border-l border-zinc-850 space-y-5 py-2">
                  {events.map((evt, idx) => (
                    <div key={idx} className="relative">
                      {/* Timeline dot */}
                      <span className="absolute -left-[35px] top-1 px-1 py-0.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm select-none shadow">
                        {evt.icon}
                      </span>

                      <div className="p-3.5 bg-zinc-950/80 border border-zinc-900 hover:border-zinc-850 rounded-2xl transition-all space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-white">{evt.status}</span>
                          <span className="text-[10px] font-mono font-semibold text-blue-400 bg-blue-500/5 px-2 py-0.5 rounded-md border border-blue-500/5">
                            {evt.time}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400 leading-relaxed">{evt.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Footer controls */}
          <div className="p-5 bg-zinc-950 border-t border-zinc-900 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between flex-shrink-0">
            <span className="text-[10px] font-mono text-zinc-500 text-center sm:text-left">
              Chave de segurança criptografada ativa: MP-SEC-X9827B
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 font-bold text-xs rounded-xl cursor-pointer transition-colors text-center"
                id="track-pet-dismiss-btn"
              >
                Fechar Painel
              </button>
            </div>
          </div>
        </motion.div>

        {/* Dynamic Lightbox Photo & Video Viewer */}
        {openedMedia && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md overflow-y-auto" id="media-lightbox-overlay">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col relative text-left"
              id="media-lightbox-card"
            >
              {/* Header */}
              <div className="p-5 border-b border-zinc-900 bg-slate-950/40 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {openedMedia.type === "photo" ? (
                    <ImageIcon className="w-4 h-4 text-blue-400" />
                  ) : (
                    <Video className="w-4 h-4 text-rose-500" />
                  )}
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">
                    {openedMedia.type === "photo" ? "Visualizador de Imagens" : "Reprodutor de Vídeo Interativo"}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setOpenedMedia(null);
                    setIsPlaying(false);
                  }}
                  className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg transition-colors cursor-pointer"
                  aria-label="Voltar para a galeria"
                  id="close-lightbox-btn"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body Area */}
              <div className="p-6 space-y-4">
                
                {/* The Media Screen Component */}
                <div className="relative rounded-2xl overflow-hidden aspect-video bg-zinc-900 flex flex-col items-center justify-center border border-zinc-800 shadow-inner">
                  
                  {/* PHOTO PORTRAIT SIMULATOR */}
                  {openedMedia.type === "photo" && (
                    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                      <div className={`absolute inset-0 bg-gradient-to-br from-amber-500/10 via-emerald-600/5 to-indigo-500/10 transition-all ${
                        photoFilter === "normal" ? "" :
                        photoFilter === "cinematic" ? "contrast-[1.1] saturate-[1.25] brightness-[0.9]" :
                        photoFilter === "warm" ? "sepia-[0.3] hue-rotate-[10deg] saturate-[1.1] brightness-[1.02]" :
                        photoFilter === "cyberpunk" ? "hue-rotate-[140deg] saturate-[1.8] brightness-[1.1] contrast-[1.1]" :
                        "grayscale-[1] contrast-[1.25]"
                      }`} />
                      
                      {/* Dog Avatar */}
                      <div className="relative flex flex-col items-center justify-center space-y-3 z-10 text-center select-none scale-105">
                        <span className="text-7xl drop-shadow-md animate-bounce duration-1000">🦮</span>
                        <div>
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-[9px] font-bold border border-emerald-500/30">
                            {openedMedia.emoji || "🥎"} MULTIMÍDIA HD
                          </span>
                          <p className="text-neutral-400 mt-1 text-[11px] font-mono">{openedMedia.title}</p>
                        </div>
                      </div>

                      {/* Zoom watermark */}
                      <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/50 backdrop-blur-md rounded-lg p-1.5 text-[9px] font-mono text-zinc-300">
                        <ZoomIn className="w-3.5 h-3.5 text-blue-400" />
                        <span>FOTO COMPLETA (ARQUIVO HD)</span>
                      </div>
                      <div className="absolute top-3 right-3 text-[9px] font-mono text-zinc-500">
                        Filtro: <span className="text-zinc-300 uppercase font-bold">{photoFilter}</span>
                      </div>
                    </div>
                  )}

                  {/* VIDEO PLAYER SIMULATOR */}
                  {openedMedia.type === "video" && (
                    <div className="absolute inset-0 flex flex-col justify-between">
                      
                      {/* Animated visualizer of video progress */}
                      <div className="flex-grow flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
                        
                        {isPlaying ? (
                          <div className="flex items-center gap-1 z-10">
                            <span className="w-1.5 h-6 bg-rose-500 rounded-full animate-pulse" />
                            <span className="w-1.5 h-10 bg-rose-500 rounded-full animate-bounce animate-pulse" />
                            <span className="w-1.5 h-8 bg-rose-500 rounded-full animate-pulse" />
                            <span className="w-1.5 h-12 bg-rose-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                            <span className="w-1.5 h-6 bg-rose-500 rounded-full animate-pulse" />
                          </div>
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-black/60 border border-zinc-800 flex items-center justify-center text-white text-sm cursor-pointer hover:scale-105 transition-all z-10"
                               onClick={() => setIsPlaying(true)}
                          >
                            ▶
                          </div>
                        )}

                        {/* Position pin indicator */}
                        <div className="absolute bottom-4 left-4 right-4 flex items-center">
                          <div className="relative w-full h-0.5 bg-zinc-800 rounded">
                            <motion.span 
                              className="absolute -top-2.5 text-base select-none"
                              style={{ left: `${(currentTime / 15) * 95}%` }}
                              transition={{ type: "tween" }}
                            >
                              🐾
                            </motion.span>
                            <div className="h-full bg-rose-500 rounded" style={{ width: `${(currentTime / 15) * 100}%` }} />
                          </div>
                        </div>

                        <div className="absolute top-3 left-3 bg-rose-600/10 border border-rose-500/20 px-2 py-0.5 rounded text-[8px] font-mono font-bold text-rose-400 uppercase tracking-widest flex items-center gap-1">
                          <span className={`w-1.5 h-1.5 rounded-full bg-rose-500 ${isPlaying ? "animate-ping" : ""}`} />
                          {isPlaying ? "REPRODUZINDO • LIVE STREAM" : "PAUSADO"}
                        </div>
                      </div>

                      {/* YouTube custom playback bar interface */}
                      <div className="p-3 bg-zinc-950 border-t border-zinc-900/60 flex items-center justify-between text-xs text-zinc-300 font-mono z-20">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              setIsPlaying(!isPlaying);
                              onTriggerFeedback(isPlaying ? "⏸️ Vídeo pausado" : "▶️ Vídeo iniciado");
                            }}
                            className="p-1 hover:text-white transition-colors cursor-pointer"
                          >
                            {isPlaying ? <Pause className="w-4 h-4 text-white" /> : <Play className="w-4 h-4 text-white" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setCurrentTime(0);
                              onTriggerFeedback("🔄 Vídeo reiniciado");
                            }}
                            className="p-1 hover:text-white transition-colors cursor-pointer text-[10px]"
                            title="Reiniciar"
                          >
                            Replay
                          </button>
                          <span className="text-[10px] text-zinc-500">
                            00:{String(currentTime).padStart(2, '0')} / 00:15
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              const nextSpeed = playbackSpeed === 1 ? 1.5 : playbackSpeed === 1.5 ? 2 : 1;
                              setPlaybackSpeed(nextSpeed);
                              onTriggerFeedback(`⚡ Velocidade ajustada para ${nextSpeed}x`);
                            }}
                            className="px-2 py-0.5 text-[9px] font-bold bg-zinc-900 hover:bg-zinc-800 rounded border border-zinc-800 text-zinc-300 hover:text-white cursor-pointer"
                          >
                            {playbackSpeed}x
                          </button>
                          
                          <button
                            type="button"
                            onClick={() => {
                              const nextVol = videoVolume === 80 ? 0 : videoVolume === 0 ? 40 : 80;
                              setVideoVolume(nextVol);
                              onTriggerFeedback(nextVol === 0 ? "🔇 Mudo" : `🔊 Volume ajustado para ${nextVol}%`);
                            }}
                            className="p-1 hover:text-white transition-colors cursor-pointer"
                          >
                            <Volume2 className={`w-4 h-4 ${videoVolume === 0 ? "text-zinc-650" : "text-zinc-300"}`} />
                          </button>

                          <button
                            type="button"
                            onClick={() => onTriggerFeedback("🖥️ Simulando tela cheia (estabilizado em iframe)")}
                            className="p-1 hover:text-white transition-colors cursor-pointer"
                          >
                            <Maximize2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                </div>

                {/* Info summary parameters */}
                <div className="space-y-3.5">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h4 className="text-sm font-bold text-white leading-tight">{openedMedia.title}</h4>
                      <p className="text-[10px] text-zinc-500 mt-1 font-mono">
                        Postado às {openedMedia.time} por <strong className="text-zinc-300">{openedMedia.author}</strong>
                      </p>
                    </div>
                    
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setIsLiked(!isLiked);
                          onTriggerFeedback(isLiked ? "💔 Reção removida" : "❤️ Você enviou um Amei para o cuidador!");
                        }}
                        className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 ${
                          isLiked 
                            ? "bg-rose-500/20 text-rose-500 border-rose-500/40 font-bold" 
                            : "bg-zinc-900 text-zinc-400 border-zinc-850 hover:text-zinc-200"
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${isLiked ? "fill-rose-500 text-rose-550" : ""}`} />
                        <span className="text-[10px] uppercase font-mono">{isLiked ? "Amei!" : "Curtir"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onTriggerFeedback("📥 O download do arquivo original de mídia foi iniciado com sucesso.")}
                        className="p-2 bg-zinc-900 hover:bg-zinc-850 text-zinc-300 hover:text-white rounded-xl border border-zinc-850 transition-colors cursor-pointer flex items-center justify-center"
                        title="Download de Anexo"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Comment context body inside the player box */}
                  <div className="p-4 bg-zinc-900/60 rounded-xl border border-zinc-900 space-y-2">
                    <span className="text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-wider block">Observação associada</span>
                    <p className="text-xs text-zinc-350 leading-relaxed font-sans italic">
                      "{openedMedia.description || "Nenhuma mensagem complementar associada."}"
                    </p>
                  </div>

                  {/* Special Filter Adjuster controls */}
                  {openedMedia.type === "photo" && (
                    <div className="space-y-2 pt-1 border-t border-zinc-900/60">
                      <span className="text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-wider block">🎨 Ajustar Filtros da Lente Fotográfica</span>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          { id: "normal", label: "Normal" },
                          { id: "cinematic", label: "Cinemático 🎬" },
                          { id: "warm", label: "Cálido ☀️" },
                          { id: "cyberpunk", label: "Neon ⚡" },
                          { id: "monochrome", label: "P&B 📽️" }
                        ].map(f => (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => {
                              setPhotoFilter(f.id as any);
                              onTriggerFeedback(`📸 Filtro de foto ajustado para ${f.label}`);
                            }}
                            className={`px-3 py-1 text-[10px] font-semibold rounded-lg border transition-all cursor-pointer ${
                              photoFilter === f.id
                                ? "bg-blue-600 text-white border-blue-500 font-bold animate-pulse"
                                : "bg-zinc-900 text-zinc-400 border-zinc-850 hover:text-zinc-300"
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                </div>

              </div>

              {/* Lightbox Footer closer */}
              <div className="p-4 bg-zinc-950 border-t border-zinc-900 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setOpenedMedia(null);
                    setIsPlaying(false);
                  }}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold rounded-xl transition-colors cursor-pointer"
                  id="lightbox-back-btn"
                >
                  Voltar para Linha do Tempo
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </div>
    </AnimatePresence>
  );
}
