import React from 'react';
import { 
  Sparkles, 
  Phone, 
  TrendingUp, 
  DollarSign, 
  Package, 
  ShoppingCart, 
  Sliders, 
  Plus, 
  Minus, 
  Check, 
  RotateCcw, 
  X, 
  User, 
  CreditCard 
} from 'lucide-react';

interface VendasViewProps {
  onSendMessage: (txt: string) => void;
  onNavigate: (view: string) => void;
}

export default function VendasView({ onSendMessage, onNavigate }: VendasViewProps) {
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  // Recent sales state containing dynamic orders
  const [recentOrders, setRecentOrders] = React.useState([
    { id: '#ORD-8842', client: 'Hotel Imperial', detail: '50x Gelo de Coco + 20x Gelo Puro', value: 800.00, status: 'PAGO', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
    { id: '#ORD-8841', client: 'Conveniência Select', detail: '100x Gelo Puro', value: 800.00, status: 'CONFIRMADO', color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
    { id: '#ORD-8840', client: 'Churrascaria Gaúcha', detail: '15x Gelo Puro + 10x Gelo Morango', value: 270.00, status: 'PENDENTE', color: 'text-amber-500 bg-amber-500/10 border-amber-500/20' }
  ]);

  // Current shelf inventory levels
  const [inventoryLevels, setInventoryLevels] = React.useState<Record<string, number>>({
    'Gelo de Coco': 120,
    'Gelo Puro': 450,
    'Gelo Morango': 80,
    'Gelo Maracujá': 95,
    'Gelo Melancia': 60,
    'Gelo Maçã Verde': 75
  });

  // Base calibration for mock total + any input sales
  const baseFaturamento = 31855; // calibration index
  const dynamicSalesTotal = recentOrders.reduce((sum, ord) => sum + ord.value, 0);
  const totalFaturamento = baseFaturamento + dynamicSalesTotal;

  // Popup Modals toggle
  const [isVendaModalOpen, setIsVendaModalOpen] = React.useState(false);
  const [isEstoqueModalOpen, setIsEstoqueModalOpen] = React.useState(false);

  // New Venda form state
  const [clientName, setClientName] = React.useState('Consumidor Final');
  const [paymentMethod, setPaymentMethod] = React.useState('PIX');
  const [vendaStatus, setVendaStatus] = React.useState('PAGO');

  // Quantities for each type during new sale
  const [saleCoco, setSaleCoco] = React.useState(0);
  const [salePuro, setSalePuro] = React.useState(0);
  const [saleMorango, setSaleMorango] = React.useState(0);
  const [saleMaracuja, setSaleMaracuja] = React.useState(0);
  const [saleMelancia, setSaleMelancia] = React.useState(0);
  const [saleMacaVerde, setSaleMacaVerde] = React.useState(0);

  // Prices per bag
  const prices: Record<string, number> = {
    'Gelo de Coco': 12.00,
    'Gelo Puro': 8.00,
    'Gelo Morango': 15.00,
    'Gelo Maracujá': 15.00,
    'Gelo Melancia': 15.00,
    'Gelo Maçã Verde': 15.00
  };

  // Quick Adjustment states
  const [selectedProductAdj, setSelectedProductAdj] = React.useState('Gelo Puro');
  const [adjustmentValue, setAdjustmentValue] = React.useState(50);
  const [adjustmentType, setAdjustmentType] = React.useState<'add' | 'remove'>('add');

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const handleContactAction = () => {
    triggerToast("Iniciando contato com Bar do João... Redirecionando para o canal de atendimento Whatsapp/Comercial.");
  };

  const handleRegisterSale = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Compile items sold
    const items = [
      { name: 'Gelo de Coco', qty: saleCoco },
      { name: 'Gelo Puro', qty: salePuro },
      { name: 'Gelo Morango', qty: saleMorango },
      { name: 'Gelo Maracujá', qty: saleMaracuja },
      { name: 'Gelo Melancia', qty: saleMelancia },
      { name: 'Gelo Maçã Verde', qty: saleMacaVerde }
    ].filter(i => i.qty > 0);

    if (items.length === 0) {
      triggerToast("Erro: Selecione pelo menos 1 saco de gelo para faturar!");
      return;
    }

    // Check shelf stock levels
    let stockCheckPassed = true;
    for (const item of items) {
      if ((inventoryLevels[item.name] || 0) < item.qty) {
        stockCheckPassed = false;
      }
    }

    // Deduct stock
    const updatedInventory = { ...inventoryLevels };
    items.forEach(item => {
      updatedInventory[item.name] = Math.max(0, (updatedInventory[item.name] || 0) - item.qty);
    });
    setInventoryLevels(updatedInventory);

    // Compute value
    const totalSaleValue = items.reduce((sum, item) => sum + (item.qty * prices[item.name]), 0);
    const orderId = `#ORD-${Math.floor(Math.random() * 1000) + 8845}`;
    const detailString = items.map(item => `${item.qty}x ${item.name.replace('Gelo ', '')}`).join(' + ');

    const newOrder = {
      id: orderId,
      client: clientName,
      detail: detailString,
      value: totalSaleValue,
      status: vendaStatus,
      color: vendaStatus === 'PAGO' 
        ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' 
        : vendaStatus === 'CONFIRMADO'
          ? 'text-blue-400 bg-blue-500/10 border-blue-500/20'
          : 'text-amber-500 bg-amber-500/10 border-amber-500/20'
    };

    setRecentOrders([newOrder, ...recentOrders]);
    setIsVendaModalOpen(false);
    
    // Reset quantities
    setSaleCoco(0);
    setSalePuro(0);
    setSaleMorango(0);
    setSaleMaracuja(0);
    setSaleMelancia(0);
    setSaleMacaVerde(0);
    setClientName('Consumidor Final');

    if (!stockCheckPassed) {
      triggerToast(`Venda ${orderId} registrada! Atenção: Alguns itens ultrapassaram o estoque físico e zeraram a prateleira.`);
    } else {
      triggerToast(`Checkout Concluído! Venda ${orderId} de R$ ${totalSaleValue.toFixed(2)} faturada e enviada para expedição.`);
    }
  };

  const handleAdjustInventory = (e: React.FormEvent) => {
    e.preventDefault();
    const qtyMod = adjustmentType === 'add' ? adjustmentValue : -adjustmentValue;
    const current = inventoryLevels[selectedProductAdj] || 0;
    const newValue = Math.max(0, current + qtyMod);

    setInventoryLevels({
      ...inventoryLevels,
      [selectedProductAdj]: newValue
    });

    setIsEstoqueModalOpen(false);
    triggerToast(`Estoque de ${selectedProductAdj} ajustado para ${newValue} un (Modificação: ${qtyMod > 0 ? '+' : ''}${qtyMod} sacos).`);
  };

  const renderValue = (val: number | string) => {
    if (typeof val === 'number') {
      return `R$ ${val.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    return val;
  };

  const topClients = [
    { rank: '01', name: 'Restaurante Sabor Real', purchases: '8 compras/mês', faturamento: 'R$ 15.200' },
    { rank: '02', name: 'Posto Ipiranga Centro', purchases: '12 compras/mês', faturamento: 'R$ 12.850' },
    { rank: '03', name: 'Eventos VIP Ltda', purchases: '3 compras/mês', faturamento: 'R$ 9.400' },
    { rank: '04', name: 'Supermercado BH', purchases: '20 compras/mês', faturamento: 'R$ 7.100' },
    { rank: '05', name: 'Quiosque do Mar', purchases: '5 compras/mês', faturamento: 'R$ 5.900' }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* View Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#e5e2e1]">Painel Comercial</h2>
          <p className="text-sm text-[#d0c5b2]/75 mt-1">SVD / PDV Integrado: Realize faturamento rápido e gerencie a prateleira em tempo de checkout.</p>
        </div>
        <div className="bg-[#141414] border border-[#222222] px-4 py-2 rounded-lg font-mono text-xs flex gap-6">
          <div>
            <span className="text-gray-500 block text-[9px] uppercase">Receitas Totais</span>
            <span className="font-bold text-[#e6c364] text-sm">
              R$ {totalFaturamento.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
          <div className="w-px bg-neutral-800"></div>
          <div>
            <span className="text-gray-500 block text-[9px] uppercase">Prateleiras</span>
            <span className="font-bold text-cyan-400 text-sm">
              {(Object.values(inventoryLevels) as number[]).reduce((a, b) => a + b, 0)} sacos
            </span>
          </div>
        </div>
      </div>

      {/* PDV / SVD Action Center (requested option buttons + live shelf tracker) */}
      <section className="bg-gradient-to-r from-[#171614] to-[#141414] border border-[#e6c364]/30 rounded-xl p-6 relative overflow-hidden shadow-lg shadow-amber-500/5">
        <div className="absolute right-0 bottom-0 w-36 h-36 bg-[#e6c364]/5 rounded-full blur-2xl pointer-events-none"></div>
        
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 relative z-10">
          <div className="max-w-2xl">
            <h3 className="text-sm font-bold text-[#e6c364] uppercase tracking-wider flex items-center gap-2">
              ⚡ Central de Vendas &amp; Estoque da Prateleira
            </h3>
            <p className="text-xs text-[#d0c5b2]/65 mt-1 leading-relaxed">
              Use estes botões rápidos para simular um Ponto de Venda comercial. Você pode realizar vendas diretas (faturando itens da prateleira) e reabastecer ou registrar perdas de estoque com ajuste de prateleira dinâmica.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3.5 w-full xl:w-auto shrink-0">
            {/* Real Fazer Venda button */}
            <button 
              id="vendas-btn-fazer-venda"
              onClick={() => setIsVendaModalOpen(true)}
              className="flex-1 sm:flex-initial px-5 py-3 bg-[#e6c364] hover:bg-[#ffe08f] text-black font-black text-xs rounded-lg flex items-center justify-center gap-2.5 transition-all active:scale-95 duration-100 shadow-md shadow-amber-500/10 cursor-pointer uppercase tracking-wider"
            >
              <ShoppingCart className="w-4 h-4 text-black shrink-0 font-bold" />
              <span>Fazer Venda (Checkout Rápido)</span>
            </button>

            {/* Shelf Stock adjust button */}
            <button 
              id="vendas-btn-ajustar-estoque"
              onClick={() => setIsEstoqueModalOpen(true)}
              className="flex-grow sm:flex-initial px-5 py-3 bg-[#1e1e1e] border border-[#2d2d2a] hover:bg-[#282725] text-[#d0c5b2] font-bold text-xs rounded-lg flex items-center justify-center gap-2.5 transition-all active:scale-95 duration-100 cursor-pointer uppercase tracking-wider"
            >
              <Sliders className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Ajuste de Prateleira (Estoques)</span>
            </button>
          </div>
        </div>

        {/* Dynamic Shelf Display */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-6 border-t border-[#312e27] pt-6">
          {Object.entries(inventoryLevels).map(([name, qtyVal]) => {
            const qty = qtyVal as number;
            let colorBorder = 'border-zinc-800';
            let icon = '🧊';
            if (name.includes('Coco')) { colorBorder = 'border-[#c9a84c]/20 bg-[#c9a84c]/5 text-[#e6c364]'; icon = '🥥'; }
            else if (name.includes('Puro')) { colorBorder = 'border-cyan-500/20 bg-cyan-500/5 text-cyan-400'; icon = '💎'; }
            else if (name.includes('Morango')) { colorBorder = 'border-rose-500/20 bg-rose-500/5 text-rose-400'; icon = '🍓'; }
            else if (name.includes('Maracujá')) { colorBorder = 'border-yellow-500/20 bg-yellow-500/5 text-yellow-400'; icon = '🍋'; }
            else if (name.includes('Melancia')) { colorBorder = 'border-emerald-500/20 bg-emerald-500/5 text-emerald-400'; icon = '🍉'; }
            else if (name.includes('Verde')) { colorBorder = 'border-lime-500/20 bg-lime-500/5 text-lime-400'; icon = '🍏'; }

            return (
              <div key={name} className={`flex flex-col justify-between p-3.5 rounded-lg border bg-[#161515] transition-all hover:bg-[#1a1919] ${colorBorder}`}>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] uppercase font-bold tracking-wider truncate mr-1">{name.replace('Gelo ', '')}</span>
                  <span className="text-xs">{icon}</span>
                </div>
                <div className="mt-3.5 flex items-baseline gap-1">
                  <span className={`text-xl font-bold font-mono ${qty <= 15 ? 'text-rose-500' : 'text-white'}`}>{qty}</span>
                  <span className="text-[10px] text-gray-500 font-mono">un</span>
                </div>
                {qty <= 15 ? (
                  <span className="text-[8px] font-bold text-rose-500 uppercase tracking-widest mt-1">Crítico / Baixo</span>
                ) : (
                  <span className="text-[8px] font-bold text-emerald-500/60 uppercase tracking-widest mt-1">Giro Normal</span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* IA Recommendation Alert card */}
      <section className="bg-[#141414] border border-[#e6c364]/20 rounded-xl p-5 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md leading-normal">
        <div className="absolute -right-10 -top-10 w-48 h-48 bg-[#e6c364]/5 rounded-full blur-2xl pointer-events-none"></div>
        <div className="flex gap-4 items-start relative z-10">
          <div className="w-12 h-12 rounded-full bg-[#c9a84c]/20 flex items-center justify-center shrink-0 border border-[#c9a84c]/30 text-[#e6c364]">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-xs text-[#e6c364] uppercase tracking-wider mb-1">IA Insight — Recomendação</h3>
            <p className="text-sm text-[#e5e2e1]">O cliente <strong className="text-[#e6c364]">Bar do João</strong> está há 18 dias sem realizar compras.</p>
            <p className="text-xs text-[#d0c5b2]/60 mt-1">Frequência média de compra ideal de gelo saborizado: 7 dias. Risco alto de churn.</p>
          </div>
        </div>
        <button 
          id="vendas-btn-contact-client"
          onClick={handleContactAction}
          className="w-full md:w-auto px-6 py-2.5 bg-[#c9a84c] text-[#1a1c19] font-bold text-sm rounded-lg hover:bg-[#ffe08f] transition-all whitespace-nowrap z-10 active:scale-95 duration-150 flex items-center justify-center gap-2"
        >
          <Phone className="w-4 h-4" />
          <span>Falar com o Cliente</span>
        </button>
      </section>

      {/* Core Vendas & Clients Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Weekly sales summary chart with columns */}
        <section className="lg:col-span-2 bg-[#141414] border border-[#222222]/60 rounded-xl p-6 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-[#222222]/20">
            <div>
              <h3 className="font-bold text-sm text-[#e5e2e1] uppercase tracking-wider">Estatísticas Semanais</h3>
              <p className="text-[10px] text-[#d0c5b2]/50 mt-1 uppercase tracking-wider">Evolução de faturamento de polpas e gelos</p>
            </div>
            <span className="text-xs text-[#d0c5b2]/60 border border-[#353534] px-2.5 py-1 rounded">Últimos 30 dias</span>
          </div>

          <div className="flex-grow flex items-end justify-around gap-4 h-48 pt-6">
            <div className="flex flex-col items-center gap-2 w-full group cursor-pointer animate-fade-in">
              <div className="w-full bg-[#1e1e1d] border border-neutral-800 hover:border-amber-500/20 hover:bg-[#e6c364]/20 rounded-t-lg h-[40%] relative transition-all duration-200">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#201f1f] text-[10px] text-[#d0c5b2] px-2 py-0.5 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity font-mono whitespace-nowrap z-10">R$ 12k</div>
              </div>
              <span className="text-[10px] text-[#d0c5b2]/50 font-mono">Sem 01</span>
            </div>

            <div className="flex flex-col items-center gap-2 w-full group cursor-pointer">
              <div className="w-full bg-[#1e1e1d] border border-neutral-800 hover:border-amber-500/20 hover:bg-[#e6c364]/20 rounded-t-lg h-[60%] relative transition-all duration-200">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#201f1f] text-[10px] text-[#d0c5b2] px-2 py-0.5 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity font-mono whitespace-nowrap z-10">R$ 18k</div>
              </div>
              <span className="text-[10px] text-[#d0c5b2]/50 font-mono">Sem 02</span>
            </div>

            <div className="flex flex-col items-center gap-2 w-full group cursor-pointer">
              <div className="w-full bg-[#c9a84c] rounded-t-lg h-[90%] relative transition-all duration-200 shadow-[0_0_15px_rgba(201,168,76,0.25)]">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#c9a84c] text-[10px] text-[#1a1c19] font-bold px-2 py-0.5 rounded shadow font-mono whitespace-nowrap z-10">R$ 28k</div>
              </div>
              <span className="text-[10px] text-[#e6c364] font-bold font-mono">Sem 03</span>
            </div>

            <div className="flex flex-col items-center gap-2 w-full group cursor-pointer1">
              <div className="w-full bg-[#1e1e1d] border border-neutral-800 hover:border-amber-500/20 hover:bg-[#e6c364]/20 rounded-t-lg h-[50%] relative transition-all duration-200">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#201f1f] text-[10px] text-[#d0c5b2] px-2 py-0.5 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity font-mono whitespace-nowrap z-10">R$ 15k</div>
              </div>
              <span className="text-[10px] text-[#d0c5b2]/50 font-mono">Sem 04</span>
            </div>
          </div>
        </section>

        {/* Top active commercial clients lists */}
        <section className="bg-[#141414] border border-[#222222]/60 rounded-xl flex flex-col justify-between">
          <div className="p-5 pb-4 border-b border-[#222222]/20 bg-[#1c1b1b]">
            <h3 className="font-bold text-sm text-[#e5e2e1] uppercase tracking-wider flex items-center gap-2">
              ⭐ Melhores Faturamentos
            </h3>
            <p className="text-[10px] text-[#d0c5b2]/50 mt-1 uppercase tracking-wider">Histórico comercial de compras acumulado</p>
          </div>

          <div className="flex-grow flex flex-col justify-around p-2">
            {topClients.map((client, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 hover:bg-[#201f1f]/50 transition-colors rounded-lg group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#1c1b1b] border border-[#222] text-[#d0c5b2]/60 flex items-center justify-center text-xs font-mono font-bold">
                    {client.rank}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#e5e2e1] group-hover:text-[#e6c364] transition-colors">{client.name}</h4>
                    <p className="text-[10px] text-[#d0c5b2]/50 font-sans mt-0.5">{client.purchases}</p>
                  </div>
                </div>
                <span className="text-xs font-mono font-black text-[#e6c364]">{client.faturamento}</span>
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* Feed of recent logistics order bills */}
      <section className="bg-[#141414] border border-[#222222]/60 rounded-xl flex flex-col">
        <div className="p-5 pb-4 border-b border-[#222222]/20 flex justify-between items-center bg-[#1c1b1b]">
          <div>
            <h3 className="font-bold text-sm text-[#e5e2e1] uppercase tracking-wider">Faturamentos Recentes (PDV)</h3>
            <p className="text-[10px] text-[#d0c5b2]/50 mt-1 uppercase tracking-wider">Últimos pedidos faturados do estoque central</p>
          </div>
          <span className="text-xs text-[#e6c364] font-bold font-mono">
            Integrado em tempo real
          </span>
        </div>

        <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentOrders.map((ord, idx) => (
            <div key={idx} className="p-4 bg-[#1c1b1b] rounded-xl border border-[#222222]/60 flex flex-col justify-between hover:border-[#e6c364]/30 transition-all">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold text-[#e6c364] font-mono">{ord.id}</span>
                <span className={`inline-block px-2.5 py-0.5 rounded text-[9px] font-bold font-mono tracking-wide border ${ord.color}`}>
                  {ord.status}
                </span>
              </div>

              <div className="space-y-1 my-3">
                <h4 className="text-xs font-bold text-[#e5e2e1]">{ord.client}</h4>
                <p className="text-[11px] text-[#d0c5b2]/60 leading-relaxed">{ord.detail}</p>
              </div>

              <div className="border-t border-[#222]/20 pt-3 text-right">
                <span className="text-xs font-mono font-black text-[#e5e2e1]">
                  {renderValue(ord.value)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* POPUP MODAL: FAZER VENDA (Checkout Rápido) */}
      {isVendaModalOpen && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-[999] overflow-y-auto animate-fade-in">
          <div className="bg-[#141414] border border-[#e6c364]/30 max-w-lg w-full rounded-xl overflow-hidden shadow-2xl p-6 relative my-8">
            <div className="flex justify-between items-center border-b border-[#222] pb-3 mb-4">
              <h3 className="text-base font-bold text-[#e6c364] flex items-center gap-2">
                💰 Checkout Rápido (Lançar Venda SVD)
              </h3>
              <button 
                onClick={() => setIsVendaModalOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-full hover:bg-neutral-800 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRegisterSale} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-[#d0c5b2]/75 font-semibold uppercase tracking-wider">Cliente Destinatário</label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
                    <input 
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full bg-[#1a1919] text-xs text-[#e5e2e1] border border-zinc-800 rounded-lg pl-9 pr-3 py-2.5 focus:border-[#e6c364] outline-none"
                      placeholder="Ex: Bar do Zé ou Consumidor Final"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-[#d0c5b2]/75 font-semibold uppercase tracking-wider">Método de Reclamação</label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-full bg-[#1a1919] text-xs text-[#e5e2e1] border border-zinc-800 rounded-lg pl-9 pr-3 py-2.5 focus:border-[#e6c364] outline-none appearance-none"
                    >
                      <option value="PIX">Pix (Imediato)</option>
                      <option value="DINHEIRO">Dinheiro (Espécie)</option>
                      <option value="CARTAO_CREDITO">Cartão de Crédito</option>
                      <option value="CARTAO_DEBITO">Cartão de Débito</option>
                      <option value="DUPLICATA">Faturado / Boleto</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-[#d0c5b2]/75 font-semibold uppercase tracking-wider">Status Financeiro</label>
                <div className="grid grid-cols-3 gap-2.5">
                  {['PAGO', 'CONFIRMADO', 'PENDENTE'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setVendaStatus(st)}
                      className={`py-2 text-[10px] font-bold rounded-lg border text-center transition-all ${
                        vendaStatus === st 
                          ? 'bg-[#e6c364] text-black border-[#e6c364]' 
                          : 'bg-[#1e1e1e] text-[#d0c5b2]/70 border-zinc-800 hover:bg-[#252525]'
                      }`}
                    >
                      {st === 'PAGO' ? '🟢 Pago' : st === 'CONFIRMADO' ? '🔵 Confirmado' : '🟡 Pendente'}
                    </button>
                  ))}
                </div>
              </div>

              {/* PRODUCT QUANTITY SELECTORS IN NEW SALE */}
              <div className="space-y-2 border-t border-[#222]/40 pt-4 mt-2">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] text-[#e6c364] font-bold uppercase tracking-wider">Produtos Vendidos (Sacaria)</span>
                  <span className="text-[9px] text-[#d0c5b2]/50">Preços tabelados por saco</span>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  {/* COCO */}
                  <div className="flex items-center justify-between bg-[#191817] p-2 rounded-lg border border-yellow-800/10">
                    <div className="min-w-0">
                      <span className="text-[11px] block font-bold text-[#e6c364] truncate">🥥 Coco</span>
                      <span className="text-[9px] text-gray-500 font-mono">Estoque: {inventoryLevels['Gelo de Coco']} un</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button 
                        type="button"
                        onClick={() => setSaleCoco(Math.max(0, saleCoco - 1))}
                        className="w-5 h-5 rounded bg-[#252423] text-[#d0c5b2] hover:bg-neutral-800 flex items-center justify-center font-bold"
                      >
                        -
                      </button>
                      <span className="w-6 text-center text-xs font-mono font-bold text-[#e5e2e1]">{saleCoco}</span>
                      <button 
                        type="button"
                        onClick={() => setSaleCoco(saleCoco + 1)}
                        className="w-5 h-5 rounded bg-[#252423] text-[#d0c5b2] hover:bg-neutral-800 flex items-center justify-center font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* PURO */}
                  <div className="flex items-center justify-between bg-[#191717] p-2 rounded-lg border border-cyan-800/10">
                    <div className="min-w-0">
                      <span className="text-[11px] block font-bold text-cyan-400 truncate">💎 Puro</span>
                      <span className="text-[9px] text-gray-500 font-mono">Estoque: {inventoryLevels['Gelo Puro']} un</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button 
                        type="button"
                        onClick={() => setSalePuro(Math.max(0, salePuro - 5))}
                        className="w-5 h-5 rounded bg-[#252423] text-[#d0c5b2] hover:bg-neutral-800 flex items-center justify-center font-bold text-[9px]"
                      >
                        -5
                      </button>
                      <span className="w-6 text-center text-xs font-mono font-bold text-cyan-400">{salePuro}</span>
                      <button 
                        type="button"
                        onClick={() => setSalePuro(salePuro + 5)}
                        className="w-5 h-5 rounded bg-[#252423] text-[#d0c5b2] hover:bg-neutral-800 flex items-center justify-center font-bold text-[9px]"
                      >
                        +5
                      </button>
                    </div>
                  </div>

                  {/* MORANGO */}
                  <div className="flex items-center justify-between bg-[#191717] p-2 rounded-lg border border-rose-800/10">
                    <div className="min-w-0">
                      <span className="text-[11px] block font-bold text-rose-400 truncate">🍓 Morango</span>
                      <span className="text-[9px] text-gray-500 font-mono">Estoque: {inventoryLevels['Gelo Morango']} un</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button 
                        type="button"
                        onClick={() => setSaleMorango(Math.max(0, saleMorango - 1))}
                        className="w-5 h-5 rounded bg-[#252423] text-[#d0c5b2] hover:bg-neutral-800 flex items-center justify-center font-bold"
                      >
                        -
                      </button>
                      <span className="w-6 text-center text-xs font-mono font-bold text-rose-400">{saleMorango}</span>
                      <button 
                        type="button"
                        onClick={() => setSaleMorango(saleMorango + 1)}
                        className="w-5 h-5 rounded bg-[#252423] text-[#d0c5b2] hover:bg-neutral-800 flex items-center justify-center font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* MARACUJÁ */}
                  <div className="flex items-center justify-between bg-[#191717] p-2 rounded-lg border border-yellow-850/10">
                    <div className="min-w-0">
                      <span className="text-[11px] block font-bold text-yellow-500 truncate">🍋 Maracujá</span>
                      <span className="text-[9px] text-gray-500 font-mono">Estoque: {inventoryLevels['Gelo Maracujá']} un</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button 
                        type="button"
                        onClick={() => setSaleMaracuja(Math.max(0, saleMaracuja - 1))}
                        className="w-5 h-5 rounded bg-[#252423] text-[#d0c5b2] hover:bg-neutral-800 flex items-center justify-center font-bold"
                      >
                        -
                      </button>
                      <span className="w-6 text-center text-xs font-mono font-bold text-yellow-500">{saleMaracuja}</span>
                      <button 
                        type="button"
                        onClick={() => setSaleMaracuja(saleMaracuja + 1)}
                        className="w-5 h-5 rounded bg-[#252423] text-[#d0c5b2] hover:bg-neutral-800 flex items-center justify-center font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* MELANCIA */}
                  <div className="flex items-center justify-between bg-[#191717] p-2 rounded-lg border border-emerald-800/10">
                    <div className="min-w-0">
                      <span className="text-[11px] block font-bold text-emerald-400 truncate">🍉 Melancia</span>
                      <span className="text-[9px] text-gray-500 font-mono">Estoque: {inventoryLevels['Gelo Melancia']} un</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button 
                        type="button"
                        onClick={() => setSaleMelancia(Math.max(0, saleMelancia - 1))}
                        className="w-5 h-5 rounded bg-[#252423] text-[#d0c5b2] hover:bg-neutral-800 flex items-center justify-center font-bold"
                      >
                        -
                      </button>
                      <span className="w-6 text-center text-xs font-mono font-bold text-emerald-400">{saleMelancia}</span>
                      <button 
                        type="button"
                        onClick={() => setSaleMelancia(saleMelancia + 1)}
                        className="w-5 h-5 rounded bg-[#252423] text-[#d0c5b2] hover:bg-neutral-800 flex items-center justify-center font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* MAÇÃ VERDE */}
                  <div className="flex items-center justify-between bg-[#191717] p-2 rounded-lg border border-lime-800/10">
                    <div className="min-w-0">
                      <span className="text-[11px] block font-bold text-lime-400 truncate">🍏 M. Verde</span>
                      <span className="text-[9px] text-gray-500 font-mono">Estoque: {inventoryLevels['Gelo Maçã Verde']} un</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button 
                        type="button"
                        onClick={() => setSaleMacaVerde(Math.max(0, saleMacaVerde - 1))}
                        className="w-5 h-5 rounded bg-[#252423] text-[#d0c5b2] hover:bg-neutral-800 flex items-center justify-center font-bold"
                      >
                        -
                      </button>
                      <span className="w-6 text-center text-xs font-mono font-bold text-lime-400">{saleMacaVerde}</span>
                      <button 
                        type="button"
                        onClick={() => setSaleMacaVerde(saleMacaVerde + 1)}
                        className="w-5 h-5 rounded bg-[#252423] text-[#d0c5b2] hover:bg-neutral-800 flex items-center justify-center font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamically Calced Total */}
              <div className="bg-[#1c1a16] border border-[#e6c364]/10 rounded-lg p-3.5 flex justify-between items-center text-xs mt-4">
                <span className="text-[#d0c5b2]/70 font-semibold uppercase">TOTAL DESTA COMPRA:</span>
                <span className="font-mono text-base font-black text-[#e6c364]">
                  R$ {(
                    (saleCoco * prices['Gelo de Coco']) +
                    (salePuro * prices['Gelo Puro']) +
                    (saleMorango * prices['Gelo Morango']) +
                    (saleMaracuja * prices['Gelo Maracujá']) +
                    (saleMelancia * prices['Gelo Melancia']) +
                    (saleMacaVerde * prices['Gelo Maçã Verde'])
                  ).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
              </div>

              {/* FOOTER ACTIONS */}
              <div className="flex gap-4 pt-4 border-t border-[#222]">
                <button 
                  type="button"
                  onClick={() => setIsVendaModalOpen(false)}
                  className="flex-1 bg-[#1e1e1e] hover:bg-[#252525] text-gray-300 text-xs font-bold py-3 rounded-lg border border-zinc-800 cursor-pointer"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-[#c9a84c] to-[#e6c364] hover:from-[#ffe08f] hover:to-[#e6c364] text-black text-xs font-black py-3 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <Check className="w-4 h-4" />
                  <span>Faturar Pedido (SVD)</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* POPUP MODAL: AJUSTE DE ESTOQUE / PRATELEIRA */}
      {isEstoqueModalOpen && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-[999] overflow-y-auto animate-fade-in">
          <div className="bg-[#141414] border border-[#e6c364]/20 max-w-sm w-full rounded-xl overflow-hidden shadow-2xl p-6 relative">
            <div className="flex justify-between items-center border-b border-[#222] pb-3 mb-4">
              <h3 className="text-base font-bold text-[#e6c364] flex items-center gap-2">
                ⚙️ Ajuste Físico Prateleira
              </h3>
              <button 
                onClick={() => setIsEstoqueModalOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-full hover:bg-neutral-800 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdjustInventory} className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-[#d0c5b2]/70 font-semibold uppercase tracking-wider">Item a Ajustar</label>
                <select
                  value={selectedProductAdj}
                  onChange={(e) => setSelectedProductAdj(e.target.value)}
                  className="w-full bg-[#1b1a1a] text-xs text-[#e5e2e1] border border-zinc-800 rounded-lg p-2.5 focus:border-[#e6c364] outline-none"
                >
                  {Object.keys(inventoryLevels).map((prod) => (
                    <option key={prod} value={prod}>{prod} (Atual: {inventoryLevels[prod]} un)</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-[#d0c5b2]/70 font-semibold uppercase tracking-wider">Tipo de Correção</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAdjustmentType('add')}
                    className={`py-2 text-xs font-bold rounded-lg border text-center transition-all ${
                      adjustmentType === 'add' 
                        ? 'bg-[#e6c364]/15 text-[#e6c364] border-[#e6c364]/30' 
                        : 'bg-[#1e1e1e] text-[#d0c5b2]/50 border-zinc-800 hover:bg-[#222]'
                    }`}
                  >
                    ➕ Entrada / Abastecer
                  </button>
                  <button
                    type="button"
                    onClick={() => setAdjustmentType('remove')}
                    className={`py-2 text-xs font-bold rounded-lg border text-center transition-all ${
                      adjustmentType === 'remove' 
                        ? 'bg-rose-500/15 text-rose-400 border-rose-500/20' 
                        : 'bg-[#1e1e1e] text-[#d0c5b2]/50 border-zinc-800 hover:bg-[#222]'
                    }`}
                  >
                    ➖ Retirada / Baixa
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-[#d0c5b2]/70 font-semibold uppercase tracking-wider">Quantidade em Sacos</label>
                <input 
                  type="number"
                  min="1"
                  required
                  value={adjustmentValue}
                  onChange={(e) => setAdjustmentValue(Math.max(1, parseInt(e.target.value) || 0))}
                  className="w-full bg-[#1b1a1a] text-xs text-[#e5e2e1] font-mono text-center border border-zinc-800 rounded-lg p-3 focus:border-[#e6c364] outline-none text-lg font-bold"
                  placeholder="Ex: 50"
                />
              </div>

              <p className="text-[10px] text-gray-500 italic mt-2 leading-relaxed">
                * O ajuste de prateleira altera imediatamente o estoque de retalho direto sem impactar as receitas acumuladas das vendas diretas faturadas.
              </p>

              {/* FOOTER ACTIONS */}
              <div className="flex gap-4 pt-4 border-t border-[#222]">
                <button 
                  type="button"
                  onClick={() => setIsEstoqueModalOpen(false)}
                  className="flex-1 bg-[#1e1e1e] text-[#d0c5b2]/70 text-xs font-bold py-2.5 rounded-lg border border-zinc-800 cursor-pointer"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-[#e6c364] hover:bg-[#ffe08f] text-black text-xs font-black py-2.5 rounded-lg cursor-pointer transition-all"
                >
                  Confirmar Correção
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification HUD */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[1000] bg-[#e6c364] text-black font-semibold text-xs py-3.5 px-5 rounded-lg shadow-xl shadow-black/80 border border-[#ffe08f]/20 flex items-center gap-2 animate-bounce">
          <span>📦</span>
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
