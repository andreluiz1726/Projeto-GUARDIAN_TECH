import React, { useState } from "react";
import { motion } from "motion/react";
import { Map, User, MessageSquare, Shield, CheckCircle, ArrowRight } from "lucide-react";
import { ScreenSuggestion } from "../types";
import { SCREEN_SUGGESTIONS } from "../data";

interface Props {
  onSelectSuggestion?: (s: ScreenSuggestion) => void;
}

export default function DashboardSuggestions({ onSelectSuggestion }: Props) {
  const [selectedId, setSelectedId] = useState<string>("s-1");
  const [votes, setVotes] = useState<Record<string, number>>({
    "s-1": 12,
    "s-2": 8,
    "s-3": 15,
    "s-4": 5
  });
  const [userVoted, setUserVoted] = useState<Record<string, boolean>>({});

  const handleVote = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (userVoted[id]) return;
    setVotes(prev => ({ ...prev, [id]: prev[id] + 1 }));
    setUserVoted(prev => ({ ...prev, [id]: true }));
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "map":
        return <Map className="w-5 h-5" />;
      case "user":
        return <User className="w-5 h-5" />;
      case "message":
        return <MessageSquare className="w-5 h-5" />;
      case "shield":
        return <Shield className="w-5 h-5" />;
      default:
        return <Map className="w-5 h-5" />;
    }
  };

  const activeSuggestion = SCREEN_SUGGESTIONS.find(s => s.id === selectedId) || SCREEN_SUGGESTIONS[0];

  return (
    <div className="w-full bg-slate-900/60 border border-zinc-800 rounded-3xl p-6 md:p-8" id="suggestions-container">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-xs font-mono mb-2">
            📊 Planejamento de Rotas &amp; Escalabilidade
          </div>
          <h3 className="text-2xl font-bold tracking-tight text-white">Quais telas devemos desenvolver a seguir?</h3>
          <p className="text-sm text-zinc-400 mt-1">
            Escolha uma das sugestões abaixo para ver seus detalhes de funcionamento e design.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Selection side (Left 5 cols on lg) */}
        <div className="lg:col-span-5 space-y-3">
          {SCREEN_SUGGESTIONS.map((suggestion) => {
            const isSelected = suggestion.id === selectedId;
            const hasVoted = userVoted[suggestion.id];
            
            return (
              <motion.div
                key={suggestion.id}
                onClick={() => setSelectedId(suggestion.id)}
                className={`relative p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 select-none
                  ${isSelected 
                    ? "bg-slate-800/80 border-blue-500 shadow-lg shadow-blue-500/5 text-white" 
                    : "bg-zinc-950/40 border-zinc-800/80 hover:border-zinc-700 text-zinc-300"}`}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                id={`suggestion-card-${suggestion.id}`}
              >
                <div className={`p-2.5 rounded-xl flex-shrink-0 
                  ${isSelected ? "bg-blue-600 text-white" : "bg-zinc-900 text-zinc-400"}`}>
                  {getIcon(suggestion.iconName)}
                </div>

                <div className="flex-grow min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider
                      ${isSelected ? "bg-blue-400/20 text-blue-300" : "bg-zinc-800/60 text-zinc-400"}`}>
                      {suggestion.badge}
                    </span>
                    
                    {/* Interactive vote counter */}
                    <button
                      onClick={(e) => handleVote(suggestion.id, e)}
                      className={`text-xs px-2 py-1 rounded-md flex items-center gap-1 transition-all
                        ${hasVoted 
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/20" 
                          : "bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"}`}
                      title={hasVoted ? "Você já votou aqui" : "Votar nesta tela"}
                    >
                      👍 {votes[suggestion.id]}
                    </button>
                  </div>
                  <h4 className="font-semibold text-sm truncate">{suggestion.title}</h4>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Preview Details Side (Right 7 cols on lg) */}
        <div className="lg:col-span-7 bg-zinc-950/40 border border-zinc-800/60 rounded-2xl p-6 flex flex-col justify-between" id="suggestion-detail-preview">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
                {getIcon(activeSuggestion.iconName)}
              </div>
              <div>
                <h4 className="text-lg font-bold text-white tracking-tight">{activeSuggestion.title}</h4>
                <p className="text-xs text-zinc-500">Componentes de Alta Fidelidade Analisados</p>
              </div>
            </div>

            <p className="text-sm text-zinc-300 leading-relaxed mb-6">
              {activeSuggestion.description}
            </p>

            <div className="space-y-3">
              <h5 className="text-[11px] uppercase font-mono tracking-wider text-zinc-500 font-bold">
                Funcionalidades Prontas para Implementação:
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeSuggestion.keyFeatures.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-zinc-400 bg-zinc-900/60 border border-zinc-800/40 p-2 rounded-xl">
                    <CheckCircle className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                    <span className="truncate">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-zinc-800/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="text-xs text-zinc-500">
              Ao escolher, seu voto sinaliza para o assistente desenvolver a tela com o layout correto.
            </div>
            
            <button
              onClick={() => onSelectSuggestion?.(activeSuggestion)}
              className="px-4 py-2 bg-blue-600/10 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/20 hover:border-blue-500 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 self-end sm:self-auto group"
              id="request-screen-choice"
            >
              <span>Desejo essa Próxima</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
