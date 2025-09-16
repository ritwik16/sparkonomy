import { Invoice, TimePeriod} from '../types';



export const mockInvoices: Invoice[] = [
  { id: '1', clientName: 'Client Name', amount: '₹1,25,000', dueDate: '2024-06-15', status: 'update-status' },
  { id: '2', clientName: 'Client Name', amount: '₹1,25,000', dueDate: '2024-06-15', status: 'unpaid' },
  { id: '3', clientName: 'Income Trend', amount: '₹1,25,000', dueDate: '2024-06-15', status: 'disputed' },
  { id: '4', clientName: 'Income Trend', amount: '₹1,25,000', dueDate: '2024-06-15', status: 'paid' },
  { id: '5', clientName: 'Income Trend', amount: '₹1,25,000', dueDate: '2024-06-15', status: 'paid' },
  { id: '6', clientName: 'Income Trend', amount: '₹1,25,000', dueDate: '2024-06-15', status: 'partially-paid' },
  { id: '7', clientName: 'Income Trend', amount: '₹1,25,000', dueDate: '2024-06-15', status: 'overdue' },
  { id: '8', clientName: 'Income Trend', amount: '₹1,25,000', dueDate: '2024-06-15', status: 'awaited' },
  { id: '9', clientName: 'Income Trend', amount: '₹1,25,000', dueDate: '2024-06-15', status: 'draft' },
  { id: '10', clientName: 'Income Trend', amount: '₹1,25,000', dueDate: '2024-06-15', status: 'paid' },
  { id: '11', clientName: 'Income Trend', amount: '₹1,25,000', dueDate: '2024-06-15', status: 'paid' },
];

export const timePeriods: TimePeriod[] = [
  { label: '1Month', value: '1M', active: false },
  { label: '3Months', value: '3M', active: true },
  { label: '1Year', value: '1Y', active: false, premium: true },
];