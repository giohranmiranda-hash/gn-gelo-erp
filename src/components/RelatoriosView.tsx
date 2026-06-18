import React from 'react';
import { 
  FileText, 
  Calendar, 
  Clock, 
  Download, 
  Layers, 
  Plus, 
  CheckCircle,
  FileMinus
} from 'lucide-react';

export default function RelatoriosView() {
  const [filterPeriod, setFilterPeriod] = React.useState('Últimos 7 dias');

  const history = [
    { name: 'relatorio_vendas_outubro.pdf', type: 'Vendas', date: 'Hoje, 14:32', user: 'Gestor Industrial' },
    { name: 'export_estoque_matriz_2410.csv', type: 'Estoque', date: 'Hoje, 09:15', user: 'Sistema (Agendado)' },
    { name: 'oee_maquinas_semana40.pdf', type: 'Produção', date: 'Ontem, 18:00', user: 'Eng. Processos' },
    { name: 'dre_consolidado_q3.csv', type: 'Financeiro', date: '22/10/2023, 11:20', user: 'Dir. Financeira' }
  ];

  const handleDownload = (name: string) => {
    alert(`Baixando arquivo: ${name}`);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Upper action header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#e5e2e1]">Relatórios Exportáveis</h2>
          <p className="text-sm text-[#d0c5b2]/75 mt-1">Acesse, visualize e faça o download de planilhas consolidadas e relatórios industriais.</p>
        </div>
        <div>
          <select 
            value={filterPeriod}
            onChange={(e) => setFilterPeriod(e.target.value)}
            className="bg-[#141414] text-xs text-[#e5e2e1] border border-[#222] rounded-lg p-2.5 focus:border-[#e6c364] outline-none cursor-pointer"
          >
            <option>Últimos 7 dias</option>
            <option>Este Mês</option>
            <option>Mês Passado</option>
            <option>Ano Completo (2023)</option>
          </select>
        </div>
      </div>

      {/* Main card grid of report templates */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1: Vendas */}
        <div className="p-6 bg-[#141414] border border-[#222] rounded-xl flex flex-col justify-between h-48 hover:border-[#e6c364]/30 transition-all">
          <div>
            <div className="p-2.5 rounded-lg bg-[#e6c364]/10 text-[#e6c364] w-fit">
              <Layers className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-[#e5e2e1] mt-4">Comercial &amp; Vendas</h4>
            <p className="text-[11px] text-[#d0c5b2]/60 mt-1">Faturamento detalhado, ticket médio por sabor, metas do período.</p>
          </div>
          <button 
            onClick={() => handleDownload('relatorio_vendas.pdf')}
            className="text-xs text-[#e6c364] font-semibold hover:underline flex items-center gap-1 mt-4"
          >
            <Download className="w-3.5 h-3.5" /> Exporte em PDF / CSV
          </button>
        </div>

        {/* Card 2: Produção */}
        <div className="p-6 bg-[#141414] border border-[#222] rounded-xl flex flex-col justify-between h-48 hover:border-[#e6c364]/30 transition-all">
          <div>
            <div className="p-2.5 rounded-lg bg-[#e6c364]/10 text-[#e6c364] w-fit">
              <FileText className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-[#e5e2e1] mt-4">Eficiência Industrial</h4>
            <p className="text-[11px] text-[#d0c5b2]/60 mt-1">Indicadores OEE de maquinário, perdas parciais e consumo.</p>
          </div>
          <button 
            onClick={() => handleDownload('oee_maquinas.pdf')}
            className="text-xs text-[#e6c364] font-semibold hover:underline flex items-center gap-1 mt-4"
          >
            <Download className="w-3.5 h-3.5" /> Exporte em PDF / CSV
          </button>
        </div>

        {/* Card 3: Estoque */}
        <div className="p-6 bg-[#141414] border border-[#222] rounded-xl flex flex-col justify-between h-48 hover:border-[#e6c364]/30 transition-all">
          <div>
            <div className="p-2.5 rounded-lg bg-[#e6c364]/10 text-[#e6c364] w-fit">
              <FileMinus className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-[#e5e2e1] mt-4">Estoque &amp; Insumos</h4>
            <p className="text-[11px] text-[#d0c5b2]/60 mt-1">Giro de embalagens, lotes de polpa e posição de câmaras frias.</p>
          </div>
          <button 
            onClick={() => handleDownload('giro_estoque.csv')}
            className="text-xs text-[#e6c364] font-semibold hover:underline flex items-center gap-1.5 mt-4"
          >
            <Download className="w-3.5 h-3.5" /> Exporte em CSV
          </button>
        </div>

        {/* Card 4: Financeiro */}
        <div className="p-6 bg-[#141414] border border-[#222222]/60 rounded-xl flex flex-col justify-between hover:border-[#e6c364]/50 transition-all">
          <div className="flex justify-between items-start">
            <div className="p-2.5 rounded-lg bg-[#c9a84c]/20 text-[#e6c364]">
              <FileText className="w-5 h-5" />
            </div>
            <span className="text-[9px] bg-red-500/10 text-rose-400 font-bold px-1.5 py-0.5 rounded tracking-wide border border-rose-500/15">DRE</span>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[#e5e2e1] mt-4">Financeiro &amp; Caixa</h4>
            <p className="text-xs text-[#d0c5b2]/60 mt-1">Balanço patrimonial consolidado, fluxo de caixa real contra previsto.</p>
          </div>

          <button 
            onClick={() => handleDownload('dre_patrimonial_consolidado.pdf')}
            className="text-xs text-[#e6c364] font-bold hover:underline flex items-center gap-1.5 mt-4 border-t border-[#222]/15 pt-3"
          >
            <Download className="w-3.5 h-3.5" /> Baixar DRE Gerencial
          </button>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recurrent scheduled exports overview list */}
        <div className="p-5 bg-[#141414] rounded-xl border border-[#222] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[#222]/20 mb-4">
              <h3 className="font-bold text-xs text-[#e5e2e1] uppercase tracking-wider flex items-center gap-2">
                ⏰ Agendas de Exportação
              </h3>
              <Plus className="w-4 h-4 text-[#e6c364] cursor-pointer" />
            </div>

            <div className="space-y-4 text-xs font-mono">
              <div className="p-3 bg-[#1c1b1b] border border-[#222] rounded-lg">
                <div className="flex justify-between font-bold text-[#e5e2e1]">
                  <span>Fechamento de Caixa</span>
                  <span className="text-emerald-400">Ativo</span>
                </div>
                <p className="text-[10px] text-[#d0c5b2]/50 mt-1 font-sans">Disparo de PDF fiscal diário às 18:00 para os e-mails dos diretores.</p>
              </div>

              <div className="p-3 bg-[#1c1b1b] border border-[#222] rounded-lg">
                <div className="flex justify-between font-bold text-[#e5e2e1]">
                  <span>DRE Mensal Consolidado</span>
                  <span className="text-emerald-400">Ativo</span>
                </div>
                <p className="text-[10px] text-[#d0c5b2]/50 mt-1 font-sans">Disparo automático em XLS no primeiro dia útil de cada competência comercial.</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-[#222222]/20 pt-4 mt-6 text-[10px] text-[#d0c5b2]/50 text-center font-mono">
            Configurado via Painel de Configurações
          </div>
        </div>

        {/* Complete export history logger table */}
        <div className="lg:col-span-2 bg-[#141414] border border-[#222] rounded-xl overflow-hidden shadow-md">
          <div className="p-5 border-b border-[#222222]/20 bg-[#1c1b1b]">
            <h3 className="font-bold text-sm text-[#e5e2e1] uppercase tracking-wider">
              📝 Histórico de Downloads Realizados
            </h3>
          </div>

          <div className="overflow-x-auto text-xs font-mono">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0e0e0e]/50 text-xs font-semibold text-[#d0c5b2]/70 uppercase tracking-wider border-b border-[#222]/30">
                  <th className="p-4 pl-6">NOME DO ARQUIVO</th>
                  <th className="p-4 text-center">CATEGORIA</th>
                  <th className="p-4 text-center">DATA &amp; HORA</th>
                  <th className="p-4 text-center text-[#d0c5b2]/50">SOLICITADO POR</th>
                  <th className="p-4 pr-6 text-right">AÇÕES</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#222222]/30">
                {history.map((log, idx) => (
                  <tr key={idx} className="hover:bg-[#1a1c19]/30 transition-all font-mono text-[11px]">
                    <td className="p-4 pl-6 text-[#e5e2e1] font-semibold">{log.name}</td>
                    <td className="p-4 text-center text-[#e6c364]">{log.type}</td>
                    <td className="p-4 text-center text-[#d0c5b2]">{log.date}</td>
                    <td className="p-4 text-center text-[#d0c5b2]/60 font-sans">{log.user}</td>
                    <td className="p-4 pr-6 text-right">
                      <button 
                        onClick={() => handleDownload(log.name)}
                        className="text-xs text-[#e6c364] border border-[#c9a84c]/20 hover:bg-[#c9a84c]/10 py-1 px-3.5 rounded font-bold"
                      >
                        Baixar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
