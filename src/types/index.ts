export interface Invoice {
  id: string;
  clientName: string;
  amount: string;
  dueDate: string;
  status: 'draft' | 'unpaid' | 'disputed' | 'paid' | 'partially-paid' | 'overdue' | 'awaited' | 'update-status';
}

export interface TimePeriod {
  label: string;
  value: string;
  active?: boolean;
  premium?: boolean;
}