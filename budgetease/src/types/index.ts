export type ExpenseCategory = 
| 'food' 
| 'transportation' 
| 'entertainment' 
| 'utilities' 
| 'healthcare' 
| 'education' 
| 'accomodation' 
| 'miscellaneous';

export type Frequency = 'daily' | 'weekly' | 'monthly' | 'yearly' | 'one-time';

export interface IncomeSource {
    id: string;
    name: string;
    amount: number;
    frequency: Frequency;
    date: string; //ISO date string
}

export interface Expense {
    id: string;
    description: string;
    frequency: Frequency;
    amount: number;
    category: ExpenseCategory;
    date: string; //ISO date string
}

export interface SavingsGoal {
    id: string;
    name: string;
    targetAmount: number;
    currentAmount: number;
    deadline: string; //ISO date string
    description?: string;
}


// -- INTEGRATING WITH NEXT.JS ROUTES --

// Utility types for creating new entries without an ID
export type NewIncomeSource = Omit<IncomeSource, 'id'>;
export type NewExpense = Omit<Expense, 'id'>;
export type NewSavingsGoal = Omit<SavingsGoal, 'id'>;

export type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export interface RootState {
    income: {
        sources: IncomeSource[];
        status: RequestStatus;
        error: string | null;
    },
    expenses: {
        items: Expense[];
        status: RequestStatus;
        error: string | null;
    },
    savings: {
        goals: SavingsGoal[];
        status: RequestStatus;
        error: string | null;
    }
}