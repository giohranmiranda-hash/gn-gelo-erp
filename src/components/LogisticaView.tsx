import React from 'react';
import { DeliveryOrder } from '../types';
import { 
  Map, 
  MapPin, 
  TrendingDown, 
  CalendarClock, 
  CheckSquare, 
  Plus, 
  Search, 
  ChevronRight,
  TrendingUp,
  SlidersHorizontal,
  Compass,
  DollarSign,
  Clock,
  Trash
} from 'lucide-react';

interface LogisticaViewProps {
  deliveries: DeliveryOrder[];
  addDelivery: (order: DeliveryOrder) => void;
  deleteDelivery: (id: string) => void;
}

export default function LogisticaView({ deliveries, addDelivery, deleteDelivery }: LogisticaViewProps) {
  const [modalOpen, setModalOpen] = React.useState(false);
  const [search, setSearch] = React.useState('');
  
  const [clientName, setClientName] = React.useState('Churrascaria Boi Gordo');
  const [routeZone, setRouteZone] = React.useState('Zona Sul / Rota F');
  const [etaTime, setEtaTime] = React.useState('15:40');

  // Local state for toast notification
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // State controls for customized products when creating a delivery route
  const [prodCoco, setProdCoco] = React.useState<number>(0);
  const [prodPuro, setProdPuro] = React.useState<number>(50); // standard default
  const [prodMorango, setProdMorango] = React.useState<number>(0);
  const [prodMaracuja, setProdMaracuja] = React.useState<number>(0);
  const [prodMelancia, setProdMelancia] = React.useState<number>(0);
  const [prodMacaVerde, setProdMacaVerde] = React.useState<number>(0);

  const resetCargoInputs = () => {
    setProdCoco(0);
    setProdPuro(50);
    setProdMorango(0);
    setProdMaracuja(0);
    setProdMelancia(0);
    setProdMacaVerde(0);
  };

  const handleCreateRoute = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `#ORD-${Math.floor(Math.random() * 1000) + 8900}`;
    
    // Aggregate specified user inputs
    const selectedProducts = [
      { name: 'Gelo de Coco', qty: prodCoco },
      { name: 'Gelo Puro', qty: prodPuro },
      { name: 'Gelo Morango', qty: prodMorango },
      { name: 'Gelo Maracujá', qty: prodMaracuja },
      { name: 'Gelo Melancia', qty: prodMelancia },
      { name: 'Gelo Maçã Verde', qty: prodMacaVerde },
    ].filter(p => p.qty > 0);

    const checkProducts = selectedProducts.length > 0 
      ? selectedProducts 
      : [{ name: 'Gelo Puro', qty: 50 }];

    const newDeliv: DeliveryOrder = {
      id,
      client: clientName,
      route: routeZone,
      eta: etaTime,
      status: 'Pendente',
      products: checkProducts
    };

    addDelivery(newDeliv);
    setModalOpen(false);
    triggerToast(`Rota ${id} criada para ${clientName} com ${checkProducts.reduce((acc, curr) => acc + curr.qty, 0)} sacos.`);
    
    // Reset states
    setClientName('Churrascaria Boi Gordo');
    resetCargoInputs();
  };

  const filtered = deliveries.filter(del => 
    del.client.toLowerCase().includes(search.toLowerCase()) || 
    del.id.toLowerCase().includes(search.toLowerCase())
  );

  // Summing up all products across active deliveries (exclude completed as they're already delivered!)
  const liveDeliveries = deliveries.filter(d => d.status !== 'Concluído');
  
  const dailyCargoSummary: Record<string, number> = {};
  liveDeliveries.forEach(del => {
    const productsList = del.products && del.products.length > 0
      ? del.products
      : [{ name: 'Gelo Puro', qty: 50 }]; // fallback
    
    productsList.forEach(p => {
      dailyCargoSummary[p.name] = (dailyCargoSummary[p.name] || 0) + p.qty;
    });
  });

  const totalSacks = Object.values(dailyCargoSummary).reduce((a, b) => a + b, 0);
  const totalWeightKg = totalSacks * 5;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header action panel */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#e5e2e1]">Logística e Frota</h2>
          <p className="text-sm text-[#d0c5b2]/75 mt-1">Supervisão de canais de distribuição, cubagem de carga de caminhões e rotas ativas.</p>
        </div>
        <button 
          onClick={() => setModalOpen(true)}
          className="bg-[#c9a84c] text-[#1a1c19] hover:bg-[#ffe08f] transition-all font-bold py-2.5 px-5 rounded-lg flex items-center gap-2 active:scale-95 shadow-md shadow-[#c9a84c]/10 text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Faturar &amp; Agendar Rota</span>
        </button>
      </div>

      {/* Overview Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* KPI Panel Left */}
        <div className="flex flex-col gap-4">
          <div className="p-4 rounded-xl bg-[#141414] border border-[#222222]/50 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#e6c364]/10 text-[#e6c364] flex items-center justify-center font-bold">
                {deliveries.filter(d => d.status === 'Em Rota').length}
              </div>
              <span className="text-xs text-[#d0c5b2]/70 uppercase tracking-wider font-semibold">Caminhões em Rota</span>
            </div>
            <span className="text-xs text-emerald-400 font-mono font-bold">Ativos</span>
          </div>

          <div className="p-4 rounded-xl bg-[#141414] border border-[#222222]/50 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#e2c375]/10 text-[#e2c375] flex items-center justify-center font-bold">
                {deliveries.filter(d => d.status === 'Pendente').length}
              </div>
              <span className="text-xs text-[#d0c5b2]/70 uppercase tracking-wider font-semibold">Cargas Pendentes</span>
            </div>
            <span className="text-xs text-[#ffe08f] font-mono font-bold">Espera</span>
          </div>

          <div className="p-4 rounded-xl bg-[#141414] border border-[#222222]/50 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
                {deliveries.filter(d => d.status === 'Concluído').length}
              </div>
              <span className="text-xs text-[#d0c5b2]/70 uppercase tracking-wider font-semibold">Rotas Concluídas</span>
            </div>
            <span className="text-xs text-zinc-500 font-mono">Efetuado</span>
          </div>
        </div>

        {/* Live Map Tracking Simulation Canvas */}
        <div className="lg:col-span-2 p-6 rounded-xl bg-[#141414] border border-[#222222]/60 overflow-hidden flex flex-col justify-between min-h-[250px] relative">
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-[#222]/30 relative z-10">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#e6c364] animate-spin" />
              <h3 className="font-bold text-xs text-[#e5e2e1] uppercase tracking-wider">Monitoramento Geográfico Ativo</h3>
            </div>
            <span className="text-[10px] text-[#e6c364] bg-[#c9a84c]/10 border border-[#c9a84c]/20 py-0.5 px-3 rounded-full font-mono">
              Grande São Paulo / Litoral
            </span>
          </div>

          {/* Map Grid Simulator with SVG overlays and delivery paths */}
          <div className="flex-1 relative rounded-lg border border-[#222222]/30 overflow-hidden min-h-[140px] bg-[#0E0E0E]">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0Nzn1hiLgBZ3hu08jWMPmaFvV6eoDUYOaQz92ypcF_N3K9NoyYRlCL462WEbtwh79l5O2OL1Mkx-851ZjJkqpEr1-5rbgt2pAnF1Ei4p83xcy67xZQHr66MMSOng9MRC-ykeKPJ_u71YWefmpgfQwNzEfdbU9VR7FgxA7cYZa9kdGAD9lrn8irXinmIuoHLn6EcizQxfPgCmYEVFnHxeq7wZzaCQMDolhDp9-I7LSM9kPdT4Kn7o3kxlx9ayEUqRfDqgudCEK9g" 
              alt="Industrial Track Grid Map" 
              className="absolute inset-0 w-full h-full object-cover opacity-25"
              referrerPolicy="no-referrer"
            />
            {/* Live blinking nodes */}
            <div className="absolute top-[40%] left-[25%] pointer-events-none">
              <span className="absolute inline-flex h-4 w-4 rounded-full bg-[#e6c364]/40 animate-ping"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e6c364]"></span>
            </div>
            <div className="absolute top-[65%] left-[55%] pointer-events-none">
              <span className="absolute inline-flex h-4 w-4 rounded-full bg-rose-500/40 animate-ping"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
            </div>
            <div className="absolute top-[20%] left-[75%] pointer-events-none">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-zinc-500"></span>
            </div>
            
            {/* SVG Path Tracker Overlay */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
              <path 
                d="M 120 60 Q 200 40 280 110" 
                fill="none" 
                stroke="#ffe08f" 
                strokeWidth="2" 
                strokeDasharray="4 4" 
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Metrics Row (Avg Cost, Mean run time, Punctuality) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-xl bg-[#141414] border border-[#222222]/30 flex flex-col justify-between">
          <span className="text-[11px] text-[#d0c5b2]/60 uppercase tracking-widest font-semibold block">Custo Médio por Viagem</span>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#e5e2e1]">R$ 14,50</span>
            <span className="text-emerald-400 text-xs font-mono font-bold font-sans">-2.4% vs mês ant.</span>
          </div>
        </div>

        <div className="p-6 rounded-xl bg-[#141414] border border-[#222222]/30 flex flex-col justify-between">
          <span className="text-[11px] text-[#d0c5b2]/60 uppercase tracking-widest font-semibold block">Tempo Médio de Atendimento</span>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#e5e2e1]">45 min</span>
            <span className="text-zinc-500 text-xs font-mono font-bold">Estável</span>
          </div>
        </div>

        <div className="p-6 rounded-xl bg-[#141414] border border-[#222222]/30 flex flex-col justify-between">
          <span className="text-[11px] text-[#d0c5b2]/60 uppercase tracking-widest font-semibold block">Índice de Pontualidade</span>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#e5e2e1]">94.2%</span>
            <span className="text-emerald-400 text-xs font-mono font-bold">+1.1% vs as.</span>
          </div>
        </div>
      </div>

      {/* Carga Diária Consolidada a Carregar no Dia */}
      <div className="bg-[#141414] border border-[#e6c364]/20 rounded-xl p-6 relative overflow-hidden shadow-lg shadow-amber-500/5">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#e6c364]/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#222222]/50 pb-4 mb-4">
          <div>
            <h3 className="font-bold text-sm text-[#e6c364] uppercase tracking-wider flex items-center gap-2">
              📦 Carga Diária Consolidada (Para Carregamento da Frota)
            </h3>
            <p className="text-xs text-[#d0c5b2]/60 mt-1">
              Relação consolidada de polpas e gelos que devem ser embarcados nos caminhões hoje. É calculada de forma dinâmica a partir das rotas ativas.
            </p>
          </div>
          <div className="bg-[#1a1919] px-3.5 py-1.5 rounded-lg border border-[#2d2d2a] flex items-center gap-4 text-xs font-mono">
            <div>
              <span className="text-[#d0c5b2]/50 block text-[9px] uppercase">Volumes Totais</span>
              <span className="font-bold text-white">{totalSacks} sacos</span>
            </div>
            <div className="w-px h-8 bg-[#2d2d2c]"></div>
            <div>
              <span className="text-[#d0c5b2]/50 block text-[9px] uppercase">Peso Estimado</span>
              <span className="font-bold text-cyan-400">{totalWeightKg.toLocaleString('pt-BR')} kg</span>
            </div>
          </div>
        </div>

        {/* Dynamic Badge List */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {Object.entries(dailyCargoSummary).map(([name, qty]) => {
            let colorClass = 'border-[#2d2d2a] hover:border-[#383835]';
            let icon = '🧊';
            if (name.includes('Coco')) { colorClass = 'border-[#c9a84c]/20 hover:border-[#c9a84c]/40 bg-[#c9a84c]/5 text-[#e6c364]'; icon = '🥥'; }
            else if (name.includes('Puro')) { colorClass = 'border-cyan-500/20 hover:border-cyan-500/40 bg-cyan-500/5 text-cyan-400'; icon = '💎'; }
            else if (name.includes('Morango')) { colorClass = 'border-rose-500/20 hover:border-rose-500/40 bg-rose-500/5 text-rose-400'; icon = '🍓'; }
            else if (name.includes('Maracujá')) { colorClass = 'border-yellow-500/20 hover:border-yellow-500/40 bg-yellow-500/5 text-yellow-400'; icon = '🍋'; }
            else if (name.includes('Melancia')) { colorClass = 'border-emerald-500/20 hover:border-emerald-500/40 bg-emerald-500/5 text-emerald-400'; icon = '🍉'; }
            else if (name.includes('Verde')) { colorClass = 'border-lime-500/20 hover:border-lime-500/40 bg-lime-500/5 text-lime-400'; icon = '🍏'; }

            return (
              <div key={name} className={`flex flex-col justify-between p-3.5 rounded-lg border bg-[#1c1b1b]/40 transition-all ${colorClass}`}>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] uppercase font-bold tracking-wider opacity-90 truncate">{name}</span>
                  <span className="text-xs">{icon}</span>
                </div>
                <div className="mt-2.5 flex items-baseline gap-1">
                  <span className="text-xl font-bold font-mono">{qty}</span>
                  <span className="text-[10px] opacity-100 font-mono text-[#d0c5b2]/60">sacos</span>
                </div>
              </div>
            );
          })}
          {Object.keys(dailyCargoSummary).length === 0 && (
            <div className="col-span-full py-4 text-center text-xs text-[#d0c5b2]/40 italic font-mono">
              Sem cargas pendentes agendadas para liberação hoje.
            </div>
          )}
        </div>
      </div>

      {/* Active Deliveries Tabular center */}
      <div className="bg-[#141414] border border-[#222222]/60 rounded-xl overflow-hidden shadow-md">
        <div className="p-5 border-b border-[#222222]/20 flex flex-col sm:flex-row justify-between items-center gap-4 bg-[#1c1b1b]">
          <h3 className="font-bold text-sm text-[#e5e2e1] uppercase tracking-wider">
            🚛 Entregas Ativas e Expedição
          </h3>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* Search Input bar */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-[#d0c5b2]/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar pedido ou cliente..." 
                className="w-full bg-[#141414] text-xs text-[#e5e2e1] border border-[#222] rounded-md py-2 pl-9 pr-4 focus:border-[#e6c364] outline-none"
              />
            </div>
            <button className="p-2 rounded bg-[#1c1b1b] border border-[#222] text-[#d0c5b2] hover:text-[#e6c364]">
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0e0e0e]/50 text-xs font-semibold text-[#d0c5b2]/70 uppercase tracking-wider border-b border-[#222]/30">
                <th className="p-4 pl-6">ID MONIT</th>
                <th className="p-4">CLIENTE DESTINO</th>
                <th className="p-4">PRODUTOS A CARREGAR</th>
                <th className="p-4">ROTA / ZONA</th>
                <th className="p-4 text-center">ETA PREVISTO</th>
                <th className="p-4 text-center">STATUS</th>
                <th className="p-4 pr-6 text-right">EXCLUIR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#222222]/30 text-xs font-mono">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-[#d0c5b2]/50 font-mono">
                    Nenhum compromisso logístico encontrado.
                  </td>
                </tr>
              ) : (
                filtered.map((del) => (
                  <tr key={del.id} className="hover:bg-[#1a1c19]/30 transition-all border-b border-[#222222]/20">
                    <td className="p-4 pl-6 text-[#e6c364] font-bold">{del.id}</td>
                    <td className="p-4 text-[#e5e2e1] font-semibold">{del.client}</td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1.5 max-w-sm sm:max-w-md">
                        {del.products && del.products.length > 0 ? (
                          del.products.map((p, idx) => {
                            let flavorLabelClass = 'bg-[#222222] text-[#d0c5b2] border-[#333]';
                            if (p.name.includes('Coco')) flavorLabelClass = 'bg-[#c9a84c]/10 text-[#e6c364] border-[#c9a84c]/20';
                            else if (p.name.includes('Puro')) flavorLabelClass = 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
                            else if (p.name.includes('Morango')) flavorLabelClass = 'bg-rose-500/10 text-rose-400 border-rose-500/20';
                            else if (p.name.includes('Maracujá')) flavorLabelClass = 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
                            else if (p.name.includes('Melancia')) flavorLabelClass = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
                            else if (p.name.includes('Verde')) flavorLabelClass = 'bg-lime-500/10 text-lime-400 border-[#c2f252]/10';

                            return (
                              <span key={idx} className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border text-[10px] font-sans font-medium uppercase ${flavorLabelClass}`}>
                                <span className="font-bold">{p.qty} un</span>
                                <span className="opacity-40">|</span>
                                <span className="truncate">{p.name}</span>
                              </span>
                            );
                          })
                        ) : (
                          <span className="text-[#d0c5b2]/40 italic">50 un Gelo Puro</span>
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-[#d0c5b2]">{del.route}</td>
                    <td className="p-4 text-center text-[#e5e2e1]">{del.eta}</td>
                    <td className="p-4 text-center">
                      <span className={`inline-block px-2.5 py-1 rounded text-[10px] uppercase font-bold border ${
                        del.status === 'Concluído' 
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : del.status === 'Em Rota'
                          ? 'bg-[#c9a84c]/15 text-[#e6c364] border-[#c9a84c]/30 animate-pulse'
                          : del.status === 'Aguardando Carga'
                          ? 'bg-zinc-800 text-zinc-400 border-zinc-700'
                          : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                      }`}>
                        {del.status}
                      </span>
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <button 
                        onClick={() => deleteDelivery(del.id)}
                        className="p-1.5 rounded hover:bg-rose-500/10 text-rose-400/75 hover:text-rose-400 transition-colors"
                        title="Remover Entrada"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal dialog for creating new logistics route */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-[999] overflow-y-auto animate-fade-in">
          <div className="bg-[#141414] border border-[#ffe08f]/20 max-w-lg w-full rounded-xl overflow-hidden shadow-2xl p-6 relative my-8">
            <h3 className="text-lg font-bold text-[#e6c364]">Faturar &amp; Agendar Rota</h3>
            <p className="text-xs text-[#d0c5b2]/55 mt-1">Insira os dados do destinatário comercial para faturamento e acionamento logístico.</p>

            <form onSubmit={handleCreateRoute} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-[#d0c5b2]/70 font-semibold uppercase">Nome do Cliente</label>
                  <input 
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="bg-[#201f1f] text-xs text-[#e5e2e1] border border-[#222] rounded-lg p-2.5 focus:border-[#e6c364] outline-none"
                    placeholder="Ex: Bar do Zé"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-[#d0c5b2]/70 font-semibold uppercase">Zona de Rota</label>
                  <input 
                    type="text"
                    required
                    value={routeZone}
                    onChange={(e) => setRouteZone(e.target.value)}
                    className="bg-[#201f1f] text-xs text-[#e5e2e1] border border-[#222] rounded-lg p-2.5 focus:border-[#e6c364] outline-none"
                    placeholder="Ex: Zona Sul / Rota E"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-[#d0c5b2]/70 font-semibold uppercase">Horário Estimado de Chegada (ETA)</label>
                <input 
                  type="text"
                  required
                  value={etaTime}
                  onChange={(e) => setEtaTime(e.target.value)}
                  className="bg-[#201f1f] text-xs text-[#e5e2e1] border border-[#222] rounded-lg p-2.5 focus:border-[#e6c364] outline-none"
                  placeholder="Ex: 14:30"
                />
              </div>

              {/* CARGO LOAD SELECTORS SECTION */}
              <div className="space-y-2 border-t border-[#222222]/60 pt-4 mt-2">
                <label className="text-xs text-[#e6c364] font-bold uppercase tracking-wider block">Carga do Pedido (Quantidade em Sacos)</label>
                <p className="text-[10px] text-[#d0c5b2]/50 mb-2">Informe a quantidade para cada produto a embarcar nesta viagem:</p>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <div className="flex flex-col gap-1 bg-[#1a1919] p-2 rounded-lg border border-[#252525]">
                    <span className="text-[11px] text-[#d0c5b2]/80 font-bold truncate">🥥 Gelo de Coco</span>
                    <input 
                      type="number" 
                      min="0" 
                      value={prodCoco} 
                      onChange={(e) => setProdCoco(Math.max(0, parseInt(e.target.value) || 0))} 
                      className="w-full bg-[#141414] text-xs font-mono text-center font-bold text-[#e6c364] focus:border-[#e6c364] border border-[#222] rounded py-1 outline-none mt-1"
                    />
                  </div>

                  <div className="flex flex-col gap-1 bg-[#1a1919] p-2 rounded-lg border border-[#252525]">
                    <span className="text-[11px] text-cyan-400 font-bold truncate">💎 Gelo Puro</span>
                    <input 
                      type="number" 
                      min="0" 
                      value={prodPuro} 
                      onChange={(e) => setProdPuro(Math.max(0, parseInt(e.target.value) || 0))} 
                      className="w-full bg-[#141414] text-xs font-mono text-center font-bold text-cyan-400 focus:border-cyan-400 border border-[#222] rounded py-1 outline-none mt-1"
                    />
                  </div>

                  <div className="flex flex-col gap-1 bg-[#1a1919] p-2 rounded-lg border border-[#252525]">
                    <span className="text-[11px] text-rose-500 font-bold truncate">🍓 Gelo Morango</span>
                    <input 
                      type="number" 
                      min="0" 
                      value={prodMorango} 
                      onChange={(e) => setProdMorango(Math.max(0, parseInt(e.target.value) || 0))} 
                      className="w-full bg-[#141414] text-xs font-mono text-center font-bold text-rose-400 focus:border-rose-500 border border-[#222] rounded py-1 outline-none mt-1"
                    />
                  </div>

                  <div className="flex flex-col gap-1 bg-[#1a1919] p-2 rounded-lg border border-[#252525]">
                    <span className="text-[11px] text-yellow-500 font-bold truncate">🍋 Maracujá</span>
                    <input 
                      type="number" 
                      min="0" 
                      value={prodMaracuja} 
                      onChange={(e) => setProdMaracuja(Math.max(0, parseInt(e.target.value) || 0))} 
                      className="w-full bg-[#141414] text-xs font-mono text-center font-bold text-yellow-500 focus:border-yellow-500 border border-[#222] rounded py-1 outline-none mt-1"
                    />
                  </div>

                  <div className="flex flex-col gap-1 bg-[#1a1919] p-2 rounded-lg border border-[#252525]">
                    <span className="text-[11px] text-emerald-500 font-bold truncate">🍉 Melancia</span>
                    <input 
                      type="number" 
                      min="0" 
                      value={prodMelancia} 
                      onChange={(e) => setProdMelancia(Math.max(0, parseInt(e.target.value) || 0))} 
                      className="w-full bg-[#141414] text-xs font-mono text-center font-bold text-emerald-400 focus:border-emerald-400 border border-[#222] rounded py-1 outline-none mt-1"
                    />
                  </div>

                  <div className="flex flex-col gap-1 bg-[#1a1919] p-2 rounded-lg border border-[#252525]">
                    <span className="text-[11px] text-lime-400 font-bold truncate">🍏 Maçã Verde</span>
                    <input 
                      type="number" 
                      min="0" 
                      value={prodMacaVerde} 
                      onChange={(e) => setProdMacaVerde(Math.max(0, parseInt(e.target.value) || 0))} 
                      className="w-full bg-[#141414] text-xs font-mono text-center font-bold text-lime-400 focus:border-lime-400 border border-[#222] rounded py-1 outline-none mt-1"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <button 
                  type="button"
                  onClick={() => { setModalOpen(false); resetCargoInputs(); }}
                  className="flex-1 bg-[#2a2a2a] text-[#e5e2e1] text-xs font-semibold py-2.5 rounded-lg border border-[#353534]"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-[#c9a84c] text-[#1a1c19] text-xs font-semibold py-2.5 rounded-lg font-bold hover:bg-[#ffe08f] transition-all"
                >
                  Gerar Rota
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification HUD */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[1000] bg-[#e6c364] text-black font-semibold text-xs py-3.5 px-5 rounded-lg shadow-xl shadow-black/80 border border-[#ffe08f]/20 flex items-center gap-2 animate-bounce">
          <span>🚚</span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
