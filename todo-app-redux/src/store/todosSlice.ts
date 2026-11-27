import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
import type {Todo} from '../types/todo';

export interface TodosState {
    todos: Todo[];
};

//what the Redux store holds before anything is dispatched
//same as the old 'useState<Todo[]>([])' but for redux
const initialState: TodosState = {
    todos: [],
};

const todosSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        //Terms and conditions:
        // Reducers must be pure functions, 
        // same input => same output, no side effects
        // Date.now() is not allowed in reducers, use a middleware instead
        // ACTION CREATORS
        todoAdded: {
            reducer: (state, action: PayloadAction<Todo>) => {
                state.todos.push(action.payload);
            },
            //prepare runs when the ACTION is create, before it reaches the reducer
            //it is the place for impure work like ids and timestamps
            prepare: (text: string) => {
                return {
                    payload: {
                        id: Date.now(),
                        text,
                        completed: false,
                    },
                };
            },
        },
        todoDeleted(state, action: PayloadAction<number>) {
            state.todos = state.todos.filter(todo => todo.id !== action.payload);
        },
        todoToggled(state, action: PayloadAction<number>) {
            const todo = state.todos.find(todo => todo.id === action.payload);
            if (todo) {
                //This can be done because of Immer, which is used under the 
                // hood by Redux Toolkit. It allows us to write "mutating" 
                // logic in reducers, but it doesn't actually mutate the state. 
                // Instead, it uses the Immer library to track changes and produce 
                // a new immutable state based on those changes.
                todo.completed = !todo.completed;
            }
        },
        todoEdited(state, action: PayloadAction<{id: number, newText: string}>) {
            const todo = state.todos.find(todo => todo.id === action.payload.id);
            if (todo) {
                //This can be done because of Immer, which is used under the 
                // hood by Redux Toolkit. It allows us to write "mutating" 
                // logic in reducers, but it doesn't actually mutate the state. 
                // Instead, it uses the Immer library to track changes and produce 
                // a new immutable state based on those changes.
                todo.text = action.payload.newText;
            }
        },
        completedCleared(state) {
            state.todos = state.todos.filter(todo => !todo.completed);
        }
    }
});

// ACTION CREATORS
// The action creators are generated for each case reducer function in the slice object.
//todoAdded("buy milk") => {type: "todos/todoAdded", payload: {id: 123, text: "buy milk", completed: false}}
//todoDeleted(123) => {type: "todos/todoDeleted", payload: 123}
//todoToggled(123) => {type: "todos/todoToggled", payload: 123}
//todoEdited({id: 123, newText: "buy bread"}) => {type: "todos/todoEdited", payload: {id: 123, newText: "buy bread"}}
//completedCleared() => {type: "todos/completedCleared", payload: undefined}
export const { 
    todoAdded, 
    todoDeleted, 
    todoToggled, 
    todoEdited,
    completedCleared 
} = todosSlice.actions;

//THE REDUCER -- one function combining all the caes above
export default todosSlice.reducer;