/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ViewType =
  | 'dashboard'
  | 'producao'
  | 'logistica'
  | 'vendas'
  | 'financeiro'
  | 'relatorios'
  | 'configuracoes'
  | 'backup'
  | 'ia';

export interface Transaction {
  id: string;
  description: string;
  type: 'income' | 'expense';
  amount: number;
  date: string;
  category: string;
  dueDate: string;
  status: 'PAGO' | 'PENDENTE' | 'ATRASADO';
}

export interface ProductionOrder {
  id: string;
  product: string;
  qty: string;
  client: string;
  status: 'Iniciado' | 'Em Produção' | 'Concluído';
  priority: 'ALTA' | 'MÉDIA' | 'BAIXA';
  progress?: number;
}

export interface ProductionBatch {
  id: string;
  flavor: string;
  type: string;
  qty: string;
  status: string;
}

export interface BackupEntry {
  id: string;
  dateTime: string;
  type: 'Manual' | 'Automático';
  size: string;
  status: 'Sucesso' | 'Erro';
}

export interface UserEntry {
  id: string;
  name: string;
  email: string;
  dept: string;
  role: string;
  status: 'Ativo' | 'Inativo';
}

export interface DeliveryOrder {
  id: string;
  client: string;
  route: string;
  eta: string;
  status: 'Em Rota' | 'Pendente' | 'Aguardando Carga' | 'Concluído';
  products?: { name: string; qty: number }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
}

export interface ClientStats {
  rank: string;
  name: string;
  purchasesPerMonth: number;
  totalSpent: number;
}
