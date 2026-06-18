import React from 'react';
import { Transaction } from '../types';
import { 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight, 
  Download, 
  Plus, 
  Coins, 
  Users, 
  ArrowRight,
  Calculator,
  FlameKindling,
  History,
  TrendingUp,
  Percent,
  CheckCircle2,
  FileText,
  Sliders,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  TrendingDown
} from 'lucide-react';

interface FinanceiroViewProps {
  transactions: Transaction[];
  addTransaction: (tx: Transaction) => void;
  deleteTransaction: (id: string) => void;
  saldoFinanceiro: number;
}

export default function FinanceiroView({ 
  transactions, 
  addTransaction, 
  deleteTransaction, 
  saldoFinanceiro 
}: FinanceiroViewProps) {
  // Tabs: dre_mensal, dre_anual, gerencial, por_sabor, comissoes
  const [subTab, setSubTab] = React.useState<'dre_mensal' | 'dre_anual' | 'gerencial' | 'por_sabor' | 'comissoes'>('gerencial');
  
  // Scenario simulation for Monthly DRE ('real', 'optimist', 'conservative')
  const [scen, setScen] = React.useState<'real' | 'optimist' | 'conservative'>('real');
  
  // Interactive Simulator parameters with focus states for Vendas, Produção, and Gasto
  const [simSelectedFlavor, setSimSelectedFlavor] = React.useState<string>('Coco');
  const [simPrice, setSimPrice] = React.useState<number>(18.5);
  const [simVolume, setSimVolume] = React.useState<number>(5500);
  
  // Custom mode selector: 'vendas' | 'producao' | 'gasto'
  const [simMode, setSimMode] = React.useState<'vendas' | 'producao' | 'gasto'>('vendas');
  
  // Extra interactive inputs
  const [simCommissionPercent, setSimCommissionPercent] = React.useState<number>(8); // sales commission %
  const [simProductionBatchQty, setSimProductionBatchQty] = React.useState<number>(4500); // production batch units
  const [simCompressorEfficiency, setSimCompressorEfficiency] = React.useState<number>(88); // compressor efficiency %
  const [simWasteRate, setSimWasteRate] = React.useState<number>(4); // industrial loss/waste %
  const [simRawMaterialCostFactor, setSimRawMaterialCostFactor] = React.useState<number>(1.0); // MP multiplier cost factor
  const [simBatchEnergyCost, setSimBatchEnergyCost] = React.useState<number>(0.65); // energy utility R$/un
  const [simPackagingCostPerUnit, setSimPackagingCostPerUnit] = React.useState<number>(1.25); // packaging bag/box cost R$/un

  // Expanded groups in monthly DRE
  const [expandedGroups, setExpandedGroups] = React.useState<Record<string, boolean>>({
    'receitas': true,
    'deducoes': false,
    'cpv': true,
    'despesas': false,
    'financeiro': false
  });

  // Modal Dialog states
  const [modalOpen, setModalOpen] = React.useState(false);
  const [desc, setDesc] = React.useState('');
  const [type, setType] = React.useState<'income' | 'expense'>('income');
  const [amount, setAmount] = React.useState('5000');
  const [client, setClient] = React.useState('Festa e Cia');

  // Interactive Toast State
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Profitability per flavor mock definitions
  const profitability = [
    { flavor: 'Maçã Verde', revenue: 'R$ 45k', cost: 'R$ 26.1k', margin: '42%' },
    { flavor: 'Maracujá', revenue: 'R$ 38k', cost: 'R$ 23.5k', margin: '38%' },
    { flavor: 'Melancia', revenue: 'R$ 32k', cost: 'R$ 20.5k', margin: '36%' },
    { flavor: 'Morango', revenue: 'R$ 32k', cost: 'R$ 20.8k', margin: '35%' },
    { flavor: 'Coco', revenue: 'R$ 28k', cost: 'R$ 19.3k', margin: '31%' }
  ];

  const topSellers = [
    { name: 'Carlos Silva', region: 'Região Sul', commission: 'R$ 12.450', meta: '115%', pct: 100, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJpL6Q43SgrExtDpmiIf-Yrm0WXLZ8prqGWWjNduXZT5yPBUlmWbM-EsF-svyXbbJSVyo783RUqUjtZX9lnA58M0FfYMVTFAjYzDCyZ8CZu9HufY3SiTa3fF5lYxXcgmCHwdhLw0F8gkPFBTN3QmNmR7PtdyY3OjYhAmmqjjmo2-El4hkFjAn-lzjQ8QGM_HLVxYSvjQxSi1er_3i733LZ764BjS5bnuvivs6oI4oI4f0242g52i17QvU4WwB_MlkQ57H8IzZVbQ' },
    { name: 'Ana Paula', region: 'Região Sudeste', commission: 'R$ 9.800', meta: '92%', pct: 92, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNJiumZ6ZGbjRmSTS5t7x3GAjgI3_iUODdZOCvwGmAB-dnOZb9Bu_6gTUbAuxHV7IAYHRhf6C2Ohqzar-r-mOLARdAIAJJMatjwkVrjtZcKynmHL4fgYWLVigairjk2KgDfnmhm2X69u-6GwEVFz7oY0VHKl82kZVyPI8bj3v6EbsKeGctm2bFQbl4OB6N0w82O6x2rObIZCKKOD148KZtqURyxED_ne8_3W4MUndy3lVO_MMwnbIXuaKEA-Cj4tmWMuwwWcFUfA' },
    { name: 'Marcos Oliveira', region: 'Região Norte', commission: 'R$ 7.200', meta: '78%', pct: 78, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVonH9HNtJPOnyFEqrypnhIJp3scK2LvhicDN3yr8QilqF8gocNhOaMZOpieE7qWRAmYDWT2ioEWeAch9ASY9jA2m6bTgjhLPHG3mpIgl9bNYLGjb7afyYgyRKM9NLjiA547vN1NPpiWaG0C-iD4tJ7DxlSjFis-Dr-IDZXNxu2OYfDj1lmUSaSZUJ3JwsH_eWg28E8Wxv3Lx9--LY7RSmBBK-pOuDDM-u534W4BqPEWH5NV83PLYo38X5CXy_8AzxfvaaNo_0og' }
  ];

  // Dynamic values parsed from manual user transactions list
  const manualRevenueAdditions = transactions
    .filter(t => t.type === 'income' && t.status === 'PAGO')
    .reduce((sum, t) => sum + t.amount, 0);

  const energyExpensesOverride = transactions
    .filter(t => t.type === 'expense' && (t.description.toLowerCase().includes('ener') || t.description.toLowerCase().includes('enel') || t.description.toLowerCase().includes('luz')))
    .reduce((sum, t) => sum + t.amount, 0);

  const packagingExpensesOverride = transactions
    .filter(t => t.type === 'expense' && (t.description.toLowerCase().includes('embal') || t.description.toLowerCase().includes('plasti') || t.description.toLowerCase().includes('saco')))
    .reduce((sum, t) => sum + t.amount, 0);

  const logisticsExpensesOverride = transactions
    .filter(t => t.type === 'expense' && (t.description.toLowerCase().includes('log') || t.description.toLowerCase().includes('fret') || t.description.toLowerCase().includes('diesel') || t.description.toLowerCase().includes('frot')))
    .reduce((sum, t) => sum + t.amount, 0);

  const otherExpensesOverride = transactions
    .filter(t => t.type === 'expense' && !t.description.toLowerCase().includes('ener') && !t.description.toLowerCase().includes('enel') && !t.description.toLowerCase().includes('embal') && !t.description.toLowerCase().includes('log') && !t.description.toLowerCase().includes('fret'))
    .reduce((sum, t) => sum + t.amount, 0);

  // DRE Math calculations linked to scenario modifiers
  const scenMultiplier = scen === 'optimist' ? 1.15 : scen === 'conservative' ? 0.88 : 1.0;
  
  const baseRevenueCoco = 110000;
  const baseRevenueMaca = 85000;
  const baseRevenueTradicional = 85000 + manualRevenueAdditions;

  const v_receitaBruta = (baseRevenueCoco + baseRevenueMaca + baseRevenueTradicional) * scenMultiplier;
  
  // Deductions: 7% ICMS, 3.65% PIS/COFINS, 1% Abatements & Returns
  const v_icms = v_receitaBruta * 0.07;
  const v_pisCofins = v_receitaBruta * 0.0365;
  const v_devolucoes = v_receitaBruta * 0.01;
  const v_totalDeducoes = v_icms + v_pisCofins + v_devolucoes;
  const v_receitaLiquida = v_receitaBruta - v_totalDeducoes;

  // Cost of Goods Sold (CPV)
  const v_concentrado = v_receitaBruta * 0.12; 
  const v_embalagem = (18600 + packagingExpensesOverride) * (0.4 + 0.6 * scenMultiplier);
  const v_energia = (22400 + energyExpensesOverride) * (0.5 + 0.5 * scenMultiplier);
  const v_agua = 8500 * (0.6 + 0.4 * scenMultiplier);
  const v_totalCpv = v_concentrado + v_embalagem + v_energia + v_agua;
  const v_lucroBruto = v_receitaLiquida - v_totalCpv;

  // SG&A Operating Expenses
  const v_mkt = 6500;
  const v_comissoes = v_receitaBruta * 0.08; // 8% commissions
  const v_admin = (21000 + otherExpensesOverride);
  const v_logistica = (19200 + logisticsExpensesOverride) * (0.5 + 0.5 * scenMultiplier);
  const v_totalSga = v_mkt + v_comissoes + v_admin + v_logistica;
  const v_ebitda = v_lucroBruto - v_totalSga;

  // Financial Results
  const v_tarifas = v_receitaBruta * 0.015; // cards processing
  const v_juros = 4500;
  const v_totalFinanceiro = v_tarifas + v_juros;
  const v_lair = v_ebitda - v_totalFinanceiro;

  // Provision for Taxes (15%)
  const v_provisaoImpostos = v_lair > 0 ? v_lair * 0.15 : 0;
  const v_lucroLiquido = v_lair - v_provisaoImpostos;

  // EBITDA margin
  const ebitdaMarginPercent = v_receitaBruta > 0 ? (v_ebitda / v_receitaBruta) * 100 : 0;
  // Net profit margin
  const netMarginPercent = v_receitaBruta > 0 ? (v_lucroLiquido / v_receitaBruta) * 100 : 0;

  // Update sim sliders whenever simulate flavor selection changes
  React.useEffect(() => {
    if (simSelectedFlavor === 'Coco') {
      setSimPrice(18.5);
      setSimVolume(5500);
    } else if (simSelectedFlavor === 'Maçã Verde') {
      setSimPrice(22.0);
      setSimVolume(4000);
    } else if (simSelectedFlavor === 'Maracujá') {
      setSimPrice(20.0);
      setSimVolume(4500);
    } else if (simSelectedFlavor === 'Morango') {
      setSimPrice(19.0);
      setSimVolume(4200);
    } else { // Melancia
      setSimPrice(17.5);
      setSimVolume(5000);
    }
  }, [simSelectedFlavor]);

  // Flavor simulador math:
  const simUnitCost = simSelectedFlavor === 'Coco' ? 6.2 :
                      simSelectedFlavor === 'Maçã Verde' ? 7.5 :
                      simSelectedFlavor === 'Maracujá' ? 6.8 :
                      simSelectedFlavor === 'Morango' ? 6.5 : 5.9;

  // Custom unit cost based on Gasto interactive controls (65% base raw material, and utilities)
  const simCalculatedUnitCost = (simUnitCost * 0.65 * simRawMaterialCostFactor) + simBatchEnergyCost + simPackagingCostPerUnit;

  const simProjectedRevenue = simPrice * simVolume;
  const simProjectedCost = simCalculatedUnitCost * simVolume;
  const simContributionMargin = simProjectedRevenue - simProjectedCost;
  const simMarginPercent = simProjectedRevenue > 0 ? (simContributionMargin / simProjectedRevenue) * 100 : 0;
  const simAllocatedFixedCost = simSelectedFlavor === 'Coco' ? 22000 : 16000;
  const simUnitContribution = simPrice - simCalculatedUnitCost;
  const simBreakevenUnits = simUnitContribution > 0 ? Math.ceil(simAllocatedFixedCost / simUnitContribution) : 0;

  // Calculations for Production mode:
  const simProductionWasteVol = simProductionBatchQty * (simWasteRate / 100);
  const simTotalUnitsToFormulate = simProductionBatchQty + simProductionWasteVol;
  // Liters needed: ~0.35 L per unit formulation
  const simRequiredFormulationLiters = simTotalUnitsToFormulate * 0.35;
  // Estimated machine hours: batch size / (output speed * efficiency coefficient)
  const simMachineSpeed = 250; // default units per hour
  const simEstimatedCycleHours = simProductionBatchQty / (simMachineSpeed * (simCompressorEfficiency / 100));

  // Handler for adding dynamic manual transation to the ledger
  const handleCreateTx = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmt = parseFloat(amount) || 0;
    const newTx: Transaction = {
      id: `TX-${Math.floor(Math.random() * 9000) + 1000}`,
      description: desc,
      type,
      amount: parsedAmt,
      date: 'Hoje',
      category: type === 'income' ? 'Comercial' : 'Operação',
      dueDate: 'Imediato',
      status: 'PAGO'
    };
    addTransaction(newTx);
    setDesc('');
    setAmount('5000');
    setModalOpen(false);
    triggerToast(`Transação "${desc}" de R$ ${parsedAmt.toLocaleString('pt-BR')} adicionada com sucesso! Relatórios atualizados.`);
  };

  const contasReceber = transactions.filter(t => t.type === 'income');
  const contasPagar = transactions.filter(t => t.type === 'expense');

  // Toggle rows collapsing in monthly DRE
  const toggleGroup = (key: string) => {
    setExpandedGroups(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Helper row renderer for Monthly DRE table
  const renderDreRow = (
    label: string, 
    value: number, 
    hasPercentage: boolean = true, 
    level: 0 | 1 | 2 = 0, 
    isNegative: boolean = false,
    colorClass?: string
  ) => {
    const pctVal = v_receitaBruta > 0 ? (value / v_receitaBruta) * 100 : 0;
    const formattedSign = isNegative ? '(-)' : '';
    const formattedValue = `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    
    let paddingLeft = "pl-4";
    if (level === 1) paddingLeft = "pl-8 text-[#d0c5b2]/90 font-medium";
    if (level === 2) paddingLeft = "pl-12 text-[#d0c5b2]/75 italic";
    
    let textStyle = "text-xs";
    if (level === 0) textStyle = "text-xs font-bold text-[#e5e2e1]";
    
    let rowBg = "hover:bg-[#1a1c19]/35 border-b border-[#222222]/20 transition-colors";
    if (level === 0 && (label.startsWith('(=)') || label.startsWith('RECEITA OPERACIONAL BRUTA'))) {
      rowBg = "bg-[#1f1d1d]/40 border-b border-[#323232] font-semibold";
    }

    return (
      <tr className={`h-11 ${rowBg} font-mono`} key={label}>
        <td className={`${paddingLeft} ${textStyle} ${colorClass || ''}`}>
          {label}
        </td>
        <td className={`p-4 text-right ${textStyle} ${isNegative ? 'text-rose-400 font-medium' : colorClass || 'text-[#e5e2e1]'}`}>
          {formattedSign} {formattedValue}
        </td>
        <td className="p-4 text-right text-xs text-[#d0c5b2]/50 font-mono">
          {hasPercentage ? `${pctVal.toFixed(1)}%` : '-'}
        </td>
      </tr>
    );
  };

  // Helper row renderer for Annual DRE table
  const renderDreAnualRow = (
    label: string,
    v1: number,
    v2: number,
    v3: number,
    v4: number,
    isBold: boolean = false,
    colorClass?: string,
    isNegative: boolean = false
  ) => {
    const total = v1 + v2 + v3 + v4;
    const textStyle = isBold ? "font-bold text-[#e5e2e1]" : "text-[#d0c5b2]/75";
    const bgStyle = isBold ? "bg-[#1f1d1d]/30 border-b border-[#323232]" : "border-b border-[#222222]/20 hover:bg-[#1a1c19]/30";
    const sign = isNegative ? '(-)' : '';
    
    return (
      <tr className={`h-11 transition-all ${bgStyle} font-mono text-xs`} key={label}>
        <td className={`pl-4 font-sans text-left ${textStyle} ${colorClass || ''}`}>{label}</td>
        <td className={`p-3 text-right ${textStyle}`}>{sign} R$ {v1.toLocaleString('pt-BR')}</td>
        <td className={`p-3 text-right ${textStyle}`}>{sign} R$ {v2.toLocaleString('pt-BR')}</td>
        <td className={`p-3 text-right ${textStyle}`}>{sign} R$ {v3.toLocaleString('pt-BR')}</td>
        <td className={`p-3 text-right ${textStyle}`}>{sign} R$ {Math.round(v4).toLocaleString('pt-BR')}</td>
        <td className={`p-3 text-right font-bold ${colorClass || 'text-[#e6c364]'}`}>
          {sign} R$ {Math.round(total).toLocaleString('pt-BR')}
        </td>
      </tr>
    );
  };

  return (
    <div className="space-y-8 animate-fade-in text-[#e5e2e1]">
      
      {/* Dynamic Native Toast feedback */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-[#e6c364] text-black text-xs font-bold py-3.5 px-5 rounded-lg shadow-2xl border border-black/10 z-[9999] flex items-center gap-2.5 animate-bounce">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-black" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Financeiro Header section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#e5e2e1]">Fluxo de Caixa &amp; DRE</h2>
          <p className="text-sm text-[#d0c5b2]/75 mt-1">Análise financeira consolidada do mês atual</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button 
            type="button"
            onClick={() => triggerToast("Relatório de DRE exportado em formato PDF correspondente aos dados financeiros atuais.")}
            className="flex-1 sm:flex-none border border-[#c9a84c] text-[#e6c364] text-xs font-bold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-[#c9a84c]/10 cursor-pointer transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Exportar</span>
          </button>
          <button 
            onClick={() => setModalOpen(true)}
            className="flex-1 sm:flex-none bg-[#c9a84c] text-[#1a1c19] text-xs font-bold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-[#ffe08f] transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#1a1c19]" />
            <span>Nova Transação</span>
          </button>
        </div>
      </div>

      {/* Primary tab switcher aligning perfectly with the provided print */}
      <div className="flex flex-wrap gap-2 sm:gap-6 border-b border-[#222222]/20 pb-px">
        <button 
          onClick={() => { setSubTab('dre_mensal'); }}
          className={`pb-3 text-xs sm:text-sm font-semibold tracking-wider whitespace-nowrap transition-all border-b-2 cursor-pointer ${
            subTab === 'dre_mensal' 
              ? 'border-[#e6c364] text-[#e6c364]' 
              : 'border-transparent text-[#d0c5b2]/60 hover:text-[#e5e2e1]'
          }`}
        >
          DRE Mensal
        </button>
        <button 
          onClick={() => { setSubTab('dre_anual'); }}
          className={`pb-3 text-xs sm:text-sm font-semibold tracking-wider whitespace-nowrap transition-all border-b-2 cursor-pointer ${
            subTab === 'dre_anual' 
              ? 'border-[#e6c364] text-[#e6c364]' 
              : 'border-transparent text-[#d0c5b2]/60 hover:text-[#e5e2e1]'
          }`}
        >
          DRE Anual
        </button>
        <button 
          onClick={() => { setSubTab('gerencial'); }}
          className={`pb-3 text-xs sm:text-sm font-semibold tracking-wider whitespace-nowrap transition-all border-b-2 cursor-pointer ${
            subTab === 'gerencial' 
              ? 'border-[#e6c364] text-[#e6c364]' 
              : 'border-transparent text-[#d0c5b2]/60 hover:text-[#e5e2e1]'
          }`}
        >
          Gerencial
        </button>
        <button 
          onClick={() => { setSubTab('por_sabor'); }}
          className={`pb-3 text-xs sm:text-sm font-semibold tracking-wider whitespace-nowrap transition-all border-b-2 cursor-pointer ${
            subTab === 'por_sabor' 
              ? 'border-[#e6c364] text-[#e6c364]' 
              : 'border-transparent text-[#d0c5b2]/60 hover:text-[#e5e2e1]'
          }`}
        >
          Por Sabor
        </button>
        <button 
          onClick={() => { setSubTab('comissoes'); }}
          className={`pb-3 text-xs sm:text-sm font-semibold tracking-wider whitespace-nowrap transition-all border-b-2 cursor-pointer ${
            subTab === 'comissoes' 
              ? 'border-[#e6c364] text-[#e6c364]' 
              : 'border-transparent text-[#d0c5b2]/60 hover:text-[#e5e2e1]'
          }`}
        >
          Comissões Vendas
        </button>
      </div>

      {/* RENDER ACTIVE TABS */}

      {/* 1. DRE MENSAL TAB */}
      {subTab === 'dre_mensal' && (
        <div className="space-y-6 animate-fade-in">
          
          {/* Top DRE Performance Card KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="p-5 rounded-xl bg-[#141414] border border-[#222222]/60 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-[#d0c5b2]/50 uppercase tracking-widest font-semibold">LAJIDA (EBITDA) Previsto</p>
                <h4 className="text-2xl font-bold text-[#e6c364] mt-2 font-mono">
                  R$ {v_ebitda.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h4>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="text-[10px] text-cyan-400 bg-cyan-400/10 px-1.5 py-0.5 rounded font-bold">
                    {ebitdaMarginPercent.toFixed(1)}% de Margem
                  </span>
                </div>
              </div>
              <Calculator className="w-8 h-8 text-[#e6c364]/30" />
            </div>

            <div className="p-5 rounded-xl bg-[#141414] border border-[#222222]/60 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-[#d0c5b2]/50 uppercase tracking-widest font-semibold">Resultado Líquido (Lucro)</p>
                <h4 className="text-2xl font-bold text-emerald-400 mt-2 font-mono">
                  R$ {v_lucroLiquido.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h4>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="text-[10px] text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded font-bold">
                    {netMarginPercent.toFixed(1)}% Margem Líquida
                  </span>
                </div>
              </div>
              <TrendingUp className="w-8 h-8 text-emerald-400/30" />
            </div>

            <div className="p-5 rounded-xl bg-[#141414] border border-[#222222]/60">
              <p className="text-[10px] text-[#d0c5b2]/50 uppercase tracking-widest font-semibold">Regime Tributário Ativo</p>
              <h4 className="text-md font-bold text-[#e5e2e1] mt-2 flex items-center gap-2">
                <span>Lucro Presumido / Indústria</span>
              </h4>
              <p className="text-[10px] text-[#d0c5b2]/50 mt-1 uppercase font-mono">Impostos Deduzidos no faturamento</p>
            </div>

          </div>

          {/* Scenario simulator bar */}
          <div className="p-4 rounded-lg bg-[#1a1c19] border border-[#222222] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <span className="text-xs font-bold text-[#e6c364] uppercase block">Simulação de Cenários Financeiros</span>
              <span className="text-[11px] text-[#d0c5b2]/60">Altere o cenário para projetar receitas e custos operacionais variáveis baseados na produção</span>
            </div>
            
            <div className="flex bg-[#141414] p-1 rounded-lg border border-[#222222] self-stretch sm:self-auto">
              <button 
                onClick={() => { setScen('conservative'); triggerToast("Exibindo DRE com Cenário Conservador (-12% em faturamento e produção)"); }}
                className={`flex-1 sm:flex-none py-1.5 px-4 text-xs font-bold rounded-md transition-all cursor-pointer ${scen === 'conservative' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'text-[#d0c5b2]/60 hover:text-white'}`}
              >
                Conservador
              </button>
              <button 
                onClick={() => { setScen('real'); triggerToast("Exibindo DRE com Cenário Realizado - Faturamento Atualizado"); }}
                className={`flex-1 sm:flex-none py-1.5 px-4 text-xs font-bold rounded-md transition-all cursor-pointer ${scen === 'real' ? 'bg-[#c9a84c] text-black' : 'text-[#d0c5b2]/60 hover:text-white'}`}
              >
                Realizado
              </button>
              <button 
                onClick={() => { setScen('optimist'); triggerToast("Exibindo DRE com Cenário Otimista (+15% em faturamento comercial)"); }}
                className={`flex-1 sm:flex-none py-1.5 px-4 text-xs font-bold rounded-md transition-all cursor-pointer ${scen === 'optimist' ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/30' : 'text-[#d0c5b2]/60 hover:text-white'}`}
              >
                Otimista
              </button>
            </div>
          </div>

          {/* DRE Mensal Spreadsheet Card */}
          <div className="bg-[#141414] border border-[#222222] rounded-xl overflow-hidden shadow-xl">
            <div className="p-5 border-b border-[#222222] flex justify-between items-center bg-[#1c1b1b]">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#e6c364]">Demonstrativo do Resultado do Exercício (DRE)</h3>
                <p className="text-[10px] text-[#d0c5b2]/55 uppercase tracking-widest mt-1">Competência: Outubro / 2023 — Valores Integrados ao Controlo Patrimonial</p>
              </div>
              <button 
                onClick={() => triggerToast("DRE exportada com sucesso em formato planilha excel (.xlsx)")}
                className="py-1.5 px-3 bg-[#1c1b1b] border border-[#222222] hover:border-[#e6c364]/40 text-xs rounded text-[#d0c5b2] flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Planilha Excel</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#222222] bg-[#1a1c19]/50 text-[#d0c5b2]/70 uppercase text-[10px] tracking-wider h-10">
                    <th className="p-4 font-semibold w-1/2">Grupo / Código de Conta DRE</th>
                    <th className="p-4 text-right font-semibold">Valor Acumulado (R$)</th>
                    <th className="p-4 text-right font-semibold">% Receita Operacional Bruta</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#222222]/10 select-none">
                  
                  {/* RECEITA BRUTA HEADER */}
                  <tr className="bg-[#1c1b1b] border-b border-[#2a2a2a] group cursor-pointer" onClick={() => toggleGroup('receitas')}>
                    <td className="p-4 font-bold text-xs flex items-center gap-2">
                      {expandedGroups.receitas ? <ChevronUp className="w-4 h-4 text-[#e6c364]" /> : <ChevronDown className="w-4 h-4 text-[#e6c364]" />}
                      <span>1. RECEITA OPERACIONAL BRUTA</span>
                    </td>
                    <td className="p-4 text-right font-bold text-xs text-[#e5e2e1]">
                      R$ {v_receitaBruta.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="p-4 text-right text-xs text-[#d0c5b2]/50 font-mono">100.0%</td>
                  </tr>

                  {expandedGroups.receitas && (
                    <>
                      {renderDreRow('Venda de Gelo Sabor Coco 5kg', baseRevenueCoco * scenMultiplier, true, 1)}
                      {renderDreRow('Venda de Gelo Sabor Maçã Verde 5kg', baseRevenueMaca * scenMultiplier, true, 1)}
                      {renderDreRow('Venda de Gelo Tradicional e Outras Fontes', baseRevenueTradicional * scenMultiplier, true, 1)}
                    </>
                  )}

                  {/* DEDUCOES */}
                  <tr className="bg-[#1c1b1b] border-b border-[#2a2a2a]/40 group cursor-pointer" onClick={() => toggleGroup('deducoes')}>
                    <td className="p-4 font-bold text-xs flex items-center gap-2">
                      {expandedGroups.deducoes ? <ChevronUp className="w-4 h-4 text-rose-400" /> : <ChevronDown className="w-4 h-4 text-rose-400" />}
                      <span>2. (-) DEDUÇÕES DA RECEITA BRUTA</span>
                    </td>
                    <td className="p-4 text-right font-bold text-xs text-rose-400">
                      (-) R$ {v_totalDeducoes.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="p-4 text-right text-xs text-[#d0c5b2]/50 font-mono">{(v_totalDeducoes / v_receitaBruta * 100).toFixed(1)}%</td>
                  </tr>

                  {expandedGroups.deducoes && (
                    <>
                      {renderDreRow('(-) ICMS s/ Vendas de Gelo (7.0%)', v_icms, true, 1, true)}
                      {renderDreRow('(-) PIS/COFINS sob faturamento (3.65%)', v_pisCofins, true, 1, true)}
                      {renderDreRow('(-) Devoluções de Lote & Abates (1.0%)', v_devolucoes, true, 1, true)}
                    </>
                  )}

                  {/* RECEITA LIQUIDA */}
                  {renderDreRow('3. (=) RECEITA OPERACIONAL LÍQUIDA', v_receitaLiquida, true, 0, false, 'text-[#e6c364]')}

                  {/* CPV */}
                  <tr className="bg-[#1c1b1b] border-b border-[#2a2a2a]/40 group cursor-pointer" onClick={() => toggleGroup('cpv')}>
                    <td className="p-4 font-bold text-xs flex items-center gap-2">
                      {expandedGroups.cpv ? <ChevronUp className="w-4 h-4 text-rose-400" /> : <ChevronDown className="w-4 h-4 text-rose-400" />}
                      <span>4. (-) CUSTO DOS PRODUTOS VENDIDOS (CPV)</span>
                    </td>
                    <td className="p-4 text-right font-bold text-xs text-rose-400">
                      (-) R$ {v_totalCpv.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="p-4 text-right text-xs text-[#d0c5b2]/50 font-mono">{(v_totalCpv / v_receitaBruta * 100).toFixed(1)}%</td>
                  </tr>

                  {expandedGroups.cpv && (
                    <>
                      {renderDreRow('(-) Essências e Concentrados Fornecedores', v_concentrado, true, 1, true)}
                      {renderDreRow('(-) Bobinas e Sacos Polietileno Ensaque', v_embalagem, true, 1, true)}
                      {renderDreRow('(-) Energia Elétrica (Câmaras, Compressores)', v_energia, true, 1, true)}
                      {renderDreRow('(-) Tratamento de Água e Filtração Ativa', v_agua, true, 1, true)}
                    </>
                  )}

                  {/* LUCRO BRUTO */}
                  {renderDreRow('5. (=) LUCRO OPERACIONAL BRUTO', v_lucroBruto, true, 0, false, 'text-[#e6c364]')}

                  {/* SG&A DESPESAS */}
                  <tr className="bg-[#1c1b1b] border-b border-[#2a2a2a]/40 group cursor-pointer" onClick={() => toggleGroup('despesas')}>
                    <td className="p-4 font-bold text-xs flex items-center gap-2">
                      {expandedGroups.despesas ? <ChevronUp className="w-4 h-4 text-rose-400" /> : <ChevronDown className="w-4 h-4 text-rose-400" />}
                      <span>6. (-) DESPESAS OPERACIONAIS (SG&A)</span>
                    </td>
                    <td className="p-4 text-right font-bold text-xs text-rose-400">
                      (-) R$ {v_totalSga.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="p-4 text-right text-xs text-[#d0c5b2]/50 font-mono">{(v_totalSga / v_receitaBruta * 100).toFixed(1)}%</td>
                  </tr>

                  {expandedGroups.despesas && (
                    <>
                      {renderDreRow('(-) Comissões Vendedores Externos (8%)', v_comissoes, true, 1, true)}
                      {renderDreRow('(-) Propagandas, Rótulos e Marketing', v_mkt, true, 1, true)}
                      {renderDreRow('(-) Despesas Administrativas e Aluguel', v_admin, true, 1, true)}
                      {renderDreRow('(-) Logística Integrada e Abastecimento', v_logistica, true, 1, true)}
                    </>
                  )}

                  {/* EBITDA */}
                  {renderDreRow('7. (=) LAJIDA (EBITDA)', v_ebitda, true, 0, false, 'text-cyan-400 font-bold bg-cyan-950/20 border-y border-cyan-500/15')}

                  {/* FINANCEIRO */}
                  <tr className="bg-[#1c1b1b] border-b border-[#2a2a2a]/40 group cursor-pointer" onClick={() => toggleGroup('financeiro')}>
                    <td className="p-4 font-bold text-xs flex items-center gap-2">
                      {expandedGroups.financeiro ? <ChevronUp className="w-4 h-4 text-rose-400" /> : <ChevronDown className="w-4 h-4 text-rose-400" />}
                      <span>8. (-) RESULTADO FINANCEIRO LÍQUIDO</span>
                    </td>
                    <td className="p-4 text-right font-bold text-xs text-rose-400">
                      (-) R$ {v_totalFinanceiro.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="p-4 text-right text-xs text-[#d0c5b2]/50 font-mono">{(v_totalFinanceiro / v_receitaBruta * 100).toFixed(1)}%</td>
                  </tr>

                  {expandedGroups.financeiro && (
                    <>
                      {renderDreRow('(-) Tarifas de Gateway e Adquirência', v_tarifas, true, 1, true)}
                      {renderDreRow('(-) Juros de Financiamento de Ativos', v_juros, true, 1, true)}
                    </>
                  )}

                  {/* LAIR */}
                  {renderDreRow('9. (=) RESULTADO ANTES DOS IMPOSTOS (LAIR)', v_lair, true, 0, false, 'text-[#e5e2e1]')}

                  {/* TAX PROVISION */}
                  {renderDreRow('10. (-) Provisão para IRPJ e CSLL (15.0%)', v_provisaoImpostos, true, 1, true)}

                  {/* NET INCOME */}
                  {renderDreRow('11. (=) RESULTADO LÍQUIDO DO EXERCÍCIO', v_lucroLiquido, true, 0, false, 'text-emerald-400 font-bold bg-emerald-500/5 border-t border-emerald-500/20')}

                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. DRE ANUAL TAB */}
      {subTab === 'dre_anual' && (
        <div className="space-y-6 animate-fade-in">
          
          <div className="p-5 rounded-xl bg-[#141414] border border-[#222222]/50">
            <h4 className="font-bold text-sm uppercase text-[#e6c364]">Comparativo Histórico Trimestral e Anual</h4>
            <p className="text-xs text-[#d0c5b2]/60 mt-1">Visão holística acumulada do faturamento corrente em 2023</p>
          </div>

          <div className="bg-[#141414] border border-[#222222] rounded-xl overflow-hidden shadow-xl">
            <div className="p-5 border-b border-[#222222] bg-[#1c1b1b] flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-[#e6c364]">Planilha de Projeção Anual de Exercício</span>
              <span className="text-[10px] text-emerald-400 font-mono font-bold bg-emerald-500/10 px-2.5 py-1 rounded">2023 Consolidado</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#222222] bg-[#1a1c19]/50 text-[#d0c5b2]/70 uppercase text-[10px] tracking-wider h-10">
                    <th className="p-4 font-semibold">Conta Patrimonial</th>
                    <th className="p-3 text-right font-semibold">T1 (Realizado)</th>
                    <th className="p-3 text-right font-semibold">T2 (Realizado)</th>
                    <th className="p-3 text-right font-semibold">T3 (Realizado)</th>
                    <th className="p-3 text-right font-semibold">T4 (Projetado)</th>
                    <th className="p-3 text-right font-semibold text-[#e6c364]">Total Anual</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#222222]/10 select-none">
                  
                  {renderDreAnualRow('RECEITA OPERACIONAL BRUTA', 740000, 780000, 890000, v_receitaBruta * 3, true)},
                  {renderDreAnualRow('(-) Deduções de Faturamento', 88800, 93600, 106800, v_totalDeducoes * 3, false, 'text-rose-400', true)},
                  {renderDreAnualRow('(=) RECEITA OPERACIONAL LÍQUIDA', 651200, 686400, 783200, v_receitaLiquida * 3, true, 'text-[#e6c364]')},
                  {renderDreAnualRow('(-) Custos Industriais (CPV)', 260480, 274560, 313280, v_totalCpv * 3, false, 'text-rose-400', true)},
                  {renderDreAnualRow('(=) LUCRO OPERACIONAL BRUTO', 390720, 411840, 469920, v_lucroBruto * 3, true)},
                  {renderDreAnualRow('(-) Despesas Comerciais e Logisticas', 123000, 128500, 142000, v_totalSga * 3, false, 'text-rose-400', true)},
                  {renderDreAnualRow('(=) LAJIDA (EBITDA)', 267720, 283340, 327920, v_ebitda * 3, true, 'text-cyan-400 bg-cyan-950/10')},
                  {renderDreAnualRow('(-) Resultado Financeiro', 15600, 16200, 18900, v_totalFinanceiro * 3, false, 'text-rose-400', true)},
                  {renderDreAnualRow('(=) RESULTADO ANTES DO IR (LAIR)', 252120, 267120, 309020, v_lair * 3, true)},
                  {renderDreAnualRow('(-) Imposto de Renda Provisão', 37818, 40068, 46353, v_provisaoImpostos * 3, false, 'text-rose-400', true)},
                  {renderDreAnualRow('(=) RESULTADO FINANCEIRO LÍQUIDO', 214302, 227052, 262667, v_lucroLiquido * 3, true, 'text-emerald-400 font-bold bg-emerald-500/5')}

                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 3. GERENCIAL (FLUXO DE CAIXA) TAB */}
      {subTab === 'gerencial' && (
        <div className="space-y-8 animate-fade-in">
          
          {/* Dual Metrics (Saldo Atual, Previsão) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-[#141414] border border-[#222222]/60 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-[#d0c5b2]/60 uppercase tracking-widest font-semibold">Saldo Disponível em Caixa</p>
                <h4 className="text-2xl md:text-3xl font-bold text-[#e6c364] mt-2 font-mono">
                  R$ {saldoFinanceiro.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </h4>
              </div>
              <span className="text-xs text-[#e6c364] bg-[#c9a84c]/10 border border-[#c9a84c]/20 py-1 px-3 rounded-full font-semibold">
                Íntegro
              </span>
            </div>

            <div className="p-6 rounded-xl bg-[#141414] border border-[#222222]/60">
              <p className="text-[10px] text-[#d0c5b2]/60 uppercase tracking-widest font-semibold">Previsão de Receita Mensal</p>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-2xl md:text-3xl font-bold text-[#e5e2e1] font-mono">
                  R$ {v_receitaBruta.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}
                </span>
                <span className="text-cyan-400 text-xs font-semibold">+12% vs. anterior</span>
              </div>
            </div>
          </div>

          {/* Cash Flow Forecast Graph styled beautifully matching user print */}
          <div className="p-6 rounded-xl bg-[#141414] border border-[#222222]/60 soft-shadow">
            <div className="flex justify-between items-center mb-1">
              <h4 className="font-bold text-sm text-[#e5e2e1] uppercase tracking-wider">Previsão de Fluxo de Caixa</h4>
              <span className="text-[10px] bg-[#222]/50 text-[#d0c5b2] px-2 py-0.5 rounded font-mono">Próximos 30 dias</span>
            </div>
            <p className="text-[10px] text-[#d0c5b2]/50 uppercase tracking-wider mb-6">Proporção estimada entre contas e saldo integrado de shift</p>

            <div className="h-44 w-full relative flex items-end justify-between px-2 gap-2 mt-4">
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-5">
                <div className="border-b border-[#e5e2e1] w-full"></div>
                <div className="border-b border-[#e5e2e1] w-full"></div>
                <div className="border-b border-[#e5e2e1] w-full"></div>
              </div>

              {/* Simulated visual column bars */}
              <div className="w-full flex justify-between items-end h-full z-10 pb-6">
                <div className="w-[8%] bg-emerald-500/30 rounded h-[35%] relative group">
                  <span className="text-[10px] text-[#d0c5b2]/50 absolute -bottom-6 left-1/2 -translate-x-1/2 font-mono whitespace-nowrap">01/10</span>
                </div>
                <div className="w-[8%] bg-[#c9a84c]/50 rounded h-[65%] relative">
                  <span className="text-[10px] text-[#d0c5b2]/50 absolute -bottom-6 left-1/2 -translate-x-1/2 font-mono whitespace-nowrap">05/10</span>
                </div>
                <div className="w-[8%] bg-rose-500/20 rounded h-[15%] relative">
                  <span className="text-[10px] text-[#d0c5b2]/50 absolute -bottom-6 left-1/2 -translate-x-1/2 font-mono whitespace-nowrap">10/10</span>
                </div>
                <div className="w-[8%] bg-[#c9a84c]/65 rounded h-[85%] relative">
                  <span className="text-[10px] text-[#d0c5b2]/50 absolute -bottom-6 left-1/2 -translate-x-1/2 font-mono whitespace-nowrap">15/10</span>
                </div>
                <div className="w-[8%] bg-rose-500/20 rounded h-[40%] relative">
                  <span className="text-[10px] text-[#d0c5b2]/50 absolute -bottom-6 left-1/2 -translate-x-1/2 font-mono whitespace-nowrap">20/10</span>
                </div>
                <div className="w-[8%] bg-[#c9a84c] rounded h-[95%] relative progress-bar-glow">
                  <span className="text-[10px] text-[#e6c364] font-bold absolute -bottom-6 left-1/2 -translate-x-1/2 font-mono whitespace-nowrap">30/10</span>
                </div>
              </div>

              {/* Dotted Trend Line */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
                <path 
                  d="M 10 120 Q 150 90 280 40 T 400 10" 
                  fill="none" 
                  stroke="#c9a84c" 
                  strokeDasharray="4 4" 
                  strokeWidth="2" 
                />
              </svg>
            </div>

            <div className="flex justify-center gap-6 mt-6 pt-4 border-t border-[#222222]/10 text-[10px] uppercase font-semibold text-[#d0c5b2]/60 tracking-wider">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#c9a84c]"></span> Entradas Previstas</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500/50"></span> Saídas Previstas</span>
              <span className="flex items-center gap-1.5"><span className="w-4 h-[2px] border-t border-dashed border-[#e6c364]"></span> Saldo Acumulado</span>
            </div>
          </div>

          {/* Flavor Margins Bento list */}
          <div className="p-6 bg-[#141414] border border-[#222222] rounded-xl">
            <div className="flex justify-between items-center mb-6 pb-2 border-b border-[#222]/30">
              <h3 className="font-bold text-sm text-[#e5e2e1] uppercase tracking-wider">Rentabilidade por Sabor</h3>
              <span className="text-[10px] text-[#d0c5b2]/50 uppercase tracking-widest font-mono">Ordenado por Margem</span>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              {profitability.map((f, i) => (
                <div key={i} className="p-4 bg-[#1c1b1b] border border-[#222222]/70 rounded-lg hover:border-[#e6c364]/30 transition-all text-xs flex flex-col justify-between">
                  <p className="font-bold text-[#e6c364]">{f.flavor}</p>
                  <div className="space-y-1 mt-3 text-[11px]">
                    <div className="flex justify-between text-[#d0c5b2]/60"><span>Rec</span><span>{f.revenue}</span></div>
                    <div className="flex justify-between text-[#d0c5b2]/60"><span>Cus</span><span>{f.cost}</span></div>
                    <div className="flex justify-between pt-1 border-t border-[#222]/10 mt-1 font-bold text-[#e5e2e1]">
                      <span>Margem</span>
                      <span className="text-[#e2c375]">{f.margin} margem</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Split Contas Receivable & Payable lists matching screenshot structure */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Accounts Receivable */}
            <div className="p-5 bg-[#141414] rounded-xl border border-[#222222] flex flex-col justify-between h-[360px]">
              <div className="flex justify-between items-center pb-3 border-b border-[#222]/30 mb-2">
                <h4 className="font-bold text-xs text-[#e5e2e1] uppercase tracking-wider flex items-center gap-2">
                  📈 Contas a Receber
                </h4>
                <span className="bg-[#e6c364]/10 text-[#e6c364] px-2.5 py-1 rounded text-xs font-mono font-bold">R$ 184.500</span>
              </div>
              <div className="flex-1 overflow-y-auto pr-1 text-xs divide-y divide-[#222222]/30 font-mono">
                {contasReceber.length === 0 ? (
                  <p className="p-8 text-center text-[#d0c5b2]/50">Nenhuma entrada faturada pendente de recebimento.</p>
                ) : (
                  contasReceber.map((tx) => (
                    <div key={tx.id} className="py-3 flex justify-between items-center hover:bg-[#201f1f]/30 px-2 rounded transition-colors group">
                      <div>
                        <p className="text-xs text-[#e5e2e1] font-semibold">{tx.description}</p>
                        <p className="text-[10px] text-[#d0c5b2]/55 mt-0.5">{tx.date} — {tx.status}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-[#e6c364] font-bold">
                          R$ {tx.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </span>
                        <button 
                          onClick={() => { deleteTransaction(tx.id); triggerToast("Transação faturada excluída."); }}
                          className="text-xs text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity ml-3 hover:underline cursor-pointer"
                        >
                          Excluir
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Accounts Payable */}
            <div className="p-5 bg-[#141414] rounded-xl border border-[#222222] flex flex-col justify-between h-[360px]">
              <div className="flex justify-between items-center pb-3 border-b border-[#222]/30 mb-2">
                <h4 className="font-bold text-xs text-[#e5e2e1] uppercase tracking-wider flex items-center gap-2">
                  📉 Contas a Pagar
                </h4>
                <span className="bg-rose-500/10 text-rose-400 px-2.5 py-1 rounded text-xs font-mono font-bold">R$ 92.300</span>
              </div>
              <div className="flex-1 overflow-y-auto pr-1 text-xs divide-y divide-[#222222]/30 font-mono">
                {contasPagar.length === 0 ? (
                  <p className="p-8 text-center text-[#d0c5b2]/50">Nenhuma despesa pendente de pagamento.</p>
                ) : (
                  contasPagar.map((tx) => (
                    <div key={tx.id} className="py-3 flex justify-between items-center hover:bg-[#201f1f]/30 px-2 rounded transition-colors group font-mono">
                      <div>
                        <p className="text-xs text-[#e5e2e1] font-semibold">{tx.description}</p>
                        <p className="text-[10px] text-[#d0c5b2]/55 mt-0.5">{tx.date} — {tx.status}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-rose-400 font-bold">
                          R$ {tx.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </span>
                        <button 
                          onClick={() => { deleteTransaction(tx.id); triggerToast("Fatura do lote de fornecedor excluída."); }}
                          className="text-xs text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity ml-3 hover:underline cursor-pointer"
                        >
                          Excluir
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 4. POR SABOR INTERACTIVE SIMULATOR */}
      {subTab === 'por_sabor' && (
        <div className="space-y-6 animate-fade-in text-xs sm:text-sm">
          
          <div className="p-5 rounded-xl bg-[#141414] border border-[#222222]/50">
            <h4 className="font-bold text-[#e6c364] uppercase text-sm">Simulador de Custos, Produção e Margens por Sabor</h4>
            <p className="text-xs text-[#d0c5b2]/60 mt-1">
              Escolha entre as opções para refinar ou simular as metas de <strong>Vendas</strong>, especificações de <strong>Produção</strong> ou detalhamento de <strong>Gasto/Custos</strong> directos de fabrico.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Controles de Simulação */}
            <div className="lg:col-span-5 p-6 bg-[#141414] border border-[#222222] rounded-xl space-y-6">
              
              <div>
                <label className="text-xs font-bold text-[#d0c5b2]/70 uppercase tracking-wider block mb-2">Selecione o Sabor de Gelo</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {['Coco', 'Maçã Verde', 'Maracujá', 'Morango', 'Melancia'].map(fl => (
                    <button
                      key={fl}
                      type="button"
                      onClick={() => setSimSelectedFlavor(fl)}
                      className={`py-2 px-3 text-xs font-bold rounded-lg border text-center transition-all cursor-pointer ${
                        simSelectedFlavor === fl 
                          ? 'bg-[#c9a84c]/20 text-[#e6c364] border-[#c9a84c]' 
                          : 'bg-[#1c1b1b] text-[#d0c5b2]/60 border-[#222] hover:text-[#e5e2e1]'
                      }`}
                    >
                      Gelo {fl} 5kg
                    </button>
                  ))}
                </div>
              </div>

              {/* OPCÃO SELECTOR: Vendas, Produção e Gasto */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#d0c5b2]/75 uppercase tracking-wider block">Dimensão de Simulação</span>
                <div className="grid grid-cols-3 gap-1 bg-[#1a1919] p-1 rounded-lg border border-[#252525]">
                  {(['vendas', 'producao', 'gasto'] as const).map(mode => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => { setSimMode(mode); triggerToast(`Exibindo parâmetros e controles de ${mode.toUpperCase()}`); }}
                      className={`py-2 text-[10px] font-bold rounded-md uppercase tracking-wider transition-all cursor-pointer text-center ${
                        simMode === mode 
                          ? 'bg-[#c9a84c] text-black shadow-md' 
                          : 'text-[#d0c5b2]/60 hover:text-white hover:bg-[#201f20]'
                      }`}
                    >
                      {mode === 'vendas' ? 'Vendas 📈' : mode === 'producao' ? 'Produção 🏭' : 'Gasto 💸'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#222222]/40 pt-4">
                {/* 1. OPÇÃO VENDAS CONTROLS */}
                {simMode === 'vendas' && (
                  <div className="space-y-5 animate-fade-in">
                    <div className="bg-[#c9a84c]/5 p-3 rounded-lg border border-[#c9a84c]/20 mb-3 text-[11px] text-[#e6c364]">
                      Ajuste preços comerciais, comissão logística e metas de consumo bruto de venda.
                    </div>

                    {/* Preço de Venda */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-[#d0c5b2]/80 uppercase">Preço de Venda Praticado</span>
                        <span className="font-bold text-[#e6c364] text-sm py-0.5 px-2 bg-[#c9a84c]/10 rounded font-mono">
                          R$ {simPrice.toFixed(2)} / un
                        </span>
                      </div>
                      <input 
                        type="range"
                        min="10"
                        max="38"
                        step="0.5"
                        value={simPrice}
                        onChange={(e) => setSimPrice(parseFloat(e.target.value))}
                        className="w-full accent-[#e6c364] bg-[#222] h-2 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-[#d0c5b2]/40 font-mono">
                        <span>Mín: R$ 10.00</span>
                        <span>Máx: R$ 38.00</span>
                      </div>
                    </div>

                    {/* Demanda de Volume Mensal */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-[#d0c5b2]/80 uppercase">Demanda de Volume Mensal</span>
                        <span className="font-bold text-[#e6c364] text-sm py-0.5 px-2 bg-[#c9a84c]/10 rounded font-mono">
                          {simVolume.toLocaleString('pt-BR')} un
                        </span>
                      </div>
                      <input 
                        type="range"
                        min="500"
                        max="12000"
                        step="250"
                        value={simVolume}
                        onChange={(e) => setSimVolume(parseInt(e.target.value))}
                        className="w-full accent-[#e6c364] bg-[#222] h-2 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-[#d0c5b2]/40 font-mono">
                        <span>Mín: 500 un</span>
                        <span>Máx: 12.000 un</span>
                      </div>
                    </div>

                    {/* Comissão Comercial */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-[#d0c5b2]/80 uppercase">Comissão dos Distribuidores</span>
                        <span className="font-bold text-[#e6c364] text-xs py-0.5 px-2 bg-[#c9a84c]/10 rounded font-mono">
                          {simCommissionPercent}%
                        </span>
                      </div>
                      <input 
                        type="range"
                        min="0"
                        max="20"
                        step="1"
                        value={simCommissionPercent}
                        onChange={(e) => setSimCommissionPercent(parseInt(e.target.value))}
                        className="w-full accent-[#e6c364] bg-[#222] h-2 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-[#d0c5b2]/40 font-mono">
                        <span>Sem comissão</span>
                        <span>Máx: 20%</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. OPÇÃO PRODUÇÃO CONTROLS */}
                {simMode === 'producao' && (
                  <div className="space-y-5 animate-fade-in">
                    <div className="bg-cyan-500/5 p-3 rounded-lg border border-cyan-500/20 mb-3 text-[11px] text-cyan-400">
                      Simule o tamanho do lote físico, coeficiente de freezer e taxa de desperdício industrial.
                    </div>

                    {/* Lote de Produção Planejado */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-[#d0c5b2]/80 uppercase">Lote de Produção Planejado</span>
                        <span className="font-bold text-cyan-400 text-sm py-0.5 px-2 bg-cyan-500/10 rounded font-mono">
                          {simProductionBatchQty.toLocaleString('pt-BR')} un
                        </span>
                      </div>
                      <input 
                        type="range"
                        min="500"
                        max="15000"
                        step="500"
                        value={simProductionBatchQty}
                        onChange={(e) => setSimProductionBatchQty(parseInt(e.target.value))}
                        className="w-full accent-cyan-400 bg-[#222] h-2 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-[#d0c5b2]/40 font-mono">
                        <span>Mín: 500 un</span>
                        <span>Máx: 15.000 un</span>
                      </div>
                    </div>

                    {/* Eficiência do Compressor */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-[#d0c5b2]/80 uppercase">Eficiência Ativa do Compressor</span>
                        <span className="font-bold text-cyan-400 text-sm py-0.5 px-2 bg-cyan-500/10 rounded font-mono">
                          {simCompressorEfficiency}%
                        </span>
                      </div>
                      <input 
                        type="range"
                        min="40"
                        max="100"
                        step="2"
                        value={simCompressorEfficiency}
                        onChange={(e) => setSimCompressorEfficiency(parseInt(e.target.value))}
                        className="w-full accent-cyan-400 bg-[#222] h-2 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-[#d0c5b2]/40 font-mono">
                        <span>Mín: 40% (Degradação)</span>
                        <span>Máx: 100% (Ótimo)</span>
                      </div>
                    </div>

                    {/* Taxa de Desperdício */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-[#d0c5b2]/80 uppercase">Taxa de Perda / Desperdício</span>
                        <span className="font-bold text-rose-400 text-xs py-0.5 px-2 bg-rose-500/10 rounded font-mono">
                          {simWasteRate}%
                        </span>
                      </div>
                      <input 
                        type="range"
                        min="0"
                        max="15"
                        step="0.5"
                        value={simWasteRate}
                        onChange={(e) => setSimWasteRate(parseFloat(e.target.value))}
                        className="w-full accent-rose-400 bg-[#222] h-2 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-[#d0c5b2]/40 font-mono">
                        <span>Sem perdas (0%)</span>
                        <span>Alta perda: 15%</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. OPÇÃO GASTO CONTROLS */}
                {simMode === 'gasto' && (
                  <div className="space-y-5 animate-fade-in">
                    <div className="bg-amber-500/5 p-3 rounded-lg border border-amber-500/20 mb-3 text-[11px] text-amber-500">
                      Ajuste o fator de gasto de polpa e despesas com energia ou embalagens por lote faturado.
                    </div>

                    {/* Fator de Matéria-Prima */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-[#d0c5b2]/80 uppercase">Custo Polpas / Essências</span>
                        <span className="font-bold text-amber-400 text-sm py-0.5 px-2 bg-amber-500/10 rounded font-mono">
                          {simRawMaterialCostFactor.toFixed(2)}x
                        </span>
                      </div>
                      <input 
                        type="range"
                        min="0.5"
                        max="2.0"
                        step="0.05"
                        value={simRawMaterialCostFactor}
                        onChange={(e) => setSimRawMaterialCostFactor(parseFloat(e.target.value))}
                        className="w-full accent-amber-500 bg-[#222] h-2 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-[#d0c5b2]/40 font-mono">
                        <span>Desconto (0.5x)</span>
                        <span>Alta inflação (2.0x)</span>
                      </div>
                    </div>

                    {/* Gasto de utilitários */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-[#d0c5b2]/80 uppercase">Energia &amp; Água / unidade</span>
                        <span className="font-bold text-amber-400 text-sm py-0.5 px-2 bg-amber-500/10 rounded font-mono">
                          R$ {simBatchEnergyCost.toFixed(2)}
                        </span>
                      </div>
                      <input 
                        type="range"
                        min="0.10"
                        max="2.50"
                        step="0.05"
                        value={simBatchEnergyCost}
                        onChange={(e) => setSimBatchEnergyCost(parseFloat(e.target.value))}
                        className="w-full accent-amber-500 bg-[#222] h-2 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-[#d0c5b2]/40 font-mono">
                        <span>Min: R$ 0.10</span>
                        <span>Max: R$ 2.50</span>
                      </div>
                    </div>

                    {/* Cost of packaging */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-[#d0c5b2]/80 uppercase">Custo Unitário da Embalagem</span>
                        <span className="font-bold text-amber-400 text-sm py-0.5 px-2 bg-amber-500/10 rounded font-mono">
                          R$ {simPackagingCostPerUnit.toFixed(2)}
                        </span>
                      </div>
                      <input 
                        type="range"
                        min="0.20"
                        max="2.50"
                        step="0.05"
                        value={simPackagingCostPerUnit}
                        onChange={(e) => setSimPackagingCostPerUnit(parseFloat(e.target.value))}
                        className="w-full accent-amber-500 bg-[#222] h-2 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-[#d0c5b2]/40 font-mono">
                        <span>Min: R$ 0.20</span>
                        <span>Max: R$ 2.50</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Dynamic Info on raw materials costs (reactive bottom structural overview) */}
              <div className="p-4 bg-[#1c1b1b] border border-[#222] rounded-lg space-y-2">
                <span className="text-[10px] font-bold text-[#d0c5b2]/40 uppercase tracking-widest block">Estrutura de Custos de Fabrico</span>
                <div className="flex justify-between text-xs">
                  <span className="text-[#d0c5b2]/70">Matéria-Prima (Syrups customizados):</span>
                  <span className="text-white font-mono">R$ {(simUnitCost * 0.65 * simRawMaterialCostFactor).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#d0c5b2]/70">Embalagens &amp; Bobinas:</span>
                  <span className="text-white font-mono">R$ {simPackagingCostPerUnit.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#d0c5b2]/70">Tratamento de Água &amp; Energia:</span>
                  <span className="text-white font-mono">R$ {simBatchEnergyCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#222]/40 text-xs font-bold">
                  <span className="text-[#e6c364]">Custo Variável Unitário Total:</span>
                  <span className="text-[#e6c364] font-mono">R$ {simCalculatedUnitCost.toFixed(2)}</span>
                </div>
              </div>

            </div>

            {/* Projeções de Lucro por Sabor (All Three Dimensions side-by-side / Bento layout) */}
            <div className="lg:col-span-7 bg-[#141414] border border-[#222222] rounded-xl p-6 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <div>
                    <h3 className="font-bold text-xs uppercase tracking-wider text-[#e6c364]">Projeções Físicas e Comerciais Unificadas</h3>
                    <p className="text-[10px] text-[#d0c5b2]/50 uppercase tracking-wide">
                      Resultados operacionais simulados para Gelo {simSelectedFlavor} 5kg
                    </p>
                  </div>
                  <span className="text-[10px] text-cyan-400 border border-cyan-400/20 bg-cyan-400/5 font-mono px-2 py-0.5 rounded font-bold">
                    {simMode.toUpperCase()} VIEW ATIVO
                  </span>
                </div>

                {/* Grid layout displaying all three request criteria in detail */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  
                  {/* DIMENSÃO 1: VENDAS */}
                  <div className={`p-4 rounded-lg bg-[#1c1b1b] border transition-all ${simMode === 'vendas' ? 'border-[#e6c364] bg-[#22201c]/30 shadow-md' : 'border-[#222] opacity-85'}`}>
                    <div className="flex justify-between items-center pb-2 border-b border-[#2d2d2c] mb-2.5">
                      <span className="text-[10px] text-[#e6c364] uppercase tracking-wider font-bold">1. Opção Vendas</span>
                      <span className="text-[10px] text-[#d0c5b2]/50">📈</span>
                    </div>
                    <div className="space-y-1.5 text-xs text-[#d0c5b2]/70 font-mono">
                      <div className="flex justify-between"><span>Preço Unit:</span><span className="font-bold text-white">R$ {simPrice.toFixed(2)}</span></div>
                      <div className="flex justify-between"><span>Demanda:</span><span className="font-bold text-white">{simVolume.toLocaleString('pt-BR')} un</span></div>
                      <div className="flex justify-between pt-1 border-t border-[#222]/40">
                        <span>Fat. Bruto:</span>
                        <span className="font-bold text-[#e6c364]">R$ {simProjectedRevenue.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Comissão ({simCommissionPercent}%):</span>
                        <span className="text-rose-400 font-bold">R$ {(simProjectedRevenue * (simCommissionPercent/100)).toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
                      </div>
                    </div>
                  </div>

                  {/* DIMENSÃO 2: PRODUÇÃO */}
                  <div className={`p-4 rounded-lg bg-[#1c1b1b] border transition-all ${simMode === 'producao' ? 'border-cyan-400 bg-[#1a2327]/30 shadow-md' : 'border-[#222] opacity-85'}`}>
                    <div className="flex justify-between items-center pb-2 border-b border-[#2d2d2c] mb-2.5">
                      <span className="text-[10px] text-cyan-400 uppercase tracking-wider font-bold">2. Opção Produção</span>
                      <span className="text-[10px] text-[#d0c5b2]/50">🏭</span>
                    </div>
                    <div className="space-y-1.5 text-xs text-[#d0c5b2]/70 font-mono">
                      <div className="flex justify-between"><span>Lote Planejado:</span><span className="font-bold text-white">{simProductionBatchQty.toLocaleString('pt-BR')} un</span></div>
                      <div className="flex justify-between"><span>Desp. (Perda):</span><span className="font-bold text-rose-400">+{simWasteRate}%</span></div>
                      <div className="flex justify-between pt-1 border-t border-[#222]/40">
                        <span>Calda de Gelo:</span>
                        <span className="font-bold text-cyan-400">{Math.round(simRequiredFormulationLiters).toLocaleString('pt-BR')} L</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tempo Máquina:</span>
                        <span className="font-bold text-cyan-400">{simEstimatedCycleHours.toFixed(1)}h</span>
                      </div>
                    </div>
                  </div>

                  {/* DIMENSÃO 3: GASTO/CUSTOS */}
                  <div className={`p-4 rounded-lg bg-[#1c1b1b] border transition-all ${simMode === 'gasto' ? 'border-amber-400 bg-[#24211b]/30 shadow-md' : 'border-[#222] opacity-85'}`}>
                    <div className="flex justify-between items-center pb-2 border-b border-[#2d2d2c] mb-2.5">
                      <span className="text-[10px] text-amber-400 uppercase tracking-wider font-bold">3. Opção Gasto</span>
                      <span className="text-[10px] text-[#d0c5b2]/50">💸</span>
                    </div>
                    <div className="space-y-1.5 text-xs text-[#d0c5b2]/70 font-mono">
                      <div className="flex justify-between"><span>Custo Unitário:</span><span className="font-bold text-white">R$ {simCalculatedUnitCost.toFixed(2)}</span></div>
                      <div className="flex justify-between"><span>Variáveis un:</span><span className="font-bold text-white">R$ {(simBatchEnergyCost + simPackagingCostPerUnit).toFixed(2)}</span></div>
                      <div className="flex justify-between pt-1 border-t border-[#222]/40">
                        <span>Gasto Total:</span>
                        <span className="font-bold text-rose-400">R$ {(simCalculatedUnitCost * simProductionBatchQty).toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Pto Equilíbrio:</span>
                        <span className="text-emerald-400 font-bold">{simBreakevenUnits.toLocaleString('pt-BR')} un</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Graphic bar comparison for Vendas vs Gasto based on simulator */}
                <div className="bg-[#1c1b1b] p-5 border border-[#222] rounded-lg mt-6 space-y-4">
                  <span className="text-[10px] uppercase font-bold text-[#d0c5b2]/50 tracking-wider block">Estudo Comercial / Demanda Mensal</span>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Progress 1: Faturamento Proporcional vs Custos */}
                    <div className="space-y-2">
                      <div className="text-xs flex justify-between font-bold text-[#d0c5b2]/85">
                        <span>Proporção Gasto s/ Faturamento</span>
                        <span className="font-mono text-amber-400">
                          {((simCalculatedUnitCost * simVolume) / (simPrice * simVolume) * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-[#141414] rounded-full overflow-hidden border border-[#222]/60">
                        <div 
                          className="h-full bg-amber-400 transition-all duration-300"
                          style={{ width: `${Math.min(((simCalculatedUnitCost * simVolume) / (simPrice * simVolume)) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Progress 2: Margem Operacional */}
                    <div className="space-y-2">
                      <div className="text-xs flex justify-between font-bold text-[#d0c5b2]/85">
                        <span>Margem de Contribuição Bruta</span>
                        <span className="font-mono text-emerald-400">{simMarginPercent.toFixed(1)}%</span>
                      </div>
                      <div className="w-full h-2.5 bg-[#141414] rounded-full overflow-hidden border border-[#222]/60">
                        <div 
                          className="h-full bg-emerald-400 transition-all duration-300"
                          style={{ width: `${Math.min(simMarginPercent, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Break-even graphical statement indicator */}
                <div className="p-4 rounded-lg bg-[#1a1919] border border-[#222] flex items-center justify-between mt-6 text-xs font-mono text-[#d0c5b2]/75">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 block animate-pulse"></span>
                    <span>Meta de Margem Estimada: {simMarginPercent > 35 ? 'Atingida (>35%)' : 'Abaixo do Alvo industrial (<35%)'}</span>
                  </div>
                  <span>Faturamento Estimado: <strong className="text-white font-bold">R$ {simProjectedRevenue.toLocaleString('pt-BR')}</strong></span>
                </div>

              </div>

              <div className="mt-6 pt-4 border-t border-[#222]/35 flex justify-between items-center">
                <span className="text-[11px] text-[#d0c5b2]/50 italic">
                  *Os custos são recalibrados em tempo real com base na formulação quimica selecionada.
                </span>
                <button 
                  type="button"
                  onClick={() => triggerToast(`Parâmetros de Gelo ${simSelectedFlavor} salvos com sucesso na linha de produção!`)}
                  className="py-2.5 px-5 bg-[#c9a84c] hover:bg-[#ffe08f] font-bold text-xs rounded text-black transition-all cursor-pointer shadow-lg active:scale-[0.98]"
                >
                  Salvar Parâmetros Integrados
                </button>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* 5. GESTAO DE COMISSOES TAB */}
      {subTab === 'comissoes' && (
        <div className="space-y-8 animate-fade-in text-xs sm:text-sm">
          
          {/* Commissions header totals */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-[#141414] border border-[#222222] flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-[#d0c5b2]/60 uppercase tracking-widest font-semibold block">TOTAL EM ABERTO</span>
                <span className="text-2xl md:text-3xl font-bold font-mono text-[#e5e2e1] block mt-1">R$ 145.890,00</span>
              </div>
              <span className="text-xs text-[#e6c364] mt-2 block font-medium">+12% vs. mês anterior</span>
            </div>

            <div className="p-6 rounded-xl bg-[#141414] border border-[#222222] flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-[#d0c5b2]/60 uppercase tracking-widest font-semibold block">MÉDIA POR VENDEDOR</span>
                <span className="text-2xl md:text-3xl font-bold font-mono text-[#e6c364] block mt-1">R$ 42.350,50</span>
              </div>
              <span className="text-xs text-[#d0c5b2]/50 mt-2 block font-mono">65% da meta global alcançada</span>
            </div>

            <div className="p-6 rounded-xl bg-[#141414] border border-[#222222] flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-[#d0c5b2]/60 uppercase tracking-widest font-semibold block">VENDEDORES ATIVOS</span>
                <span className="text-2xl md:text-3xl font-bold font-mono text-[#e5e2e1] block mt-1">24 / 28</span>
              </div>
              <div className="flex -space-x-1.5 mt-2">
                {topSellers.map((v, idx) => (
                  <div key={idx} className="w-6 h-6 rounded-full border border-[#141414] overflow-hidden shrink-0">
                    <img src={v.avatar} alt={v.name} className="w-full h-full object-cover" />
                  </div>
                ))}
                <div className="w-6 h-6 rounded-full bg-[#353534] flex items-center justify-center text-[10px] text-[#d0c5b2] font-semibold border border-[#141414]">
                  +21
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Commission evolution graph */}
            <div className="lg:col-span-8 p-6 bg-[#141414] border border-[#222222] rounded-xl flex flex-col justify-between h-[360px]">
              <div>
                <h3 className="font-bold text-sm text-[#e5e2e1] uppercase tracking-wider mb-2">Evolução do Faturamento das Comissões</h3>
                <p className="text-[10px] text-[#d0c5b2]/50 uppercase mt-1 mb-6">Comparativo financeiro mensal</p>
              </div>
              
              <div className="h-44 w-full flex items-end justify-between gap-3 text-xs font-mono font-semibold">
                <div className="w-[12%] bg-[#201f1f] hover:bg-[#e6c364]/40 transition-colors h-[40%] rounded-t relative group cursor-pointer">
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#2a2a29] text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Jun</span>
                </div>
                <div className="w-[12%] bg-[#201f1f] hover:bg-[#e6c364]/40 transition-colors h-[55%] rounded-t relative group cursor-pointer">
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#2a2a29] text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Jul</span>
                </div>
                <div className="w-[12%] bg-[#201f1f] hover:bg-[#e6c364]/40 transition-colors h-[45%] rounded-t relative group cursor-pointer">
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#2a2a29] text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Ago</span>
                </div>
                <div className="w-[12%] bg-[#201f1f] hover:bg-[#e6c364]/40 transition-colors h-[70%] rounded-t relative group cursor-pointer">
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#2a2a29] text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Set</span>
                </div>
                <div className="w-[12%] bg-[#201f1f] hover:bg-[#e6c364]/40 transition-colors h-[65%] rounded-t relative group cursor-pointer">
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#2a2a29] text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Out</span>
                </div>
                <div className="w-[12%] bg-[#c9a84c] h-[85%] rounded-t relative group cursor-pointer shadow-[0_0_12px_rgba(201,168,76,0.2)]">
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#c9a84c] text-black font-bold text-[10px] px-1.5 py-0.5 rounded whitespace-nowrap font-sans">Nov</span>
                </div>
              </div>
            </div>

            {/* List representation of top sellers */}
            <div className="lg:col-span-4 p-5 bg-[#141414] border border-[#222222] rounded-xl flex flex-col justify-between h-[360px]">
              <div className="pb-3 border-b border-[#222]/30 mb-3">
                <h4 className="font-bold text-xs text-[#e5e2e1] uppercase tracking-wider">Top Vendedores</h4>
              </div>

              <div className="space-y-4 flex-grow overflow-y-auto pr-1 no-scrollbar">
                {topSellers.map((s, idx) => (
                  <div key={idx} className="p-3 bg-[#1c1b1b] border border-[#222] rounded-lg text-xs space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-[#222]">
                        <img src={s.avatar} alt={s.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-[#e5e2e1]">{s.name}</p>
                        <p className="text-[10px] text-[#d0c5b2]/50">{s.region}</p>
                      </div>
                      <div className="text-right font-bold text-[#e6c364]">
                        {s.commission}
                      </div>
                    </div>

                    <div className="flex justify-between items-center mt-2 border-t border-[#222]/15 pt-2 text-[10px]">
                      <span className="text-[#d0c5b2]/60 uppercase font-mono">Meta</span>
                      <span className="text-[#e6c364] font-bold font-mono">{s.meta}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* Modal Dialog for ledger transactions (Income or Expense) */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-[999] animate-fade-in select-none">
          <div className="bg-[#141414] border border-[#ffe08f]/20 max-w-sm w-full rounded-xl overflow-hidden shadow-2xl p-6 relative">
            <h3 className="text-lg font-bold text-[#e6c364]">Registrar Nova Transação</h3>
            <p className="text-xs text-[#d0c5b2]/55 mt-1">Lançamento de fluxo direto à planilha DRE e ao livro de tesouraria da empresa.</p>

            <form onSubmit={handleCreateTx} className="mt-6 space-y-4">
              <div className="flex flex-col gap-1.5 text-xs">
                <label className="text-xs text-[#d0c5b2]/70 font-semibold uppercase">Descrição / Sacado</label>
                <input 
                  type="text"
                  required
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  className="bg-[#201f1f] text-[#e5e2e1] border border-[#222] rounded-lg p-2.5 focus:border-[#e6c364] outline-none"
                  placeholder="Ex: Refaturamento Distribuidora Gelo"
                />
              </div>

              <div className="flex flex-col gap-1.5 text-xs">
                <label className="text-xs text-[#d0c5b2]/70 font-semibold uppercase">Tipo de Operação</label>
                <div className="flex gap-4">
                  <label className="flex-1 flex gap-2 items-center justify-center bg-[#201f1f] border border-[#222] py-2 px-3 rounded-lg text-xs cursor-pointer text-[#e5e2e1]">
                    <input 
                      type="radio"
                      name="txType"
                      checked={type === 'income'}
                      onChange={() => setType('income')}
                    />
                    <span>Receita (Ativo)</span>
                  </label>
                  <label className="flex-1 flex gap-2 items-center justify-center bg-[#201f1f] border border-[#222] py-2 px-3 rounded-lg text-xs cursor-pointer text-[#e5e2e1]">
                    <input 
                      type="radio"
                      name="txType"
                      checked={type === 'expense'}
                      onChange={() => setType('expense')}
                    />
                    <span>Despesa (Passivo)</span>
                  </label>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 text-xs">
                <label className="text-xs text-[#d0c5b2]/70 font-semibold uppercase">Valor (BRL)</label>
                <input 
                  type="number"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="bg-[#201f1f] text-[#e5e2e1] border border-[#222] rounded-lg p-2.5 focus:border-[#e6c364] outline-none font-mono"
                  placeholder="Ex: 5000"
                />
              </div>

              <div className="flex gap-4 mt-6 text-xs font-bold">
                <button 
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 bg-[#2a2a2a] text-[#e5e2e1] py-2.5 rounded-lg border border-[#353534] cursor-pointer"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-[#c9a84c] text-[#1a1c19] py-2.5 rounded-lg hover:bg-[#ffe08f] transition-all cursor-pointer"
                >
                  Lançar Entrada
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
