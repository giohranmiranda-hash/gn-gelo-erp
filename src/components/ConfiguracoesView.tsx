import React from 'react';
import { UserEntry } from '../types';
import { 
  Building2, 
  ToggleLeft, 
  ToggleRight, 
  Users, 
  Settings, 
  Save, 
  Lock, 
  UserPlus, 
  Mail, 
  MessageSquareCode, 
  Smartphone,
  CheckCircle,
  Eye,
  Camera,
  Trash
} from 'lucide-react';

interface ConfiguracoesViewProps {
  users: UserEntry[];
  onAddUser: (u: UserEntry) => void;
  onDeleteUser: (id: string) => void;
  onUpdateCompany: (name: string, cnpj: string, addr: string) => void;
  companyName: string;
  cnpjLabel: string;
  addressLabel: string;
}

export default function ConfiguracoesView({
  users,
  onAddUser,
  onDeleteUser,
  onUpdateCompany,
  companyName,
  cnpjLabel,
  addressLabel
}: ConfiguracoesViewProps) {
  const [name, setName] = React.useState(companyName);
  const [cnpj, setCnpj] = React.useState(cnpjLabel);
  const [addr, setAddr] = React.useState(addressLabel);

  const [emailToggle, setEmailToggle] = React.useState(true);
  const [wppToggle, setWppToggle] = React.useState(true);
  const [pushToggle, setPushToggle] = React.useState(false);

  const [modalOpen, setModalOpen] = React.useState(false);
  const [uName, setUName] = React.useState('');
  const [uEmail, setUEmail] = React.useState('');
  const [uDept, setUDept] = React.useState('Produção');
  const [uRole, setURole] = React.useState('Gerente');

  const handleCompanySave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCompany(name, cnpj, addr);
    alert('Configurações do perfil corporativo atualizadas com sucesso!');
  };

  const handleAddUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(!uName || !uEmail) return;
    const newUser: UserEntry = {
      id: `${users.length + 1}`,
      name: uName,
      email: uEmail,
      dept: uDept,
      role: uRole,
      status: 'Ativo'
    };
    onAddUser(newUser);
    setUName('');
    setUEmail('');
    setModalOpen(false);
    alert(`Usuário ${uName} cadastrado com sucesso!`);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* View Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#e5e2e1]">Configurações Operacionais</h2>
          <p className="text-sm text-[#d0c5b2]/75 mt-1">Configure parâmetros corporativos fiscais, notificações inteligentes e controle acessos de equipe.</p>
        </div>
        <button 
          onClick={handleCompanySave}
          className="bg-[#c9a84c] text-[#1a1c19] hover:bg-[#ffe08f] transition-all font-bold py-2.5 px-6 rounded-lg flex items-center gap-2 active:scale-95 shadow-md shadow-[#c9a84c]/10 text-sm"
        >
          <Save className="w-4 h-4" />
          <span>Salvar Alterações</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Company profile editor card */}
        <section className="lg:col-span-8 p-6 bg-[#141414] border border-[#222222] rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 pb-3 border-b border-[#222]/30 mb-6">
              <Building2 className="w-5 h-5 text-[#e6c364]" />
              <h3 className="font-bold text-sm text-[#e5e2e1] uppercase tracking-wider">Perfil da Empresa</h3>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
              {/* Logo placeholder */}
              <div className="flex-shrink-0 flex flex-col items-center gap-2">
                <div className="w-24 h-24 rounded-lg bg-[#201f1f] border border-[#222]/60 overflow-hidden relative group cursor-pointer">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAY3-bvHtGB8leEOi1niRn6n_reEgJ2e6pk1wMlqR5XdQKEeJ4TbiUvh3q_GuW2OD2MLSnQ07im0ucevYHncFhftr6bSJjQPXdvKGSIVW25_mNLFdOFFKrfqgPWlRJggzbg3kWUt8Gdr9yl5enAQ12SLzlTInKUkYdT4DD5Qj5wvQ_r-0td5TL4Zb3njU7dc-CL0nX4DpPycAN4VGyB3mAxpG8HaHlnloZWtrKhLzrCGA4TkPgez8bHIUMJMauPn7k0UF9XIvjEWg" 
                    alt="Logo GN Gelo" 
                    className="w-full h-full object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="w-5 h-5 text-white" />
                  </div>
                </div>
                <button type="button" className="text-[11px] text-[#e6c364] hover:underline cursor-pointer" onClick={() => alert('Para mudar o logo, faça upload do novo arquivo.')}>Alterar Logo</button>
              </div>

              {/* Form entries */}
              <form onSubmit={handleCompanySave} className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-[#d0c5b2]/60 uppercase tracking-widest font-semibold">Razão Social</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-[#201f1f] text-xs text-[#e5e2e1] border border-[#222222] rounded-lg p-2.5 focus:border-[#e6c364] outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-[#d0c5b2]/60 uppercase tracking-widest font-semibold">CNPJ Institucional</label>
                  <input 
                    type="text" 
                    value={cnpj}
                    onChange={(e) => setCnpj(e.target.value)}
                    className="bg-[#201f1f] text-xs text-[#e5e2e1] border border-[#222222] rounded-lg p-2.5 focus:border-[#e6c364] outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1 md:col-span-2">
                  <label className="text-[10px] text-[#d0c5b2]/60 uppercase tracking-widest font-semibold">Endereço Principal / Sede</label>
                  <input 
                    type="text" 
                    value={addr}
                    onChange={(e) => setAddr(e.target.value)}
                    className="bg-[#201f1f] text-xs text-[#e5e2e1] border border-[#222222] rounded-lg p-2.5 focus:border-[#e6c364] outline-none"
                  />
                </div>
              </form>
            </div>
          </div>

          <p className="text-[10px] text-[#d0c5b2]/40 font-mono mt-6 pt-3 border-t border-[#222]/10 text-right">
            Faturamento tributado no regime optante do Simples Industrial Integrado.
          </p>
        </section>

        {/* Notifications toggle settings */}
        <section className="lg:col-span-4 p-6 bg-[#141414] border border-[#222] rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 pb-3 border-b border-[#222]/30 mb-6">
              <Settings className="w-5 h-5 text-[#e6c364]" />
              <h3 className="font-bold text-sm text-[#e5e2e1] uppercase tracking-wider">Notificações ERP</h3>
            </div>

            <div className="space-y-6">
              {/* E-mail */}
              <div className="flex justify-between items-center">
                <div className="flex gap-3 items-center">
                  <Mail className="w-4 h-4 text-[#d0c5b2]" />
                  <div>
                    <h4 className="text-xs font-bold text-[#e5e2e1]">E-mail</h4>
                    <span className="text-[10px] text-[#d0c5b2]/60">Relatórios semanais de moinho</span>
                  </div>
                </div>
                <button onClick={() => setEmailToggle(!emailToggle)}>
                  {emailToggle ? (
                    <ToggleRight className="w-7 h-7 text-[#e6c364]" />
                  ) : (
                    <ToggleLeft className="w-7 h-7 text-[#d0c5b2]/40" />
                  )}
                </button>
              </div>

              {/* WhatsApp */}
              <div className="flex justify-between items-center">
                <div className="flex gap-3 items-center">
                  <MessageSquareCode className="w-4 h-4 text-[#d0c5b2]" />
                  <div>
                    <h4 className="text-xs font-bold text-[#e5e2e1]">WhatsApp</h4>
                    <span className="text-[10px] text-[#d0c5b2]/60">Alertas de expedição e logística</span>
                  </div>
                </div>
                <button onClick={() => setWppToggle(!wppToggle)}>
                  {wppToggle ? (
                    <ToggleRight className="w-7 h-7 text-[#e6c364]" />
                  ) : (
                    <ToggleLeft className="w-7 h-7 text-[#d0c5b2]/40" />
                  )}
                </button>
              </div>

              {/* Push Mobile */}
              <div className="flex justify-between items-center">
                <div className="flex gap-3 items-center">
                  <Smartphone className="w-4 h-4 text-[#d0c5b2]" />
                  <div>
                    <h4 className="text-xs font-bold text-[#e5e2e1]">Push Mobile</h4>
                    <span className="text-[10px] text-[#d0c5b2]/60">Alertas de paradas térmicas</span>
                  </div>
                </div>
                <button onClick={() => setPushToggle(!pushToggle)}>
                  {pushToggle ? (
                    <ToggleRight className="w-7 h-7 text-[#e6c364]" />
                  ) : (
                    <ToggleLeft className="w-7 h-7 text-[#d0c5b2]/40" />
                  )}
                </button>
              </div>

            </div>
          </div>

          <div className="border-t border-[#222]/10 pt-4 mt-6 flex justify-between text-[10px] text-[#d0c5b2]/50 font-mono">
            <span>Sincronização Ativa</span>
            <span>AWS / Twilio</span>
          </div>
        </section>

      </div>

      {/* User administration list database */}
      <section className="bg-[#141414] border border-[#222222] rounded-xl overflow-hidden shadow-md">
        <div className="p-5 border-b border-[#222222]/20 flex justify-between items-center bg-[#1c1b1b]">
          <h3 className="font-bold text-sm text-[#e5e2e1] uppercase tracking-wider flex items-center gap-2">
            👤 Controle de Permissões de Acesso
          </h3>
          <button 
            type="button" 
            onClick={() => setModalOpen(true)}
            className="text-xs font-extrabold text-[#e6c364] flex items-center gap-1 hover:underline bg-[#c9a84c]/10 border border-[#c9a84c]/20 py-2 px-4 rounded"
          >
            <UserPlus className="w-3.5 h-3.5" /> Adicionar Novo Integrante
          </button>
        </div>

        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0e0e0e]/50 text-xs font-semibold text-[#d0c5b2]/70 uppercase tracking-wider border-b border-[#222]/30">
                <th className="p-4 pl-6">NOME / EMAIL</th>
                <th className="p-4">DEPARTAMENTO</th>
                <th className="p-4 text-center">NÍVEL DE PERMISSÃO</th>
                <th className="p-4 text-center">STATUS</th>
                <th className="p-4 pr-6 text-right">EXCLUIR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#222222]/30">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-[#1a1c19]/30 transition-all">
                  <td className="p-4 pl-6">
                    <div>
                      <p className="text-xs font-bold text-[#e5e2e1]">{user.name}</p>
                      <p className="text-[10px] text-[#d0c5b2]/50 mt-0.5">{user.email}</p>
                    </div>
                  </td>
                  <td className="p-4 text-[#d0c5b2]">{user.dept}</td>
                  <td className="p-4 text-center">
                    <span className="bg-[#2a2a29] text-[#e6c364] border border-[#ffe08f]/10 text-[10px] font-bold py-1 px-2.5 rounded-full uppercase">
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${
                      user.status === 'Ativo' ? 'text-[#e6c364]' : 'text-zinc-500'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'Ativo' ? 'bg-[#e6c364]' : 'bg-zinc-600'}`}></span>
                      {user.status}
                    </span>
                  </td>
                  <td className="p-4 pr-6 text-right">
                    <button 
                      onClick={() => onDeleteUser(user.id)}
                      className="p-1.5 rounded hover:bg-rose-500/10 text-rose-400/75 hover:text-rose-400 transition-colors cursor-pointer"
                      title="Bloquear Acesso"
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Modal dialog for creating new operations user */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-[999] animate-fade-in">
          <div className="bg-[#141414] border border-[#ffe08f]/20 max-w-sm w-full rounded-xl overflow-hidden shadow-2xl p-6 relative">
            <h3 className="text-lg font-bold text-[#e6c364]">Adicionar Integrante</h3>
            <p className="text-xs text-[#d0c5b2]/55 mt-1">Insira os credenciais do funcionário da planta comercial para chaveamento de acessos.</p>

            <form onSubmit={handleAddUserSubmit} className="mt-6 space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-[#d0c5b2]/70 font-semibold uppercase">Nome Completo</label>
                <input 
                  type="text"
                  required
                  value={uName}
                  onChange={(e) => setUName(e.target.value)}
                  className="bg-[#201f1f] text-xs text-[#e5e2e1] border border-[#222] rounded-lg p-2.5 focus:border-[#e6c364] outline-none"
                  placeholder="Ex: João da Silva"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-[#d0c5b2]/70 font-semibold uppercase">E-mail Corporativo</label>
                <input 
                  type="email"
                  required
                  value={uEmail}
                  onChange={(e) => setUEmail(e.target.value)}
                  className="bg-[#201f1f] text-xs text-[#e5e2e1] border border-[#222] rounded-lg p-2.5 focus:border-[#e6c364] outline-none"
                  placeholder="Ex: joao@gngelo.com.br"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-[#d0c5b2]/70 font-semibold uppercase">Departamento</label>
                  <select 
                    value={uDept}
                    onChange={(e) => setUDept(e.target.value)}
                    className="bg-[#201f1f] text-xs text-[#e5e2e1] border border-[#222] rounded-lg p-2.5 focus:border-[#e6c364] outline-none"
                  >
                    <option value="Produção">Produção</option>
                    <option value="Financeiro">Financeiro</option>
                    <option value="Logística">Logística</option>
                    <option value="Suporte">Suporte</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-[#d0c5b2]/70 font-semibold uppercase">Cargo / Função</label>
                  <select 
                    value={uRole}
                    onChange={(e) => setURole(e.target.value)}
                    className="bg-[#201f1f] text-xs text-[#e5e2e1] border border-[#222] rounded-lg p-2.5 focus:border-[#e6c364] outline-none"
                  >
                    <option value="Gerente">Gerente</option>
                    <option value="Analista">Analista</option>
                    <option value="Operador">Operador</option>
                    <option value="Engenheiro">Engenheiro</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-4 mt-6">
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
                  Cadastrar Usuário
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
