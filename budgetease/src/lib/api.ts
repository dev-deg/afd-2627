import {
    Expense,
    IncomeSource,
    SavingsGoal,
    NewExpense,
    NewIncomeSource,
    NewSavingsGoal
} from '../types/index';

//CLIENT-SIDE CODE (FRONTEND)

//API Client functions to interact with the backend API routes
async function request<T>(url: string, options?: RequestInit): Promise<T> {
    const response = await fetch(url, {
        headers: {
            'Content-Type': 'application/json',
        },
        ...options,
    });
    if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.error || `Request failed with status ${response.status}`);
    }

    // 204 No Content
    if (response.status === 204) {
        return undefined as T;
    }

    return response.json() as Promise<T>;
}

// Income Sources
export const getIncomeSources = () => request<IncomeSource[]>('/api/income');

export const createIncomeSource = (income: NewIncomeSource) =>
    request<IncomeSource>('/api/income', {
        method: 'POST',
        body: JSON.stringify(income),
    });

export const updateIncomeSource = (income: IncomeSource) =>
    request<IncomeSource>(`/api/income/${income.id}`, {
        method: 'PUT',
        body: JSON.stringify(income),
    });

export const deleteIncomeSource = (id: string) =>
    request<void>(`/api/income/${id}`, {
        method: 'DELETE',
    });