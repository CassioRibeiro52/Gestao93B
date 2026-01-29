
export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  cpf?: string;
  createdAt: number;
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  PARTIAL = 'PARTIAL'
}

export interface Installment {
  id: string;
  saleId: string;
  amount: number;
  paidAmount: number;
  dueDate: string;
  status: PaymentStatus;
}

export interface Sale {
  id: string;
  customerId: string;
  description: string;
  totalAmount: number;
  date: string;
  installments: Installment[];
  status: PaymentStatus;
}

export interface PaymentLog {
  id: string;
  installmentId: string;
  amount: number;
  date: string;
}

export type View = 'dashboard' | 'customers' | 'sales' | 'agenda';
