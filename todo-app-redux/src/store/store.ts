//store.ts is the single Redux store for the entire app,
//it is the single source of truth for the entire app

import { configureStore } from "@reduxjs/toolkit/react";
import todosReducer from "./todosSlice";
import filterReducer from './filterSlice'
//The STORE is the object that:
// 1. HOLDS the current state => store.getState()
// 2. ACCEPTS actions to change the state => store.dispatch(action)
// 3. NOTIFIES subscribers when the state changes => store.subscribe(listener)

//configureStore is part of Rtk and it creates the store with sensible defaults already on:
// - allows support for Redux DevTools Browser Extension
// - adds the Redux Thunk middleware by default, which allows us to write async logic that interacts with the store
// - dev only: adds some additional middleware that checks for common mistakes in Redux code

export const store = configureStore({
    reducer: {
        todos: todosReducer,
        filter: filterReducer
    }
});

// Infer the `RootState` and `AppDispatch` types from the store itself
// We never write the state type by hand, we let TypeScript infer 
// it from the store itself. 
// This is a best practice because it ensures that the state type is 
// always in sync with the store.
export type RootState = ReturnType<typeof store.getState>;
//knows about every action our reducers accept (including middleware like thunk)
export type AppDispatch = typeof store.dispatch;