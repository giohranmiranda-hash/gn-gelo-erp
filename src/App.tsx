import React from 'react';
import Layout from './components/Layout';
import DashboardView from './components/DashboardView';
import ProducaoView from './components/ProducaoView';
import LogisticaView from './components/LogisticaView';
import VendasView from './components/VendasView';
import FinanceiroView from './components/FinanceiroView';
import RelatoriosView from './components/RelatoriosView';
import ConfiguracoesView from './components/ConfiguracoesView';
import BackupView from './components/BackupView';
import IAView from './components/IAView';

import { 
  ProductionOrder, 
  ProductionBatch, 
  DeliveryOrder, 
  Transaction, 
  UserEntry, 
  BackupEntry, 
  ChatMessage 
} from './types';

export default function App() {
  // Navigation State
  const [currentView, setCurrentView] = React.useState<string>('dashboard');

  // Corporate Profile States
  const [companyName, setCompanyName] = React.useState('Gelo Norte Indústria Ltda');
  const [cnpjLabel, setCnpjLabel] = React.useState('12.345.678/0001-90');
  const [addressLabel, setAddressLabel] = React.useState('Av. das Indústrias, 1500 - Distrito Industrial');

  // 1. Production Orders (Prefilled from HTML specs)
  const [orders, setOrders] = React.useState<ProductionOrder[]>([
    { id: '#OP-1042', product: 'Gelo de Coco', qty: '1.200 un', client: 'Quiosque Copa', status: 'Em Produção', priority: 'ALTA' },
    { id: '#OP-1041', product: 'Gelo Maçã Verde', qty: '800 un', client: 'Posto Shell', status: 'Iniciado', priority: 'MÉDIA' },
    { id: '#OP-1040', product: 'Gelo Melancia', qty: '2.500 un', client: 'Distribuidora VIP', status: 'Concluído', priority: 'ALTA' }
  ]);

  // 2. Machine Batches (Prefilled from HTML specs)
  const [batches, setBatches] = React.useState<ProductionBatch[]>([
    { id: '992', flavor: 'Coco', type: 'Cubo 5kg', qty: '1.200 un', status: 'Resfriamento Alpha' },
    { id: '993', flavor: 'Morango', type: 'Cubo 5kg', qty: '800 un', status: 'Moinho Beta' },
    { id: '994', flavor: 'Maracujá', type: 'Escama 20kg', qty: '3.000 un', status: 'Aguardando Silo' }
  ]);

  // 3. Logistics & Deliveries (Prefilled from HTML specs)
  const [deliveries, setDeliveries] = React.useState<DeliveryOrder[]>([
    { 
      id: '#ORD-8942', 
      client: 'Bar do Zé', 
      route: 'Z. Sul / Rota A', 
      eta: '14:30', 
      status: 'Em Rota',
      products: [
        { name: 'Gelo de Coco', qty: 45 },
        { name: 'Gelo Puro', qty: 20 }
      ]
    },
    { 
      id: '#ORD-8943', 
      client: 'Restaurante Sabor', 
      route: 'Z. Oeste / Rota B', 
      eta: '15:15', 
      status: 'Pendente',
      products: [
        { name: 'Gelo Puro', qty: 120 },
        { name: 'Gelo Maracujá', qty: 30 }
      ]
    },
    { 
      id: '#ORD-8945', 
      client: 'Mercado Central', 
      route: 'Z. Norte / Rota C', 
      eta: '11:00', 
      status: 'Concluído',
      products: [
        { name: 'Gelo Melancia', qty: 150 }
      ]
    },
    { 
      id: '#ORD-8946', 
      client: 'Distribuidora Litoral', 
      route: 'Baixada / Rota D', 
      eta: '16:00', 
      status: 'Aguardando Carga',
      products: [
        { name: 'Gelo de Coco', qty: 250 },
        { name: 'Gelo Morango', qty: 85 },
        { name: 'Gelo Puro', qty: 100 }
      ]
    }
  ]);

  // 4. Ledger Ledger ledger (Prefilled to match ~ R$ 142.850 net balance!)
  const [transactions, setTransactions] = React.useState<Transaction[]>([
    { id: 'TX-1001', description: 'Faturamento Quiosque do Mar', type: 'income', amount: 15200, date: 'Ontem', category: 'Comercial', dueDate: 'Imediato', status: 'PAGO' },
    { id: 'TX-1002', description: 'Duplicata Fornecedor Ambalagens S/A', type: 'expense', amount: 4800, date: 'Ontem', category: 'Operação', dueDate: 'Hoje', status: 'PAGO' },
    { id: 'TX-1003', description: 'Adiantamento Cliente Posto Ipiranga', type: 'income', amount: 12850, date: 'Anteontem', category: 'Comercial', dueDate: 'Imediato', status: 'PAGO' },
    { id: 'TX-1004', description: 'Fatura de Energia Elétrica Enel', type: 'expense', amount: 3200, date: '15/10/2023', category: 'Fixo', dueDate: '25/10', status: 'PAGO' },
    { id: 'TX-1005', description: 'Sabor Real Faturamento Quinzenal', type: 'income', amount: 9400, date: '12/10/2023', category: 'Comercial', dueDate: 'Hoje', status: 'PAGO' }
  ]);

  // 5. User permissions (Prefilled from settings mock definitions)
  const [users, setUsers] = React.useState<UserEntry[]>([
    { id: '1', name: 'João Silva', email: 'joao.silva@gngelo.com.br', dept: 'Produção', role: 'Gerente', status: 'Ativo' },
    { id: '2', name: 'Maria Rocha', email: 'maria.rocha@gngelo.com.br', dept: 'Financeiro', role: 'Analista', status: 'Ativo' },
    { id: '3', name: 'Carlos Pereira', email: 'carlos.pereira@gngelo.com.br', dept: 'Logística', role: 'Operador', status: 'Inativo' }
  ]);

  // 6. System Backup Histories
  const [backupList, setBackupList] = React.useState<BackupEntry[]>([
    { id: 'BKP-8842', dateTime: '18 Out 2023, 12:00', type: 'Automático', size: '1.2 GB', status: 'Sucesso' },
    { id: 'BKP-8841', dateTime: '17 Out 2023, 12:00', type: 'Automático', size: '1.18 GB', status: 'Sucesso' },
    { id: 'BKP-8840', dateTime: '16 Out 2023, 12:00', type: 'Automático', size: '1.15 GB', status: 'Sucesso' }
  ]);

  // 7. Interactive chatbot support log (Preloaded with the welcoming prompt from documents)
  const [chatMessages, setChatMessages] = React.useState<ChatMessage[]>([
    { 
      id: '1', 
      sender: 'ai', 
      text: 'Olá Roberto, analisei os dados financeiros. Temos saldo positivo para cobrir os insumos necessários. Recomendo processar o pagamento do Polietileno agora para evitar atrasos na linha de ensaque.' 
    }
  ]);

  // Balance summation logic from transactions
  const baseSaldo = 113400; // base calibration index
  const transactionsDiff = transactions.reduce((acc, current) => {
    return current.type === 'income' ? acc + current.amount : acc - current.amount;
  }, 0);
  const saldoFinanceiro = baseSaldo + transactionsDiff;

  // Handlers
  const addOrder = (o: ProductionOrder) => setOrders([o, ...orders]);
  
  const updateOrderStatus = (id: string, status: 'Iniciado' | 'Em Produção' | 'Concluído') => {
    setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
  };
  
  const deleteOrder = (id: string) => {
    setOrders(orders.filter(o => o.id !== id));
  };

  const addBatch = (b: ProductionBatch) => setBatches([b, ...batches]);

  const addDelivery = (d: DeliveryOrder) => setDeliveries([d, ...deliveries]);
  const deleteDelivery = (id: string) => setDeliveries(deliveries.filter(d => d.id !== id));

  const addTransaction = (t: Transaction) => setTransactions([t, ...transactions]);
  const deleteTransaction = (id: string) => setTransactions(transactions.filter(t => t.id !== id));

  const addUser = (u: UserEntry) => setUsers([u, ...users]);
  const deleteUser = (id: string) => setUsers(users.filter(u => u.id !== id));

  const addBackup = (bkp: BackupEntry) => setBackupList([bkp, ...backupList]);

  // Dynamic replies AI indexing
  const handleSendMessage = (text: string) => {
    const userMsg: ChatMessage = {
      id: `${chatMessages.length + 1}`,
      sender: 'user',
      text
    };
    
    setChatMessages(prev => [...prev, userMsg]);

    // AI responsive simulation
    setTimeout(() => {
      let responseText = "Olá, Roberto. Sou o assistente operacional do GN Gelo ERP. Nossos sensores industriais mostram que a câmara de resfriamento está operando nominalmente. Em relação à sua mensagem, posso lhe auxiliar gerando relatórios consolidados em PDF ou agendando novas ordens de produção.";
      const lowerText = text.toLowerCase();

      if (lowerText.includes('impacto') || lowerText.includes('adiar')) {
        responseText = "Adiar a carga de insumos por 2 dias reduziria a eficiência global da fábrica para 72% devido ao esgotamento de saco plástico na linha 02. O custo de oportunidade em vendas reprimidas é estimado em R$ 12.000.";
      } else if (lowerText.includes('fluxo') || lowerText.includes('caixa') || lowerText.includes('amanhã')) {
        responseText = "Análise concluída: seu fluxo de caixa para amanhã está excelente, contando com saldo líquido integrado de R$ 142.850,00 livres sob o livro-caixa. Nenhuma duplicata está em risco de atraso.";
      } else if (lowerText.includes('otimização') || lowerText.includes('energia') || lowerText.includes('tarifa')) {
        responseText = "Recomendo antecipar a produção das 14h para as 10h da manhã de hoje para aproveitar a tarifa verde. Isso economizaria aproximadamente R$ 1.250 em consumo energético do compressor Alpha.";
      }

      const botMsg: ChatMessage = {
        id: `${chatMessages.length + 2}`,
        sender: 'ai',
        text: responseText
      };
      setChatMessages(prev => [...prev, botMsg]);
    }, 1000);
  };

  const handleUpdateCompany = (name: string, cnpj: string, addr: string) => {
    setCompanyName(name);
    setCnpjLabel(cnpj);
    setAddressLabel(addr);
  };

  // Switcher mapping
  const renderContentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView onNavigate={setCurrentView} inventoryCount={18250} />;
      case 'producao':
        return (
          <ProducaoView 
            orders={orders} 
            addOrder={addOrder} 
            deleteOrder={deleteOrder}
            updateOrderStatus={updateOrderStatus} 
            batches={batches} 
          />
        );
      case 'logistica':
        return (
          <LogisticaView 
            deliveries={deliveries} 
            addDelivery={addDelivery} 
            deleteDelivery={deleteDelivery} 
          />
        );
      case 'vendas':
        return <VendasView onSendMessage={handleSendMessage} onNavigate={setCurrentView} />;
      case 'financeiro':
        return (
          <FinanceiroView 
            transactions={transactions} 
            addTransaction={addTransaction} 
            deleteTransaction={deleteTransaction} 
            saldoFinanceiro={saldoFinanceiro} 
          />
        );
      case 'relatorios':
        return <RelatoriosView />;
      case 'configuracoes':
        return (
          <ConfiguracoesView 
            users={users} 
            onAddUser={addUser} 
            onDeleteUser={deleteUser} 
            onUpdateCompany={handleUpdateCompany}
            companyName={companyName}
            cnpjLabel={cnpjLabel}
            addressLabel={addressLabel}
          />
        );
      case 'backup':
        return <BackupView backupList={backupList} onTriggerBackup={addBackup} />;
      case 'ia':
        return (
          <IAView 
            chatMessages={chatMessages} 
            onSendMessage={handleSendMessage} 
            onNavigate={setCurrentView} 
          />
        );
      default:
        return <DashboardView onNavigate={setCurrentView} inventoryCount={18250} />;
    }
  };

  return (
    <Layout currentView={currentView as any} setCurrentView={setCurrentView as any} companyName={companyName} managerName="Roberto">
      {renderContentView()}
    </Layout>
  );
}
