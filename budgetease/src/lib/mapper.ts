import {Expense, IncomeSource, SavingsGoal} from '../types/index';
//BACKEND CODE
//mapping the database rows to the types defined in types/index.ts
export function rowToExpense(row: any): Expense {
    return {
        id: row.id,
        description: row.description,
        amount: Number(row.amount),
        frequency: row.frequency,
        category: row.category,
        date: new Date(row.date).toISOString()
    };
}

export function rowToIncomeSource(row: any): IncomeSource {
    return {
        id: row.id,
        name: row.name,
        amount: Number(row.amount),
        frequency: row.frequency,
        date: new Date(row.date).toISOString()
    };
}

export function rowToSavingsGoal(row: any): SavingsGoal {
    return {
        id: row.id,
        name: row.name,
        targetAmount: Number(row.target_amount),
        currentAmount: Number(row.current_amount),
        deadline: new Date(row.deadline).toISOString(),
        description: row.description ?? undefined
    };
}