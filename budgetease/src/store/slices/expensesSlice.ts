import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {Expense, NewExpense, RequestStatus} from '../../types';

interface ExpensesState {
    items: Expense[];
    status: RequestStatus;
    error: string | null;
}

const initialState: ExpensesState = {
    items: [],
    status: 'idle',
    error: null,
};

// TODO: REDUX THUNKS
// Async thunk for fetching expenses

const expensesSlice = createSlice({
    name: 'expenses',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        // Handle async actions here
    }
});

export default expensesSlice.reducer;
