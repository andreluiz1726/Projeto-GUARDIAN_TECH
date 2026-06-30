import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Star, 
  Check, 
  MessageSquare, 
  Smile, 
  Heart, 
  AlertCircle, 
  Send,
  Sparkles,
  Award,
  ShieldCheck,
  UserCheck
} from "lucide-react";

interface RateCaregiverModalProps {
  isOpen: boolean;
  onClose: () => void;
  ownerName: string | null;
  onTriggerFeedback: (message: string) => void;
}

interface CaregiverOption {
  id: string;
  name: string;
  avatar: string;
  specialty: string;
  petCared: string;
}

export default function RateCaregiverModal({
  isOpen,
  onClose,
  ownerName,
  onTriggerFeedback
}: RateCaregiverModalProps) {
  
  // Available simulated caregivers that the tutor previously interacted with
  const caregivers: CaregiverOption[] = [
    { id: "cg-1", name: "Ana Silva", avatar: "👩‍⚕️", specialty: "Especialista em Golden Retrievers", petCared: "Thor" },
    { id: "cg-2", name: "Pedro Santos", avatar: "👨‍💻", specialty: "Adestrador de Border Collies", petCared: "Luna" },
    { id: "cg-3", name: "Mariana Costa", avatar: "👩‍🦰", specialty: "Cuidados Especiais (Pets Idosos)", petCared: "Pipoca" }
  ];

  const [selectedCaregiverId, setSelectedCaregiverId] = useState(caregivers[0].id);
  const [paws, setPaws] = useState<number>(5);
  const [hoveredPaws, setHoveredPaws] = useState<number | null>(null);
  
  // Custom states matching the new user requirements
  const [wouldRecommend, setWouldRecommend] = useState<boolean | null>(true);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  
  // Rating sub-categories
  const [communicationScore, setCommunicationScore] = useState<number>(5);
  const [punctualityScore, setPunctualityScore] = useState<number>(5);
  const [careAndLoveScore, setCareAndLoveScore] = useState<number>(5);
  
  const [reviewText, setReviewText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessGlow, setShowSuccessGlow] = useState(false);

  // Selected caregiver metadata lookup
  const currentCaregiver = caregivers.find(c => c.id === selectedCaregiverId) || caregivers[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setIsSubmitting(true);
    onTriggerFeedback(`✍️ Enviando avaliação de ${paws} patilhas para ${currentCaregiver.name}...`);

    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccessGlow(true);
      
      const recMsg = wouldRecommend ? "Recomendado" : "Não recomendado";
      const favMsg = isFavorite ? "Adicionado aos favoritos ⭐" : "Não favoritado";
      onTriggerFeedback(`🐾 Avaliação de ${paws} patilhas registrada! Recomenda: ${recMsg} | Favorito: ${favMsg}`);
      
      // Delay reset and close
      setTimeout(() => {
        setReviewText("");
        setPaws(5);
        setWouldRecommend(true);
        setIsFavorite(false);
        setCommunicationScore(5);
        setPunctualityScore(5);
        setCareAndLoveScore(5);
        setShowSuccessGlow(false);
        onClose();
      }, 1500);
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm overflow-y-auto" 
        id="rate-caregiver-modal-overlay"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="w-full max-w-lg bg-[#0e0f14] border border-zinc-850 rounded-[2rem] overflow-hidden flex flex-col shadow-2xl relative text-left"
          id="rate-caregiver-modal-card"
        >
          {/* Header */}
          <div className="p-6 bg-slate-950/40 border-b border-zinc-900/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-lg select-none animate-pulse">
                🐾
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#9ab] font-bold block">
                  Feedback de Hospedagem
                </span>
                <h3 className="text-base font-bold text-white leading-tight">Avaliar o Cuidador Parceiro</h3>
              </div>
            </div>
            
            <button
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-xl transition-colors cursor-pointer"
              aria-label="Minimizar janela de avaliação"
              id="rate-caregiver-close-btn"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[75vh] space-y-5">
            {showSuccessGlow ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                id="rate-success-screen"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-2xl animate-bounce">
                  🎉
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">Avaliação Enviada!</h4>
                  <p className="text-xs text-zinc-400 mt-1.5 max-w-xs leading-relaxed">
                    Sua nota em patilhas (🐾) e dados complementares foram sincronizados no painel do tutor!
                  </p>
                </div>
                <div className="px-3.5 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs font-semibold text-emerald-400 flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Selo de Fidelidade Atualizado</span>
                </div>
              </motion.div>
            ) : (
              <>
                {/* 1. Select Caregiver drop down */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-mono text-zinc-400 uppercase font-bold">
                    Selecione o Cuidador que cuidou do seu Pet *
                  </label>
                  
                  <div className="grid grid-cols-1 gap-1">
                    <select
                      value={selectedCaregiverId}
                      onChange={(e) => {
                        setSelectedCaregiverId(e.target.value);
                        onTriggerFeedback(`Alterado para avaliar: ${caregivers.find(c => c.id === e.target.value)?.name}`);
                      }}
                      className="w-full bg-[#13141b] border border-zinc-850 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-blue-500 transition-all font-sans"
                    >
                      {caregivers.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.avatar} {c.name} (Cuidou do: {c.petCared})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl flex items-center gap-3">
                    <span className="text-2xl select-none">{currentCaregiver.avatar}</span>
                    <div>
                      <span className="text-xs font-bold text-zinc-200 block">{currentCaregiver.name}</span>
                      <span className="text-[10px] text-zinc-500 font-mono italic">{currentCaregiver.specialty}</span>
                    </div>
                  </div>
                </div>

                {/* 2. Interactive "Patilhas" paw rating display */}
                <div className="bg-zinc-950 p-5 border border-zinc-900 rounded-2xl text-center space-y-3">
                  <span className="text-xs font-bold text-zinc-300 block font-sans" id="paw-rating-question-label">
                    🐾 Quantas patilhas esse cuidador merece?
                  </span>

                  <div className="flex items-center justify-center gap-3">
                    {[1, 2, 3, 4, 5].map((pawNum) => {
                      const isActive = hoveredPaws !== null ? pawNum <= hoveredPaws : pawNum <= paws;
                      return (
                        <button
                          key={pawNum}
                          type="button"
                          onMouseEnter={() => setHoveredPaws(pawNum)}
                          onMouseLeave={() => setHoveredPaws(null)}
                          onClick={() => {
                            setPaws(pawNum);
                            const ratingsFeedback = [
                              "🐾 1 Patilhinha", 
                              "🐾🐾 2 Patilhas", 
                              "🐾🐾🐾 3 Patilhas", 
                              "🐾🐾🐾🐾 4 Patilhas", 
                              "🐾🐾🐾🐾🐾 5 Patilhas! Excelente!"
                            ];
                            onTriggerFeedback(`Avaliação definida: ${ratingsFeedback[pawNum - 1]}`);
                          }}
                          className="p-1 cursor-pointer transition-transform duration-100 hover:scale-125 focus:outline-none"
                          aria-label={`Avaliar com ${pawNum} patilhas`}
                        >
                          <span className={`text-3xl select-none filter transition-all ${
                            isActive 
                              ? "drop-shadow-[0_0_8px_rgba(245,158,11,0.5)] opacity-100 scale-110" 
                              : "opacity-25 grayscale saturate-50"
                          }`}>
                            🐾
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="text-xs font-mono font-semibold text-amber-400">
                    {paws === 1 && "1 Patilha (Regular/Com ressalvas) 😟"}
                    {paws === 2 && "2 Patilhas (Abaixo do esperado) 😐"}
                    {paws === 3 && "3 Patilhas (Aceitável/Sem problemas) 🙂"}
                    {paws === 4 && "4 Patilhas (Muito bom cuidador!) ✨"}
                    {paws === 5 && "5 Patilhas! (Sem defeitos, adorável) 🏆"}
                  </p>
                </div>

                {/* 3. Gostaria de recomendar esse cuidador? */}
                <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl space-y-3">
                  <span className="text-xs font-bold text-zinc-300 block">
                    👍 Gostaria de recomendar esse cuidador?
                  </span>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setWouldRecommend(true);
                        onTriggerFeedback("Recomendação confirmada! O pet ficou muito calmo.");
                      }}
                      className={`py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-all border flex items-center justify-center gap-1.5 ${
                        wouldRecommend === true 
                          ? "bg-emerald-600/15 border-emerald-500 text-emerald-400 font-extrabold" 
                          : "bg-zinc-900 border-zinc-850 text-zinc-500 hover:text-zinc-350"
                      }`}
                    >
                      <span>Sim, recomendo! ❤️</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setWouldRecommend(false);
                        onTriggerFeedback("Opção de não recomendar selecionada.");
                      }}
                      className={`py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-all border flex items-center justify-center gap-1.5 ${
                        wouldRecommend === false 
                          ? "bg-rose-600/15 border-rose-500 text-rose-400 font-extrabold" 
                          : "bg-zinc-900 border-zinc-850 text-zinc-500 hover:text-zinc-350"
                      }`}
                    >
                      <span>Não recomendaria</span>
                    </button>
                  </div>
                </div>

                {/* 4. Gostaria de favoritar esse cuidador? (Interactive Star toggle) */}
                <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-zinc-200 block">
                      ⭐ Gostaria de favoritar esse cuidador?
                    </span>
                    <span className="text-[10px] text-zinc-500 font-medium block">
                      Ele aparecerá primeiro nas suas pesquisas futuras.
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const nextState = !isFavorite;
                      setIsFavorite(nextState);
                      onTriggerFeedback(nextState ? "Você favoritou este cuidador! ⭐" : "Cuidador removido dos favoritos.");
                    }}
                    className="p-2 rounded-xl border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800 hover:border-zinc-700 transition-all duration-100 flex items-center justify-center gap-1.5 cursor-pointer min-w-[70px]"
                    id="favorite-toggle-btn"
                  >
                    <Star 
                      className={`w-5 h-5 transition-all ${
                        isFavorite 
                          ? "text-amber-400 fill-amber-400 scale-110" 
                          : "text-zinc-650"
                      }`} 
                    />
                    <span className="text-[10px] font-mono font-bold text-zinc-300">
                      {isFavorite ? "Sim!" : "Não"}
                    </span>
                  </button>
                </div>

                {/* 5. Optional testimonial review text box */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono text-cyan-400 uppercase font-bold tracking-widest">
                    // COMM_FEEDBACK_TRANSMIT // REVIEW_TEXT
                  </label>
                  <textarea
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="EX: TRANSPOSIÇÃO DE FEEDBACK CONSTRUTIVO... Detalhe a experiência operacional com o cuidador parceiro..."
                    rows={3}
                    className="w-full bg-zinc-950/80 border-2 border-cyan-500/20 rounded-xl px-4 py-3 text-xs text-white placeholder-cyan-500/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 focus:shadow-[0_0_10px_rgba(6,182,212,0.3)] transition-all font-mono"
                  />
                </div>

                {/* Disclaimers */}
                <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-xl text-[10px] text-zinc-500 leading-normal flex gap-1.5 items-start">
                  <AlertCircle className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <span>
                    As avaliações públicas ajudam a manter a comunidade do <strong>GUARDIAN TECH</strong> saudável, segura e sem abusos veterinários.
                  </span>
                </div>
              </>
            )}
          </form>

          {/* Footer actions */}
          <div className="p-5 bg-zinc-950 border-t border-zinc-900 flex justify-end gap-2 flex-shrink-0">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onClose}
              className="px-5 py-2.5 bg-zinc-900 hover:bg-zinc-850 border border-zinc-850 text-zinc-400 hover:text-white font-bold text-xs rounded-xl cursor-pointer transition-colors"
              id="cancel-rating-btn"
            >
              Cancelar
            </button>
            
            {!showSuccessGlow && (
              <button
                type="submit"
                disabled={isSubmitting}
                onClick={handleSubmit}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-850 text-white font-bold text-xs rounded-xl cursor-pointer transition-colors flex items-center gap-1.5"
                id="submit-rating-btn"
              >
                <Send className="w-3.5 h-3.5 text-white" />
                <span>{isSubmitting ? "Enviando..." : "Enviar Avaliação"}</span>
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
