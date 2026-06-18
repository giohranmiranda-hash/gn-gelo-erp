import React from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  Package, 
  Users, 
  FlameKindling,
  AlertTriangle,
  ChevronRight,
  TrendingDown,
  Wrench,
  Activity
} from 'lucide-react';

interface DashboardViewProps {
  onNavigate: (view: string) => void;
  inventoryCount: number;
}

export default function DashboardView({ onNavigate, inventoryCount }: DashboardViewProps) {
  const [hoveredPoint, setHoveredPoint] = React.useState<{ x: number, y: number, value: string, label: string } | null>(null);

  const flavorShare = [
    { name: 'Coco', pct: 35, color: '#e6c364' },
    { name: 'Maracujá', pct: 25, color: '#e2c375' },
    { name: 'Morango', pct: 20, color: '#ffb4ab' },
    { name: 'Maçã Verde', pct: 12, color: '#c7c7c3' },
    { name: 'Melancia', pct: 8, color: '#99907e' }
  ];

  // Raw sales coordinates for hovering
  const salesData = [
    { label: '01 Out', val: 120, x: 20, y: 120, value: 'R$ 8.200' },
    { label: '05 Out', val: 100, x: 74, y: 100, value: 'R$ 10.450' },
    { label: '10 Out', val: 110, x: 128, y: 110, value: 'R$ 9.800' },
    { label: '15 Out', val: 70, x: 182, y: 70, value: 'R$ 14.300' },
    { label: '20 Out', val: 90, x: 236, y: 90, value: 'R$ 12.100' },
    { label: '25 Out', val: 50, x: 290, y: 50, value: 'R$ 18.000' },
    { label: '28 Out', val: 70, x: 344, y: 70, value: 'R$ 15.400' },
    { label: '31 Out', val: 40, x: 400, y: 40, value: 'R$ 21.500' }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-[#e5e2e1] tracking-tight">Escritório Central</h2>
        <p className="text-sm text-[#d0c5b2]/70 mt-1">Acompanhamento executivo de performance, eficiência e faturamento comercial.</p>
      </div>

      {/* Main KPI Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Net Profit Core Board */}
        <div className="lg:col-span-8 p-6 md:p-8 rounded-xl bg-[#141414] border border-[#222222]/60 relative overflow-hidden soft-shadow group">
          <div className="absolute right-0 top-0 w-48 h-48 bg-gradient-to-bl from-[#e6c364]/5 to-transparent rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="flex flex-col h-full justify-between gap-6 z-10 relative">
            <div>
              <p className="text-xs text-[#d0c5b2]/60 uppercase tracking-widest font-semibold">LUCRO LÍQUIDO DO MÊS</p>
              <div className="flex items-baseline gap-4 mt-3">
                <span className="text-4xl md:text-5xl font-bold text-[#e6c364] tracking-tight">R$ 42.500</span>
                <span className="bg-[#e6c364]/10 text-[#e6c364] px-2.5 py-1 rounded text-xs font-bold font-mono tracking-wider flex items-center gap-1">
                  +12% vs. ant
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-[#222222]/20 pt-6">
              <div>
                <p className="text-[11px] text-[#d0c5b2]/60 uppercase tracking-wider">Faturado</p>
                <p className="text-lg font-bold text-[#e5e2e1] mt-0.5">R$ 120.000</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-[#d0c5b2]/60 uppercase tracking-wider">Custos Operacionais</p>
                <p className="text-lg font-bold text-rose-400 mt-0.5">R$ 77.500</p>
              </div>
            </div>

            <div className="space-y-2 mt-2">
              <div className="flex justify-between text-xs text-[#d0c5b2]/75">
                <span>Progresso para atingir rentabilidade ideal</span>
                <span className="font-semibold text-[#e6c364]">65%</span>
              </div>
              <div className="w-full h-2.5 bg-[#201f1f] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[#c9a84c] to-[#e6c364] rounded-full progress-bar-glow" 
                  style={{ width: '65%' }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Small Metrics Bento Grid */}
        <div className="lg:col-span-4 grid grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#141414] border border-[#222222]/30 flex flex-col justify-between hover:border-[#e6c364]/40 transition-colors cursor-pointer" onClick={() => onNavigate('vendas')}>
            <div className="flex justify-between items-start">
              <div className="p-2 rounded-lg bg-[#c9a84c]/10 text-[#e6c364]">
                <TrendingUp className="w-4 h-4" />
              </div>
              <span className="text-[10px] text-[#e6c364] font-bold font-mono">+8.5%</span>
            </div>
            <div className="mt-4">
              <span className="text-[10px] text-[#d0c5b2]/60 uppercase tracking-widest font-semibold block">VENDAS</span>
              <span className="text-lg font-bold text-[#e5e2e1] block mt-1">R$ 120.3K</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#141414] border border-[#222222]/30 flex flex-col justify-between hover:border-[#e2c375]/40 transition-colors cursor-pointer" onClick={() => onNavigate('financeiro')}>
            <div className="flex justify-between items-start">
              <div className="p-2 rounded-lg bg-[#e2c375]/10 text-[#e2c375]">
                <DollarSign className="w-4 h-4" />
              </div>
              <span className="text-[10px] text-[#e2c375] font-bold font-mono">+5.2%</span>
            </div>
            <div className="mt-4">
              <span className="text-[10px] text-[#d0c5b2]/60 uppercase tracking-widest font-semibold block">UNIDADES VEND</span>
              <span className="text-lg font-bold text-[#e5e2e1] block mt-1">15.240 un</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#141414] border border-[#222222]/30 flex flex-col justify-between hover:border-amber-400/40 transition-colors cursor-pointer" onClick={() => onNavigate('producao')}>
            <div className="flex justify-between items-start">
              <div className="p-2 rounded-lg bg-yellow-500/10 text-yellow-400">
                <Package className="w-4 h-4" />
              </div>
              <span className="text-[9px] bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded font-bold uppercase tracking-widest scale-90">Meta</span>
            </div>
            <div className="mt-4">
              <span className="text-[10px] text-[#d0c5b2]/60 uppercase tracking-widest font-semibold block">ESTOQUE</span>
              <span className="text-lg font-bold text-[#e5e2e1] block mt-1">{inventoryCount.toLocaleString('pt-BR')} un</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#141414] border border-[#222222]/30 flex flex-col justify-between hover:border-[#c7c7c3]/40 transition-colors">
            <div className="flex justify-between items-start">
              <div className="p-2 rounded-lg bg-[#c7c7c3]/10 text-[#c7c7c3]">
                <Activity className="w-4 h-4" />
              </div>
              <span className="text-[10px] text-[#c7c7c3] font-bold font-mono">94%</span>
            </div>
            <div className="mt-4">
              <span className="text-[10px] text-[#d0c5b2]/60 uppercase tracking-widest font-semibold block">PRODUÇÃO MÊS</span>
              <span className="text-lg font-bold text-[#e5e2e1] block mt-1">18.000t</span>
            </div>
          </div>
        </div>
      </div>

      {/* Auxiliary banner strip */}
      <div className="p-4 rounded-xl bg-[#141414] border border-[#222222]/50 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Users className="w-5 h-5 text-[#e6c364]" />
          <span className="text-xs text-[#d0c5b2] uppercase tracking-wider font-semibold">Carteira de Clientes Ativos do Mês</span>
        </div>
        <div className="text-lg font-black text-[#e6c364]">342 Atendidos</div>
      </div>

      {/* Main Charts Bento Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* SVG Sales Over Time Line Chart */}
        <div className="lg:col-span-8 p-6 rounded-xl bg-[#141414] border border-[#222222] flex flex-col justify-between soft-shadow relative">
          <div class="absolute right-0 top-0 p-4 opacity-5 pointer-events-none">
            <TrendingUp className="w-32 h-32 text-[#e6c364]" />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#d0c5b2] mb-1">Vendas por Período</h3>
            <p className="text-[10px] text-[#d0c5b2]/50 uppercase tracking-wider mb-6">Gráfico de desempenho semanal e evolução histórica</p>
          </div>

          <div className="relative w-full h-44 flex items-end">
            <svg 
              className="w-full h-full"
              viewBox="0 0 420 150" 
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="salesGrad" x1="0%" x2="0%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#c9a84c" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#c9a84c" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Area path */}
              <path 
                d="M20,120 L74,100 L128,110 L182,70 L236,90 L290,50 L344,70 L400,40 L400,150 L20,150 Z" 
                fill="url(#salesGrad)" 
              />

              {/* Line path */}
              <path 
                d="M20,120 L74,100 L128,110 L182,70 L236,90 L290,50 L344,70 L400,40" 
                fill="none" 
                stroke="#c9a84c" 
                strokeWidth="2.5" 
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Interactive nodes */}
              {salesData.map((pt, idx) => (
                <circle 
                  key={idx}
                  cx={pt.x}
                  cy={pt.y}
                  r={hoveredPoint?.x === pt.x ? "5" : "3.5"}
                  fill={hoveredPoint?.x === pt.x ? "#e6c364" : "#0A0A0A"}
                  stroke="#c9a84c"
                  strokeWidth="2"
                  className="cursor-pointer transition-all duration-150"
                  onMouseEnter={(e) => {
                    setHoveredPoint({
                      x: pt.x,
                      y: pt.y,
                      value: pt.value,
                      label: pt.label
                    });
                  }}
                  onMouseLeave={() => setHoveredPoint(null)}
                />
              ))}
            </svg>

            {/* Custom Tooltip */}
            {hoveredPoint && (
              <div 
                className="absolute z-20 bg-[#201f1f] border border-[#c9a84c]/40 p-2 rounded shadow-xl text-center text-xs pointer-events-none"
                style={{ 
                  left: `${(hoveredPoint.x / 420) * 100}%`, 
                  bottom: `${150 - hoveredPoint.y + 10}px`,
                  transform: 'translateX(-50%)'
                }}
              >
                <p className="text-[10px] text-[#d0c5b2]/60 font-semibold">{hoveredPoint.label}</p>
                <p className="font-bold text-[#e6c364] mt-0.5">{hoveredPoint.value}</p>
              </div>
            )}
          </div>

          <div className="flex justify-between text-[10px] text-[#d0c5b2]/50 font-mono mt-4 border-t border-[#222]/10 pt-2">
            <span>01 Out</span>
            <span>15 Out</span>
            <span>31 Out</span>
          </div>
        </div>

        {/* Circular Share of Flavors indicator */}
        <div className="lg:col-span-4 p-6 rounded-xl bg-[#141414] border border-[#222222]/60 flex flex-col justify-between soft-shadow">
          <div>
            <h3 className="text-sm font-semibold text-[#d0c5b2] mb-1">Sabores Mais Vendidos</h3>
            <p className="text-[10px] text-[#d0c5b2]/50 uppercase tracking-wider mb-4">Share de faturamento da distribuidora</p>
          </div>

          <div className="flex items-center gap-4 flex-grow my-2">
            <div className="relative w-28 h-28 shrink-0">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" fill="transparent" r="15.9" stroke="#222" strokeWidth="4"></circle>
                {/* Simulated Segment slices */}
                <circle cx="18" cy="18" fill="transparent" r="15.9" stroke="#e6c364" strokeWidth="4" strokeDasharray="35, 100" strokeDashoffset="0"></circle>
                <circle cx="18" cy="18" fill="transparent" r="15.9" stroke="#e2c375" strokeWidth="4" strokeDasharray="25, 100" strokeDashoffset="-35"></circle>
                <circle cx="18" cy="18" fill="transparent" r="15.9" stroke="#ffb4ab" strokeWidth="4" strokeDasharray="20, 100" strokeDashoffset="-60"></circle>
                <circle cx="18" cy="18" fill="transparent" r="15.9" stroke="#c7c7c3" strokeWidth="4" strokeDasharray="12, 100" strokeDashoffset="-80"></circle>
                <circle cx="18" cy="18" fill="transparent" r="15.9" stroke="#99907e" strokeWidth="4" strokeDasharray="8, 100" strokeDashoffset="-92"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs text-[#d0c5b2]/40">Favorito</span>
                <span className="text-sm font-bold text-[#e6c364]">Coco</span>
              </div>
            </div>

            <div className="flex-1 space-y-1.5">
              {flavorShare.map((f, i) => (
                <div key={i} className="flex justify-between items-center text-xs">
                  <span className="flex items-center gap-1.5 text-[#d0c5b2]/80">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: f.color }}></span>
                    {f.name}
                  </span>
                  <span className="font-bold text-[#e5e2e1]">{f.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Intelligent AI Alert center */}
      <div className="space-y-4">
        <h3 className="text-xs font-semibold text-[#d0c5b2] uppercase tracking-wider">Alertas Inteligentes e Monitoramento</h3>
        
        {/* Alert 1 */}
        <div className="p-4 bg-rose-950/15 border border-rose-500/20 rounded-xl flex items-center justify-between transition-colors hover:bg-rose-950/25">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-rose-500/10 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-rose-400" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#e5e2e1]">Estoque de Segurança Baixo: Coco (5kg)</p>
              <p className="text-xs text-[#d0c5b2]/60 mt-0.5">Déficit de insumo detectado na linha de extrusão. Menos de 150 kg em reserva na câmara Alfa.</p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('producao')}
            className="text-xs text-[#e6c364] font-bold hover:underline uppercase shrink-0 py-1.5 px-3 rounded bg-[#c9a84c]/10 border border-[#c9a84c]/20"
          >
            Repor Estoques
          </button>
        </div>

        {/* Alert 2 */}
        <div className="p-4 bg-[#141414] border border-[#222222]/60 rounded-xl flex items-center justify-between hover:border-[#e6c364]/20 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#c9a84c]/10 flex items-center justify-center shrink-0">
              <TrendingDown className="w-5 h-5 text-[#e6c364]" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#e5e2e1]">Meta Diária em Risco de Sobrecarga</p>
              <p className="text-xs text-[#d0c5b2]/60 mt-0.5">Faturamento do terceiro quadrante com 5% abaixo das estimativas inteligentes.</p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('ia')}
            className="text-xs text-[#d0c5b2]/70 hover:text-white uppercase transition-all"
          >
            Consultar IA
          </button>
        </div>
      </div>
    </div>
  );
}
