import React from 'react';
import { BackupEntry } from '../types';
import { 
  Database, 
  RotateCw, 
  Cloud, 
  CheckCircle, 
  ToggleLeft, 
  ToggleRight, 
  Plus, 
  Filter, 
  Lock,
  ListRestart,
  Activity,
  AlertOctagon,
  RefreshCw
} from 'lucide-react';

interface BackupViewProps {
  backupList: BackupEntry[];
  onTriggerBackup: (entry: BackupEntry) => void;
}

export default function BackupView({ backupList, onTriggerBackup }: BackupViewProps) {
  const [autoBackup, setAutoBackup] = React.useState(true);
  const [backingUp, setBackingUp] = React.useState(false);

  const handleManualBackup = () => {
    setBackingUp(true);
    setTimeout(() => {
      const now = new Date();
      const dateString = now.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }) + `, ${now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
      
      const newBkp: BackupEntry = {
        id: `BKP-${Math.floor(Math.random() * 9000) + 1000}`,
        dateTime: dateString,
        type: 'Manual',
        size: '1.2 GB',
        status: 'Sucesso'
      };
      onTriggerBackup(newBkp);
      setBackingUp(false);
      alert('Backup manual de contingência efetuado com sucesso em ambos endpoints Supabase & S3.');
    }, 1800);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* View header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#222]/30 pb-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#e5e2e1]">Controle de Backups</h2>
          <p className="text-sm text-[#d0c5b2]/75 mt-1">Gerenciamento central de segurança, proteção de dados operacionais e espelhamento em nuvem.</p>
        </div>
        <button 
          onClick={handleManualBackup}
          disabled={backingUp}
          className="bg-[#c9a84c] text-[#1a1c19] hover:bg-[#ffe08f] transition-all font-bold py-2.5 px-5 rounded-lg flex items-center gap-2 active:scale-95 shadow-md shadow-[#c9a84c]/10 text-sm disabled:opacity-50"
        >
          {backingUp ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Sincronizando Clusters...</span>
            </>
          ) : (
            <>
              <Database className="w-4 h-4" />
              <span>Forçar Backup de Emergência</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Active Protection State Banner */}
        <div className="lg:col-span-12 p-6 rounded-xl bg-[#141414] border border-[#e6c364]/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md shadow-[#c9a84c]/5">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-[#c9a84c]/10 border border-[#c9a84c]/30 rounded-full flex items-center justify-center text-[#e6c364]">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#e6c364]">Proteção em Nuvem Ativa</h3>
              <p className="text-xs text-[#d0c5b2]/60 mt-0.5">Integridade do banco de dados auditado via tokens S2S. Backup incremental gerado a cada 6 horas.</p>
            </div>
          </div>
          <span className="text-xs text-[#e6c364] bg-[#c9a84c]/10 border border-[#c9a84c]/20 py-1.5 px-4 rounded-full font-bold uppercase tracking-wider flex items-center gap-1.5 font-mono">
            <span className="w-2 h-2 rounded-full bg-[#e6c364] animate-pulse"></span>
            Sincronizado
          </span>
        </div>

        {/* Schedule settings */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="p-6 bg-[#141414] border border-[#222] rounded-xl flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center pb-3 border-b border-[#222]/30 mb-4">
                <h4 className="font-bold text-xs text-[#e5e2e1] uppercase tracking-wider flex items-center gap-2">
                  ⚙️ Parâmetros de Rotina
                </h4>
                <button onClick={() => setAutoBackup(!autoBackup)}>
                  {autoBackup ? (
                    <ToggleRight className="w-7 h-7 text-[#e6c364]" />
                  ) : (
                    <ToggleLeft className="w-7 h-7 text-[#d0c5b2]/40" />
                  )}
                </button>
              </div>
              <p className="text-xs text-[#d0c5b2]/60 leading-normal">
                Realiza backups cíclicos automáticos das tabelas de DRE, faturamento comercial, logs de logística e cadastro de usuários sem impactar o OEE de pontualidade.
              </p>
            </div>

            <div className="border-t border-[#222222]/20 pt-4 mt-6 text-xs text-[#d0c5b2]/70 space-y-2 font-mono">
              <div className="flex justify-between"><span>Intervalo:</span><span className="font-semibold text-[#e5e2e1]">A cada 6 Horas</span></div>
              <div className="flex justify-between"><span>Retenção Residual:</span><span className="font-semibold text-[#e5e2e1]">30 Dias Correntes</span></div>
            </div>
          </div>

          {/* Sinks and clusters status */}
          <div className="p-6 bg-[#141414] border border-[#222222] rounded-xl">
            <h3 className="font-bold text-xs text-[#e5e2e1] uppercase tracking-wider mb-6 flex items-center gap-2">
              ☁️ Clusters de Espelhamento Externo
            </h3>

            <div className="space-y-4">
              <div className="p-3.5 bg-[#1c1b1b] border border-[#222222]/60 rounded-lg flex justify-between items-center text-xs">
                <div className="flex gap-3 items-center">
                  <div className="w-8 h-8 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    <Database className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#e5e2e1]">Supabase PostgreSQL</h5>
                    <span className="text-[10px] text-[#d0c5b2]/50 font-mono">Sincronizado</span>
                  </div>
                </div>
                <CheckCircle className="w-4 h-4 text-emerald-400" />
              </div>

              <div className="p-3.5 bg-[#1c1b1b] border border-[#222222]/60 rounded-lg flex justify-between items-center text-xs">
                <div className="flex gap-3 items-center">
                  <div className="w-8 h-8 rounded bg-[#c9a84c]/10 flex items-center justify-center text-[#e6c364]">
                    <Cloud className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#e5e2e1]">AWS S3 Storage</h5>
                    <span className="text-[10px] text-[#d0c5b2]/50 font-mono">Dump Incremental...</span>
                  </div>
                </div>
                {backingUp ? (
                  <RotateCw className="w-4 h-4 text-[#e6c364] animate-spin" />
                ) : (
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Datatable list of backup history */}
        <div className="lg:col-span-8 bg-[#141414] border border-[#222222] rounded-xl overflow-hidden shadow-md">
          <div className="p-5 border-b border-[#222222]/20 flex justify-between items-center bg-[#1c1b1b]">
            <h3 className="font-bold text-sm text-[#e5e2e1] uppercase tracking-wider flex items-center gap-2">
              ⏳ Histórico de Versionamentos e Restauros
            </h3>
            <Filter className="w-4 h-4 text-[#d0c5b2]/45 cursor-pointer" />
          </div>

          <div className="overflow-x-auto text-xs font-mono">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0e0e0e]/50 text-xs font-semibold text-[#d0c5b2]/70 uppercase tracking-wider border-b border-[#222]/30">
                  <th className="p-4 pl-6">DATA &amp; HORA</th>
                  <th className="p-4">TIPO</th>
                  <th className="p-4 text-center">TAMANHO</th>
                  <th className="p-4 text-center">STATUS</th>
                  <th className="p-4 pr-6 text-right">AÇÕES</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#222222]/30">
                {backupList.map((bkp) => (
                  <tr key={bkp.id} className="hover:bg-[#1a1c19]/30 transition-all text-xs font-mono text-[11px]">
                    <td className="p-4 pl-6 text-[#e5e2e1] font-semibold">{bkp.dateTime}</td>
                    <td className="p-4 text-[#d0c5b2]">{bkp.type}</td>
                    <td className="p-4 text-center text-[#d0c5b2]">{bkp.size}</td>
                    <td className="p-4 text-center">
                      <span className={`inline-block px-2.5 py-0.5 rounded text-[9px] font-bold border ${
                        bkp.status === 'Sucesso' 
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : 'bg-rose-500/15 text-rose-400 border-rose-500/15 font-bold uppercase'
                      }`}>
                        {bkp.status}
                      </span>
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <button 
                        onClick={() => alert(`Iniciando restauração do snapshot: ${bkp.id}.`)}
                        className="text-xs text-[#e6c364] border border-[#c9a84c]/20 hover:bg-[#c9a84c]/10 py-1 px-3.5 rounded font-bold"
                      >
                        Restaurar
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
