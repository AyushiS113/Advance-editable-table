import { create } from 'zustand';
import { generateData } from '../utils/generateData';

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  salary: number;
  quantity: number;
}

interface Store {
  rows: Employee[];
  setRows: (rows: Employee[]) => void;
}

export const useTableStore = create<Store>((set) => ({
  rows: generateData(),
  setRows: (rows) => set({ rows }),
}));