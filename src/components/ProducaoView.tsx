import React from 'react';
import { ProductionOrder, ProductionBatch } from '../types';
import { 
  Plus, 
  Filter, 
  CheckCircle, 
  Cpu, 
  Hourglass, 
  Scale, 
  Wrench,
  Droplet,
  Package,
  AlertOctagon,
  ChevronRight,
  Flame,
  UserCheck2,
  Trash,
  Trash2,
  Snowflake,
  Droplets,
  Sparkles,
  FlaskConical,
  Undo2,
  Check,
  CheckCircle2
} from 'lucide-react';

interface RecipeIngredient {
  name: string;
  qty: number;
  unit: string;
  costPerUnit: number;
  description: string;
}

interface Recipe {
  name: string;
  flavor: string;
  targetVolume: number;
  ingredients: RecipeIngredient[];
}

interface ProducaoViewProps {
  orders: ProductionOrder[];
  addOrder: (order: ProductionOrder) => void;
  deleteOrder: (id: string) => void;
  updateOrderStatus: (id: string, status: 'Iniciado' | 'Em Produção' | 'Concluído') => void;
  batches: ProductionBatch[];
}

export default function ProducaoView({ orders, addOrder, deleteOrder, updateOrderStatus, batches }: ProducaoViewProps) {
  const [activeTab, setActiveTab] = React.useState<'ordens' | 'lotes' | 'ficha'>('ordens');
  const [modalOpen, setModalOpen] = React.useState(false);
  const [newProduct, setNewProduct] = React.useState('Gelo Sabor Coco 5kg');
  const [newVolume, setNewVolume] = React.useState('5kg');

  const defaultRecipes: Recipe[] = [
    {
      name: 'Gelo Sabor Coco 5kg',
      flavor: 'Coco',
      targetVolume: 200,
      ingredients: [
        { name: 'Base de Gelo', qty: 168, unit: 'ml', costPerUnit: 0.005, description: 'Purificação industrial tripla' },
        { name: 'Polpa de Fruta (Coco)', qty: 30, unit: 'ml', costPerUnit: 0.018, description: 'Concentrado orgânico premium' },
        { name: 'Xarope Estabilizante', qty: 8, unit: 'ml', costPerUnit: 0.015, description: 'Controle de viscosidade A-1' },
        { name: 'Emulsificante', qty: 2, unit: 'g', costPerUnit: 0.04, description: 'Aderência de textura cristalina' }
      ]
    },
    {
      name: 'Gelo Morango Silvestre 10kg',
      flavor: 'Morango',
      targetVolume: 200,
      ingredients: [
        { name: 'Base de Gelo', qty: 160, unit: 'ml', costPerUnit: 0.005, description: 'Purificação industrial tripla' },
        { name: 'Polpa de Fruta (Morango)', qty: 35, unit: 'ml', costPerUnit: 0.020, description: 'Concentrado orgânico premium' },
        { name: 'Xarope Estabilizante', qty: 8, unit: 'ml', costPerUnit: 0.015, description: 'Controle de viscosidade A-1' },
        { name: 'Emulsificante', qty: 2, unit: 'g', costPerUnit: 0.04, description: 'Aderência de textura cristalina' }
      ]
    },
    {
      name: 'Gelo Maracujá Tropical 2kg',
      flavor: 'Maracujá',
      targetVolume: 200,
      ingredients: [
        { name: 'Base de Gelo', qty: 170, unit: 'ml', costPerUnit: 0.005, description: 'Purificação industrial tripla' },
        { name: 'Polpa de Fruta (Maracujá)', qty: 25, unit: 'ml', costPerUnit: 0.022, description: 'Concentrado orgânico premium' },
        { name: 'Xarope Estabilizante', qty: 8, unit: 'ml', costPerUnit: 0.015, description: 'Controle de viscosidade A-1' },
        { name: 'Emulsificante', qty: 2, unit: 'g', costPerUnit: 0.04, description: 'Aderência de textura cristalina' }
      ]
    },
    {
      name: 'Gelo Maçã Verde 5kg',
      flavor: 'Maçã Verde',
      targetVolume: 200,
      ingredients: [
        { name: 'Base de Gelo', qty: 175, unit: 'ml', costPerUnit: 0.005, description: 'Purificação industrial tripla' },
        { name: 'Essência de Maçã Verde', qty: 20, unit: 'ml', costPerUnit: 0.025, description: 'Concentrado orgânico premium' },
        { name: 'Xarope Estabilizante', qty: 8, unit: 'ml', costPerUnit: 0.015, description: 'Controle de viscosidade A-1' },
        { name: 'Emulsificante', qty: 2, unit: 'g', costPerUnit: 0.04, description: 'Aderência de textura cristalina' }
      ]
    },
    {
      name: 'Gelo Sabor Melancia 5kg',
      flavor: 'Melancia',
      targetVolume: 200,
      ingredients: [
        { name: 'Base de Gelo', qty: 165, unit: 'ml', costPerUnit: 0.005, description: 'Purificação industrial tripla' },
        { name: 'Polpa de Fruta (Melancia)', qty: 30, unit: 'ml', costPerUnit: 0.021, description: 'Concentrado orgânico premium' },
        { name: 'Xarope Estabilizante', qty: 10, unit: 'ml', costPerUnit: 0.015, description: 'Controle de viscosidade A-1' },
        { name: 'Emulsificante', qty: 2, unit: 'g', costPerUnit: 0.04, description: 'Aderência de textura cristalina' }
      ]
    }
  ];

  const [recipes, setRecipes] = React.useState<Recipe[]>(() => {
    return JSON.parse(JSON.stringify(defaultRecipes));
  });

  const [selectedRecipeIndex, setSelectedRecipeIndex] = React.useState<number>(0);

  // Ingredient addition modal states
  const [ingredientModalOpen, setIngredientModalOpen] = React.useState(false);
  const [newIngName, setNewIngName] = React.useState('');
  const [newIngQty, setNewIngQty] = React.useState('10');
  const [newIngUnit, setNewIngUnit] = React.useState('ml');
  const [newIngCost, setNewIngCost] = React.useState('0.015');
  const [newIngDesc, setNewIngDesc] = React.useState('');

  // Toast State
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleIngredientQtyChange = (recipeIdx: number, ingIdx: number, delta: number) => {
    setRecipes(prev => {
      const updated = [...prev];
      const targetRecipe = { ...updated[recipeIdx] };
      const targetIng = { ...targetRecipe.ingredients[ingIdx] };
      targetIng.qty = Math.max(0, targetIng.qty + delta);
      targetRecipe.ingredients = [...targetRecipe.ingredients];
      targetRecipe.ingredients[ingIdx] = targetIng;
      updated[recipeIdx] = targetRecipe;
      return updated;
    });
  };

  const handleIngredientQtyInput = (recipeIdx: number, ingIdx: number, value: number) => {
    setRecipes(prev => {
      const updated = [...prev];
      const targetRecipe = { ...updated[recipeIdx] };
      const targetIng = { ...targetRecipe.ingredients[ingIdx] };
      targetIng.qty = Math.max(0, value);
      targetRecipe.ingredients = [...targetRecipe.ingredients];
      targetRecipe.ingredients[ingIdx] = targetIng;
      updated[recipeIdx] = targetRecipe;
      return updated;
    });
  };

  const handleDeleteIngredient = (recipeIdx: number, ingIdx: number) => {
    const deletedName = recipes[recipeIdx].ingredients[ingIdx].name;
    setRecipes(prev => {
      const updated = [...prev];
      const targetRecipe = { ...updated[recipeIdx] };
      targetRecipe.ingredients = targetRecipe.ingredients.filter((_, idx) => idx !== ingIdx);
      updated[recipeIdx] = targetRecipe;
      return updated;
    });
    triggerToast(`Ingrediente "${deletedName}" removido temporariamente da mistura.`);
  };

  const handleAddIngredient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIngName) return;

    const newIng: RecipeIngredient = {
      name: newIngName,
      qty: parseFloat(newIngQty) || 0,
      unit: newIngUnit,
      costPerUnit: parseFloat(newIngCost) || 0,
      description: newIngDesc || 'Adicionado pelo usuário'
    };

    setRecipes(prev => {
      const updated = [...prev];
      const targetRecipe = { ...updated[selectedRecipeIndex] };
      targetRecipe.ingredients = [...targetRecipe.ingredients, newIng];
      updated[selectedRecipeIndex] = targetRecipe;
      return updated;
    });

    setIngredientModalOpen(false);
    setNewIngName('');
    setNewIngQty('10');
    setNewIngUnit('ml');
    setNewIngCost('0.015');
    setNewIngDesc('');

    triggerToast(`Ingrediente "${newIng.name}" adicionado à mistura.`);
  };

  const handleSaveRecipe = () => {
    triggerToast(`Receita de Gelo ${recipes[selectedRecipeIndex].flavor} salva e configurada com sucesso na linha!`);
  };

  const handleDiscardChanges = () => {
    const freshDefaults = JSON.parse(JSON.stringify(defaultRecipes));
    setRecipes(prev => {
      const updated = [...prev];
      updated[selectedRecipeIndex] = freshDefaults[selectedRecipeIndex];
      return updated;
    });
    triggerToast(`Receita de Gelo ${recipes[selectedRecipeIndex].flavor} restaurada para o padrão de fábrica.`);
  };

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `#OP-${Math.floor(Math.random() * 1000) + 1050}`;
    const newOrd: ProductionOrder = {
      id,
      product: newProduct,
      qty: '1.500 un',
      client: 'Novo Cliente Distribuidor',
      status: 'Iniciado',
      priority: 'MÉDIA',
      progress: 0
    };
    addOrder(newOrd);
    setNewProduct('Gelo Sabor Coco 5kg');
    setModalOpen(false);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Upper header action */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#e5e2e1]">Gestão de Produção</h2>
          <p className="text-sm text-[#d0c5b2]/75 mt-1">Supervisão geral, registros e controle de moinhos ou extrusores na planta.</p>
        </div>
        <button 
          onClick={() => setModalOpen(true)}
          className="bg-[#c9a84c] text-[#1a1c19] hover:bg-[#ffe08f] transition-all font-bold py-2.5 px-5 rounded-lg flex items-center gap-2 active:scale-95 shadow-md shadow-[#c9a84c]/10 text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Nova Ordem de Produção</span>
        </button>
      </div>

      {/* Production KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-xl bg-[#141414] border border-[#222222]/60 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-[#d0c5b2]/60 uppercase tracking-widest font-semibold block">VOLUME HOJE</span>
            <span className="text-3xl font-bold text-[#e5e2e1] block mt-1">4.250 kg</span>
            <span className="text-xs text-[#e6c364] mt-2 block font-medium">+12% vs. média do turno</span>
          </div>
          <div className="p-3 bg-[#e6c364]/10 rounded-full text-[#e6c364]">
            <Scale className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 rounded-xl bg-[#141414] border border-[#222222]/60 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-[#d0c5b2]/60 uppercase tracking-widest font-semibold block">EFICIÊNCIA OEE</span>
            <span className="text-3xl font-bold text-[#e5e2e1] block mt-1">92.4%</span>
            <span className="text-xs text-emerald-400 mt-2 block font-medium">Status: Operação Nominal</span>
          </div>
          <div className="p-3 bg-emerald-500/10 rounded-full text-emerald-400">
            <Cpu className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 rounded-xl bg-[#141414] border border-[#222222]/60 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-[#d0c5b2]/60 uppercase tracking-widest font-semibold block">ATENDIMENTO DE METAS</span>
            <span className="text-3xl font-bold text-[#e5e2e1] block mt-1">85.4K kg</span>
            <div className="w-24 bg-[#201f1f] h-1.5 rounded-full mt-2.5 overflow-hidden">
              <div className="h-full bg-[#e6c364] rounded-full" style={{ width: '75%' }}></div>
            </div>
          </div>
          <div className="p-3 bg-indigo-500/10 rounded-full text-indigo-400">
            <CheckCircle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Tabs Switch */}
      <div className="flex border-b border-[#222222]/20 mb-6 gap-6 overflow-x-auto no-scrollbar">
        <button 
          onClick={() => setActiveTab('ordens')}
          className={`pb-3 text-sm font-semibold tracking-wider whitespace-nowrap transition-all ${
            activeTab === 'ordens' 
              ? 'border-b-2 border-[#e6c364] text-[#e6c364]' 
              : 'text-[#d0c5b2]/60 hover:text-[#e5e2e1]'
          }`}
        >
          Ordens em Aberto ({orders.length})
        </button>
        <button 
          onClick={() => setActiveTab('lotes')}
          className={`pb-3 text-sm font-semibold tracking-wider whitespace-nowrap transition-all ${
            activeTab === 'lotes' 
              ? 'border-b-2 border-[#e6c364] text-[#e6c364]' 
              : 'text-[#d0c5b2]/60 hover:text-[#e5e2e1]'
          }`}
        >
          Lotes em Andamento
        </button>
        <button 
          onClick={() => setActiveTab('ficha')}
          className={`pb-3 text-sm font-semibold tracking-wider whitespace-nowrap transition-all ${
            activeTab === 'ficha' 
              ? 'border-b-2 border-[#e6c364] text-[#e6c364]' 
              : 'text-[#d0c5b2]/60 hover:text-[#e5e2e1]'
          }`}
        >
          Ficha Técnica / Fórmulas
        </button>
      </div>

      {activeTab === 'ordens' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Production Orders Table */}
          <div className="lg:col-span-2 bg-[#141414] border border-[#222222]/60 rounded-xl overflow-hidden shadow-md">
            <div className="p-5 border-b border-[#222222]/20 flex justify-between items-center bg-[#1c1b1b]">
              <h3 className="font-bold text-sm text-[#e5e2e1] uppercase tracking-wider flex items-center gap-2">
                📂 Listagem de Ordens Operacionais
              </h3>
              <Filter className="w-4 h-4 text-[#d0c5b2]/50" />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0e0e0e]/50 text-xs font-semibold text-[#d0c5b2]/70 uppercase tracking-wider border-b border-[#222]/30">
                    <th className="p-4 pl-6">ID ORDEM</th>
                    <th className="p-4">PROD / EMBALAGEM</th>
                    <th className="p-4 text-center">PROGRESSO</th>
                    <th className="p-4 text-center">STATUS</th>
                    <th className="p-4 pr-6 text-right">AÇÃO</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#222222]/30 text-xs">
                  {orders.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-12 text-center text-[#d0c5b2]/50 font-mono">
                        Nenhuma ordem de produção em andamento no momento.
                      </td>
                    </tr>
                  ) : (
                    orders.map((ord) => (
                      <tr key={ord.id} className="hover:bg-[#1a1c19]/30 transition-all font-mono">
                        <td className="p-4 pl-6 text-[#e6c364] font-bold">{ord.id}</td>
                        <td className="p-4 text-[#e5e2e1] font-semibold">{ord.product}</td>
                        <td className="p-4">
                          <div className="flex items-center justify-center gap-2">
                            <div className="w-24 bg-[#201f1f] h-2 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-[#e6c364] transition-all duration-300" 
                                style={{ width: `${ord.status === 'Concluído' ? 100 : ord.status === 'Em Produção' ? 60 : 15}%` }}
                              ></div>
                            </div>
                            <span className="text-[10px] text-[#d0c5b2]">{ord.status === 'Concluído' ? 100 : ord.status === 'Em Produção' ? 60 : 15}%</span>
                          </div>
                        </td>
                        <td className="p-4 text-center">
                          <button 
                            type="button"
                            onClick={() => {
                              const nextStatus = 
                                ord.status === 'Iniciado' ? 'Em Produção' : 
                                ord.status === 'Em Produção' ? 'Concluído' : 'Iniciado';
                              updateOrderStatus(ord.id, nextStatus);
                            }}
                            className={`inline-block px-2.5 py-1 rounded text-[10px] uppercase font-bold border transition-colors cursor-pointer ${
                              ord.status === 'Concluído' 
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20'
                                : ord.status === 'Em Produção'
                                ? 'bg-[#c9a84c]/10 text-[#e6c364] border-[#c9a84c]/20 hover:bg-[#c9a84c]/20'
                                : 'bg-gray-800 text-gray-400 border-gray-700 hover:bg-gray-700'
                            }`}
                            title="Clique de ciclo de status"
                          >
                            {ord.status}
                          </button>
                        </td>
                        <td className="p-4 pr-6 text-right">
                          <button 
                            onClick={() => deleteOrder(ord.id)}
                            className="p-1.5 rounded hover:bg-rose-500/10 text-rose-400/75 hover:text-rose-400 transition-colors"
                            title="Remover Ordem"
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

          {/* Raw Material Inventory Consumption sidebar */}
          <div className="bg-[#141414] border border-[#222222]/60 rounded-xl p-5 flex flex-col justify-between">
            <div>
              <div className="border-b border-[#222222]/20 pb-4 mb-4">
                <span className="text-[10px] text-[#e6c364] uppercase tracking-widest font-mono block">Monitor de Shift</span>
                <h3 className="font-bold text-sm text-[#e5e2e1] uppercase mt-1">Consumo Parcial de Insumos</h3>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center text-xs mb-1">
                    <span className="flex items-center gap-1.5 text-[#d0c5b2]/80">
                      <Droplet className="w-3.5 h-3.5 text-[#e6c364]" />
                      Água Filtrada
                    </span>
                    <span className="font-mono font-bold text-[#e5e2e1]">4.000 / 5.000 Litros</span>
                  </div>
                  <div className="w-full bg-[#201f1f] h-2 rounded-full overflow-hidden">
                    <div className="bg-[#e6c364] h-full" style={{ width: '80%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center text-xs mb-1">
                    <span className="flex items-center gap-1.5 text-[#d0c5b2]/80">
                      <Package className="w-3.5 h-3.5 text-[#e6c364]" />
                      Embalagens Saborizadas (5kg)
                    </span>
                    <span className="font-mono font-bold text-[#e5e2e1]">850 / 1.000 bobinas</span>
                  </div>
                  <div className="w-full bg-[#201f1f] h-2 rounded-full overflow-hidden">
                    <div className="bg-[#e6c364] h-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-lg bg-[#201f1f]/60 border border-[#99907e]/10 flex gap-3">
                <AlertOctagon className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-[#e5e2e1]">Recarga Crítica</p>
                  <p className="text-[11px] text-[#d0c5b2]/60 mt-1">Polpa de Coco em limite inferior de shift. Previsto reabastecimento às 18:30 para evitar paradas na extrusora.</p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#222222]/20 pt-4 mt-6 flex justify-between text-xs text-[#d0c5b2]/50 font-mono">
              <span>Shift Alpha (06:00 - 18:00)</span>
              <span>Online</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'lotes' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-[#222222]/20 pb-4">
            <h3 className="text-xs font-bold text-[#d0c5b2] uppercase tracking-wider">Lotes em Andamento (Preparo e Maturação)</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {batches.map((batch) => (
              <div key={batch.id} className="p-6 bg-[#141414] border border-[#222222] rounded-xl flex flex-col justify-between hover:border-[#e6c364]/40 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2.5 rounded-lg bg-[#c9a84c]/10 text-[#e6c364]">
                    <Droplet className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[10px] bg-[#201f1f] text-[#d0c5b2]/75 py-1 px-2.5 rounded-full border border-[#222]">
                    Lote {batch.id}
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-bold text-[#e5e2e1]">{batch.flavor}</h4>
                  <p className="text-xs text-[#d0c5b2]/50 mt-1">{batch.type}</p>
                </div>

                <div className="border-t border-[#222] mt-6 pt-4 flex justify-between items-end">
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase block">Volume</span>
                    <span className="text-sm font-bold text-[#e5e2e1]">{batch.qty}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-zinc-500 uppercase block">Status / Restante</span>
                    <span className="text-xs text-[#e5e2e1] font-mono font-bold bg-[#c9a84c]/15 px-2 py-0.5 rounded text-[#e6c364]">
                      {batch.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'ficha' && (
        <div className="space-y-6 animate-fade-in text-[#e5e2e1]">
          {/* Flavor Selection Tabs Bar resembling the screen design */}
          <div className="flex flex-wrap gap-2.5 sm:gap-4 border-b border-[#222222]/20 pb-4">
            {recipes.map((r, idx) => (
              <button
                key={r.flavor}
                type="button"
                onClick={() => setSelectedRecipeIndex(idx)}
                className={`flex items-center gap-2 py-2 px-4 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                  selectedRecipeIndex === idx 
                    ? 'bg-[#c9a84c]/20 text-[#e6c364] border-[#c9a84c]' 
                    : 'bg-[#141414] text-[#d0c5b2]/60 border-[#222] hover:text-[#e5e2e1] hover:border-zinc-800'
                }`}
              >
                <span className="text-base">
                  {r.flavor === 'Coco' ? '🥥' : r.flavor === 'Morango' ? '🍓' : r.flavor === 'Maracujá' ? '🍹' : r.flavor === 'Maçã Verde' ? '🍏' : '🍉'}
                </span>
                <span>{r.flavor}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Ingredients Configurator Panel */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap justify-between items-baseline gap-2 pb-3 border-b border-[#222]/30">
                <h3 className="text-lg font-bold text-[#e5e2e1]">
                  Configuração ({recipes[selectedRecipeIndex].targetVolume}ml)
                </h3>
                <p className="text-xs text-[#d0c5b2]/60">
                  Sabor: <strong className="text-[#e6c364] font-bold">{recipes[selectedRecipeIndex].flavor}</strong> | {recipes[selectedRecipeIndex].ingredients.length} Ingredientes Ativos
                </p>
              </div>

              {/* Ingredient List */}
              <div className="space-y-3.5">
                {recipes[selectedRecipeIndex].ingredients.map((ing, ingIdx) => {
                  let IconComponent = Droplet;
                  let iconColorStyle = "text-cyan-400 bg-cyan-400/10 border border-cyan-400/15";

                  const lowerName = ing.name.toLowerCase();
                  if (lowerName.includes('base')) {
                    IconComponent = Snowflake;
                    iconColorStyle = "text-sky-400 bg-sky-400/10 border border-sky-400/15";
                  } else if (lowerName.includes('polpa') || lowerName.includes('essência')) {
                    IconComponent = Droplets;
                    iconColorStyle = "text-[#e6c364] bg-[#e6c364]/10 border border-[#e6c364]/15";
                  } else if (lowerName.includes('xarope') || lowerName.includes('estabilizante')) {
                    IconComponent = Sparkles;
                    iconColorStyle = "text-amber-400 bg-amber-400/10 border border-amber-400/15";
                  } else if (lowerName.includes('emulsificante')) {
                    IconComponent = FlaskConical;
                    iconColorStyle = "text-emerald-400 bg-emerald-400/10 border border-emerald-400/15";
                  }

                  return (
                    <div 
                      key={ingIdx}
                      className="p-4 bg-[#141414] border border-[#222222] rounded-xl flex items-center justify-between gap-4 hover:border-zinc-800 transition-all"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className={`p-2.5 rounded-xl shrink-0 ${iconColorStyle}`}>
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <div className="truncate">
                          <h4 className="text-xs sm:text-sm font-bold text-[#e5e2e1] truncate">{ing.name}</h4>
                          <p className="text-[10px] sm:text-xs text-[#d0c5b2]/40 truncate">{ing.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                        {/* Custom Stepper Input box */}
                        <div className="flex items-center bg-[#0a0a0a] border border-[#222] rounded-lg p-1 gap-1">
                          <button
                            type="button"
                            onClick={() => handleIngredientQtyChange(selectedRecipeIndex, ingIdx, -1)}
                            className="w-6 h-6 flex items-center justify-center text-[#d0c5b2]/50 hover:bg-[#201f1f] hover:text-white rounded transition-all text-sm font-bold"
                            title="Remover 1"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            value={ing.qty}
                            onChange={(e) => handleIngredientQtyInput(selectedRecipeIndex, ingIdx, parseFloat(e.target.value) || 0)}
                            className="bg-transparent text-center font-bold text-[#e6c364] text-xs font-mono w-10 focus:outline-none focus:text-white"
                          />
                          <button
                            type="button"
                            onClick={() => handleIngredientQtyChange(selectedRecipeIndex, ingIdx, 1)}
                            className="w-6 h-6 flex items-center justify-center text-[#d0c5b2]/50 hover:bg-[#201f1f] hover:text-white rounded transition-all text-sm font-bold"
                            title="Adicionar 1"
                          >
                            +
                          </button>
                          <span className="text-[9px] text-[#d0c5b2]/45 font-mono uppercase font-bold pr-1.5">{ing.unit}</span>
                        </div>

                        {/* Trash delete action */}
                        <button
                          type="button"
                          onClick={() => handleDeleteIngredient(selectedRecipeIndex, ingIdx)}
                          className="p-2 text-zinc-500 hover:text-rose-400 hover:bg-rose-500/5 rounded-lg transition-colors cursor-pointer"
                          title="Remover Ingrediente"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Add New Ingredient Segment */}
              <button
                type="button"
                onClick={() => setIngredientModalOpen(true)}
                className="w-full border border-dashed border-[#c9a84c]/20 hover:border-[#e6c364]/70 bg-[#141414] hover:bg-[#e6c364]/5 py-3 rounded-xl transition-all flex items-center justify-center gap-2.5 text-xs font-bold text-[#d0c5b2]/75 hover:text-[#e6c364] cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[#e6c364]" />
                <span>Adicionar Novo Ingrediente</span>
              </button>
            </div>

            {/* Calculations & Proportion Preview */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Resumo da Mistura Card */}
              <div className="bg-[#141414] border border-[#222222] rounded-2xl p-6 space-y-5">
                <div className="border-b border-[#222]/30 pb-3">
                  <h4 className="text-xs font-mono font-bold text-[#e6c364] uppercase tracking-widest">Resumo da Mistura</h4>
                </div>
                
                <div className="space-y-3.5 text-xs sm:text-sm">
                  <div className="flex justify-between items-center border-b border-[#22]/10 pb-2.5">
                    <span className="text-[#d0c5b2]/60 font-medium">Volume Total</span>
                    <span className="font-mono font-bold text-[#e5e2e1] text-right">
                      {recipes[selectedRecipeIndex].ingredients.filter(i => i.unit === 'ml').reduce((sum, i) => sum + i.qty, 0)} ml
                    </span>
                  </div>

                  <div className="flex justify-between items-center border-b border-[#22]/10 pb-2.5">
                    <span className="text-[#d0c5b2]/60 font-medium">Peso Estimado</span>
                    <span className="font-mono font-bold text-[#e5e2e1] text-right">
                      {(recipes[selectedRecipeIndex].ingredients.reduce((sum, i) => sum + i.qty * (i.unit === 'g' ? 1.05 : 1.005), 0)).toFixed(1)}g
                    </span>
                  </div>

                  <div className="flex justify-between items-center border-b border-[#22]/10 pb-2.5">
                    <span className="text-[#d0c5b2]/60 font-medium">Temperatura Alvo</span>
                    <span className="font-mono font-bold text-cyan-400 text-right">
                      {(-1.0 - (recipes[selectedRecipeIndex].ingredients.filter(i => i.name.toLowerCase().includes('polpa') || i.name.toLowerCase().includes('essência')).reduce((sum, i) => sum + i.qty, 0) * 0.015)).toFixed(1)}°C
                    </span>
                  </div>

                  <div className="flex justify-between items-center pt-1">
                    <span className="text-[#d0c5b2]/60 font-medium">Custo por Unidade</span>
                    <span className="font-mono font-bold text-[#e6c364] text-lg text-right">
                      R$ {(recipes[selectedRecipeIndex].ingredients.reduce((sum, i) => sum + i.qty * i.costPerUnit, 0)).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>

                {/* Multi-layered custom proportion indicator graph / color slider bar */}
                <div className="space-y-2 mt-4 pt-4 border-t border-[#222]/30">
                  <span className="text-[10px] text-[#d0c5b2]/45 uppercase font-mono font-bold tracking-widest block">Proporção Estimada na Cuba</span>
                  
                  {/* The bar chart container representing ingredient ratios */}
                  <div className="flex w-full h-4 bg-[#0a0a0a] rounded-lg overflow-hidden border border-[#222]/20">
                    {recipes[selectedRecipeIndex].ingredients.map((ing, k) => {
                      const totalSum = recipes[selectedRecipeIndex].ingredients.reduce((sum, i) => sum + i.qty, 0);
                      const percentage = totalSum > 0 ? (ing.qty / totalSum) * 100 : 0;
                      
                      const colors = [
                        'bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.2)]',  // Base
                        'bg-[#e6c364] shadow-[0_0_10px_rgba(230,195,100,0.2)]', // Polpa
                        'bg-amber-600',                                        // Xarope
                        'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.2)]',// Emulsificante
                        'bg-zinc-500'                                          // Others
                      ];
                      const colorClass = colors[k % colors.length];

                      if (percentage <= 0) return null;

                      return (
                        <div 
                          key={k} 
                          className={`${colorClass} h-full transition-all duration-300`} 
                          style={{ width: `${percentage}%` }}
                        />
                      );
                    })}
                  </div>

                  {/* Legends beneath the bar */}
                  <div className="flex flex-wrap gap-x-3.5 gap-y-1 text-[10px] font-mono text-[#d0c5b2]/50 pt-2 select-none">
                    {recipes[selectedRecipeIndex].ingredients.map((ing, k) => {
                      const totalSum = recipes[selectedRecipeIndex].ingredients.reduce((sum, i) => sum + i.qty, 0);
                      const percentage = totalSum > 0 ? (ing.qty / totalSum) * 100 : 0;
                      
                      const colors = [
                        'bg-sky-400',
                        'bg-[#e6c364]',
                        'bg-amber-600',
                        'bg-emerald-400',
                        'bg-zinc-500'
                      ];
                      
                      if (percentage <= 0) return null;

                      return (
                        <div key={k} className="flex items-center gap-1.5 font-sans">
                          <span className={`w-1.5 h-1.5 rounded-full ${colors[k % colors.length]}`}></span>
                          <span className="truncate">{ing.name} ({Math.round(percentage)}%)</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Action buttons allowing saving and reverting changes */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={handleDiscardChanges}
                  className="bg-[#1c1b1b] text-[#e5e2e1] hover:bg-zinc-800 border border-[#222] py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 text-center"
                >
                  <Undo2 className="w-4 h-4" />
                  <span>Descartar Mudanças</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveRecipe}
                  className="bg-[#c9a84c] text-black hover:bg-[#ffe08f] py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 shadow-lg shadow-[#c9a84c]/10 text-center"
                >
                  <Check className="w-4 h-4" />
                  <span>Salvar Alterações</span>
                </button>
              </div>

              {/* Active warning segment */}
              <div className="p-4 bg-[#141414] border border-[#ffe08f]/10 rounded-2xl flex gap-3 text-xs leading-relaxed text-[#d0c5b2]/75">
                <AlertOctagon className="w-5 h-5 text-[#e6c364] shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-[#e5e2e1] uppercase font-mono tracking-wide text-[10px]">Alterações Impactam Linha GN-200ML</h5>
                  <p className="mt-1">
                    Alterações nesta receita impactarão imediatamente as ordens de produção em fila para a linha GN-200ML. Certifique-se de que o estoque de polpa de {recipes[selectedRecipeIndex].flavor.toLowerCase()} está atualizado.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* Modal dialog for creating new production orders */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-[999] animate-fade-in">
          <div className="bg-[#141414] border border-[#ffe08f]/20 max-w-md w-full rounded-xl overflow-hidden shadow-2xl p-6 relative">
            <h3 className="text-lg font-bold text-[#e6c364]">Registrar Nova Ordem</h3>
            <p className="text-xs text-[#d0c5b2]/55 mt-1">Abra uma ordem de serviço para extrusão e ensacamento do gelo saborizado.</p>

            <form onSubmit={handleCreateOrder} className="mt-6 space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-[#d0c5b2]/70 font-semibold uppercase">Sabor / Produto</label>
                <select 
                  value={newProduct}
                  onChange={(e) => setNewProduct(e.target.value)}
                  className="bg-[#201f1f] text-xs text-[#e5e2e1] border border-[#222] rounded-lg p-2.5 focus:border-[#e6c364] outline-none"
                >
                  <option value="Gelo Sabor Coco 5kg">Gelo Sabor Coco 5kg</option>
                  <option value="Gelo Morango Silvestre 10kg">Gelo Morango Silvestre 10kg</option>
                  <option value="Gelo Maracujá Tropical 2kg">Gelo Maracujá Tropical 2kg</option>
                  <option value="Gelo Maçã Verde 5kg">Gelo Maçã Verde 5kg</option>
                  <option value="Gelo Sabor Melancia 5kg">Gelo Sabor Melancia 5kg</option>
                </select>
              </div>

              <div className="flex gap-4">
                <button 
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 bg-[#2a2a2a] text-[#e5e2e1] text-xs font-semibold py-2.5 rounded-lg border border-[#353534]"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-[#c9a84c] text-[#1a1c19] text-xs font-semibold py-2.5 rounded-lg font-bold hover:bg-[#ffe08f] transition-all"
                >
                  Confirmar Ordem
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Ingredient Addition Modal */}
      {ingredientModalOpen && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-[9999] animate-fade-in">
          <div className="bg-[#141414] border border-[#e6c364]/25 max-w-sm w-full rounded-2xl overflow-hidden shadow-2xl p-6 relative">
            <h3 className="text-sm font-bold text-[#e6c364] uppercase tracking-wider">Adicionar Ingrediente</h3>
            <p className="text-[11px] text-[#d0c5b2]/55 mt-1">Insira os parâmetros de mistura para registrar um novo insumo na ficha técnica.</p>

            <form onSubmit={handleAddIngredient} className="mt-5 space-y-4 text-xs font-sans">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-[#d0c5b2]/75 font-semibold uppercase tracking-wider">Nome do Ingrediente</label>
                <input 
                  type="text"
                  required
                  placeholder="Ex: Creme / Aroma de Coco"
                  value={newIngName}
                  onChange={(e) => setNewIngName(e.target.value)}
                  className="bg-[#201f1f] text-xs text-[#e5e2e1] border border-[#222] rounded-lg p-2.5 focus:border-[#e6c364] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-[#d0c5b2]/75 font-semibold uppercase tracking-wider">Qtd Inicial</label>
                  <input 
                    type="number"
                    min="0.1"
                    step="0.1"
                    required
                    value={newIngQty}
                    onChange={(e) => setNewIngQty(e.target.value)}
                    className="bg-[#201f1f] text-xs text-[#e5e2e1] border border-[#222] rounded-lg p-2.5 focus:border-[#e6c364] outline-none font-mono"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-[#d0c5b2]/75 font-semibold uppercase tracking-wider">Unidade</label>
                  <select 
                    value={newIngUnit}
                    onChange={(e) => setNewIngUnit(e.target.value)}
                    className="bg-[#201f1f] text-xs text-[#e5e2e1] border border-[#222] rounded-lg p-2.5 focus:border-[#e6c364] outline-none cursor-pointer"
                  >
                    <option value="ml">Mililitros (ml)</option>
                    <option value="g">Gramas (g)</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-[#d0c5b2]/75 font-semibold uppercase tracking-wider">Custo Unitário (R$)</label>
                <input 
                  type="number"
                  min="0.001"
                  step="0.001"
                  required
                  value={newIngCost}
                  onChange={(e) => setNewIngCost(e.target.value)}
                  className="bg-[#201f1f] text-xs text-[#e5e2e1] border border-[#222] rounded-lg p-2.5 focus:border-[#e6c364] outline-none font-mono"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-[#d0c5b2]/75 font-semibold uppercase tracking-wider">Descrição / Função Industrial</label>
                <input 
                  type="text"
                  required
                  placeholder="Ex: Aroma concentrado premium"
                  value={newIngDesc}
                  onChange={(e) => setNewIngDesc(e.target.value)}
                  className="bg-[#201f1f] text-xs text-[#e5e2e1] border border-[#222] rounded-lg p-2.5 focus:border-[#e6c364] outline-none"
                />
              </div>

              <div className="flex gap-3 pt-4 border-t border-[#222]/30 mt-6">
                <button 
                  type="button"
                  onClick={() => setIngredientModalOpen(false)}
                  className="flex-1 bg-[#2a2a2a] text-[#e5e2e1] text-xs font-semibold py-2 rounded-lg border border-[#353534] transition-all hover:bg-[#353534] cursor-pointer"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-[#c9a84c] text-black text-xs font-bold py-2 rounded-lg transition-all hover:bg-[#ffe08f] cursor-pointer"
                >
                  Adicionar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Beautiful Dynamic Golden Toast Alert Overlay */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-[#141414]/95 border border-[#e6c364]/40 px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-3 animate-slide-up z-[9999] max-w-sm">
          <div className="p-1 rounded bg-[#e6c364]/10 text-[#e6c364]">
            <CheckCircle2 className="w-4.5 h-4.5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-white uppercase tracking-wider font-mono">Notificação</p>
            <p className="text-[11px] text-[#d0c5b2]/90 mt-0.5 leading-tight font-medium">{toastMessage}</p>
          </div>
        </div>
      )}
    </div>
  );
}
