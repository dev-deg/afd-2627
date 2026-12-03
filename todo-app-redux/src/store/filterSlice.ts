import {createSlice, type PayloadAction} from '@reduxjs/toolkit'
import type {FilterType} from '../types/todo'

const initialState = 'all' as FilterType;

const filterSlice = createSlice({
    name: 'filter',
    initialState,
    reducers: {
        filterChanged(_state, action: PayloadAction<FilterType>) {
            return action.payload;
        },
    },
})

export const {filterChanged} = filterSlice.actions;
export default filterSlice.reducer;