import React, {useCallback, useMemo, useState} from 'react';
import AddTodoForm from './components/AddTodoForm/AddTodoForm';
import type { Todo, FilterType } from './types/todo';
import TodoList from './components/TodoList/TodoList';
import FilterButtons from './components/FilterButtons/FilterButtons';
import styles from './App.module.css'
import TodoFooter from './components/TodoFooter/TodoFooter';

//REDUX INTEGRATIOn
import { useAppDispatch, useAppSelector } from './store/hooks';
import {todoAdded, todoDeleted, todoToggled, todoEdited, completedCleared} from './store/todosSlice'
import {filterChanged} from './store/filterSlice';

const TodoApp: React.FC = () => {
    
    //READ the todos from the Redux store
    // const todos = useAppSelector(state => state.todos.items);
    // const filter = useAppSelector(state => state.filter);

    // const dispatch = useAppDispatch();

    // const addTodo = (text:string) => dispatch(todoAdded(text));
    // const deleteTodo = (id: number) => dispatch(todoDeleted(id));
    // const toggleTodo = (id: number) => dispatch(dispatch(todoToggled(id)));
    // const editTodo = (id:number, newText: string) => dispatch(todoEdited({id, newText}));
    // const clearCompleted = () => dispatch(completedCleared());
    // const changeFilter = (newFilter: FilterType) => dispatch(filterChanged(newFilter));

    return (
        <div className={styles.app}>
            <h1 className={styles.title}>
                My Awesome Todo App
            </h1>
            <AddTodoForm />
            <FilterButtons />
            <TodoList />
            <TodoFooter />
        </div>
    )
}

export default TodoApp;
