import React from 'react';
import { ChatMessage } from '../types';
import { 
  Sparkles, 
  Send, 
  Bot, 
  Activity, 
  Bolt, 
  AlertOctagon, 
  ArrowRight,
  TrendingUp,
  Cpu,
  RefreshCw,
  HelpCircle
} from 'lucide-react';

interface IAViewProps {
  chatMessages: ChatMessage[];
  onSendMessage: (txt: string) => void;
  onNavigate: (view: string) => void;
}

export default function IAView({ chatMessages, onSendMessage, onNavigate }: IAViewProps) {
  const [inputText, setInputText] = React.useState('');
  const chatBottomRef = React.useRef<HTMLDivElement>(null);

  // Auto-scroll chats
  React.useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if(!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText('');
  };

  const handleSuggestClick = (txt: string) => {
    onSendMessage(txt);
  };

  const suggestionChips = [
    "Qual o impacto se eu adiar a compra de insumos por 2 dias?",
    "Como está o fluxo de caixa para a produção de amanhã?",
    "Recomende uma otimização tarifária para as máquinas hoje"
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Header Section Banner */}
      <section className="p-6 bg-[#141414] border border-[#e6c364]/30 rounded-xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-lg leading-normal">
        <div className="absolute right-0 top-0 w-32 h-32 bg-[#e6c364]/5 rounded-bl-full pointer-events-none"></div>
        <div>
          <div className="flex items-center gap-2 text-[#e6c364] mb-2">
            <Sparkles className="w-4 h-4 filled" />
            <span className="text-[10px] font-mono uppercase tracking-widest font-bold">IA Operacional Ativa</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-[#e5e2e1]">Olá, Roberto. Sua planta está operando a <span className="text-[#e6c364]">94% de eficiência nominal</span>.</h2>
          <p className="text-xs text-[#d0c5b2]/60 mt-1">Nenhum gargalo térmico detectado nas câmaras frias no momento.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto shrink-0">
          <button 
            onClick={() => onNavigate('producao')}
            className="flex-1 md:flex-none bg-[#c9a84c] text-[#1a1c19] text-xs font-bold py-2.5 px-4 rounded-lg hover:bg-[#ffe08f] transition-all"
          >
            Executar Otimizações
          </button>
        </div>
      </section>

      {/* Intelligence & Analytics Bento split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Bill projection statistics chart */}
        <section className="p-5 bg-[#141414] border border-[#222222]/60 rounded-xl flex flex-col justify-between">
          <div className="flex justify-between items-start pb-4 border-b border-[#222]/10 mb-4">
            <h3 className="font-bold text-xs text-[#d0c5b2] uppercase tracking-wider">Projeção Inteligente de Faturamento</h3>
            <TrendingUp className="w-4 h-4 text-[#e6c364]" />
          </div>

          <div className="h-28 flex items-end justify-between gap-2 px-2 pb-2">
            <div className="flex flex-col items-center flex-1 gap-2">
              <div className="w-full bg-[#e6c364]/20 rounded-t h-[40%]"></div>
              <span className="text-[9px] text-[#d0c5b2]/40 font-mono">Semana 1</span>
            </div>
            <div className="flex flex-col items-center flex-1 gap-2">
              <div className="w-full bg-[#e6c364]/40 rounded-t h-[65%]"></div>
              <span className="text-[9px] text-[#d0c5b2]/40 font-mono">Semana 2</span>
            </div>
            <div className="flex flex-col items-center flex-1 gap-2">
              <div className="w-full bg-[#e6c364]/60 rounded-t h-[85%]"></div>
              <span className="text-[9px] text-[#d0c5b2]/40 font-mono">Semana 3</span>
            </div>
            <div className="flex flex-col items-center flex-1 gap-2">
              <div className="w-full bg-[#c9a84c] rounded-t h-[95%] progress-bar-glow"></div>
              <span className="text-[9px] text-[#e6c364] font-bold font-mono">Proj. 30D</span>
            </div>
          </div>

          <div className="text-center pt-4 border-t border-[#222]/10">
            <p className="text-[11px] text-[#d0c5b2]/50 uppercase tracking-widest leading-none">Estimativa de caixa para os próximos 30 dias</p>
            <p className="text-lg font-bold text-[#e6c364] font-mono mt-1.5">R$ 184.200</p>
          </div>
        </section>

        {/* Small operational logs links */}
        <div className="space-y-4">
          <div className="p-4 bg-[#141414] border border-[#222]/60 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-[10px] text-[#d0c5b2]/50 uppercase tracking-wider font-semibold">Meta de Produção Diária</p>
              <p className="text-2xl font-bold text-[#e5e2e1] mt-1 font-mono">1.2t / Dia</p>
            </div>
            <div className="w-12 h-12 rounded-full border-2 border-[#ffe08f]/20 border-t-[#e6c364] flex items-center justify-center font-mono text-[10px] font-bold text-[#e6c364]">
              78%
            </div>
          </div>

          <button 
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="w-full p-4 bg-[#1c1b1b] border border-[#222222] hover:border-[#e6c364]/30 rounded-xl flex items-center justify-between group transition-all text-xs"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#e2c375]/10 text-[#e2c375] rounded-lg">
                <Cpu className="w-4 h-4" />
              </div>
              <span className="text-sm font-bold text-[#e5e2e1]">Ver Painel de Analytics</span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#d0c5b2]/50 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

      </div>

      {/* Critical alerts center block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Urgent Insumo Stock Alert */}
        <div className="p-4 rounded-xl bg-orange-950/20 border border-orange-500/25 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-orange-400 mb-2 font-semibold text-xs uppercase tracking-widest">
            <AlertOctagon className="w-4 h-4" />
            <span>Alerta Insumos</span>
          </div>
          <p className="text-xs text-[#e5e2e1] leading-relaxed">Nível baixo de Polietileno para extrusão de embalagens detectado na guarita 02.</p>
          <button 
            onClick={() => onNavigate('producao')}
            className="mt-4 text-xs font-bold text-[#e6c364] hover:underline text-left"
          >
            Comprar Insumo Agora &rarr;
          </button>
        </div>

        {/* Energy optimization alert */}
        <div className="p-4 rounded-xl bg-[#141414] border border-[#c9a84c]/20 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[#e6c364] mb-2 font-semibold text-xs uppercase tracking-widest">
            <Bolt className="w-4 h-4" />
            <span>Otimização de Energia</span>
          </div>
          <p className="text-xs text-[#d0c5b2] leading-relaxed">Antecipe a produção das 14h para as 10h de amanhã para aproveitar a tarifa de repouso verde.</p>
          <button 
            onClick={() => alert('Rota de carregamento de energia reprogramada para às 10:00.')}
            className="mt-4 text-xs font-bold text-[#e6c364] hover:underline text-left cursor-pointer"
          >
            Agendar Turno Matutino &rarr;
          </button>
        </div>

      </div>

      {/* Chat conversation logger box */}
      <section className="p-5 bg-[#0e0e0e] border border-[#222222]/50 rounded-xl h-[460px] flex flex-col justify-between">
        
        {/* Conversation Header */}
        <div className="pb-3 border-b border-[#222222]/20 flex items-center gap-2 text-xs font-semibold text-[#e5e2e1] uppercase tracking-wider">
          <Bot className="w-4 h-4 text-[#e6c364]" />
          <span>Assistente Virtual GN Gelo</span>
        </div>

        {/* Chat Scrolling logs */}
        <div className="flex-grow overflow-y-auto no-scrollbar py-4 space-y-4 text-xs">
          {chatMessages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div 
                key={msg.id}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'} gap-3 animate-fade-in`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-full bg-[#141414] border border-[#e6c364]/20 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-[#e6c364]" />
                  </div>
                )}
                <div className={`p-3.5 rounded-2xl max-w-[80%] leading-relaxed ${
                  isUser 
                    ? 'bg-[#c9a84c] text-black font-semibold rounded-tr-none' 
                    : 'bg-[#141414] text-[#e5e2e1] rounded-tl-none border border-[#222]'
                }`}>
                  <p>{msg.text}</p>
                </div>
              </div>
            );
          })}
          <div ref={chatBottomRef} />
        </div>

        {/* Suggestion Chips and form input */}
        <div className="pt-2 border-t border-[#222]/15 space-y-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
            {suggestionChips.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSuggestClick(chip)}
                className="text-[10px] text-[#d0c5b2]/70 bg-[#141414] border border-[#222] hover:border-[#e6c364]/30 py-1.5 px-3 rounded-full shrink-0 transition-colors duration-150 active:scale-95"
              >
                {chip}
              </button>
            ))}
          </div>

          <form onSubmit={handleSend} className="flex gap-2 bg-[#141414] p-1.5 rounded-xl border border-[#222222]/60 focus-within:border-[#e6c364]/40 transition-colors">
            <input 
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Pergunte qualquer coisa ao assistente operacional inteligente..."
              className="flex-grow bg-transparent text-xs text-[#e5e2e1] border-none focus:outline-none pl-3 focus:ring-0 placeholder:text-[#d0c5b2]/40"
            />
            <button 
              type="submit"
              className="bg-[#c9a84c] text-black w-9 h-9 rounded-lg flex items-center justify-center hover:bg-[#ffe08f] transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </section>
    </div>
  );
}
