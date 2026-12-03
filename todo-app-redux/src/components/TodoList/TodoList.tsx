import React from 'react';
import TodoItem from '../TodoItem/TodoItem';
import { useAppSelector } from '../../store/hooks';

const TodoList: React.FC = () => {
    //Fetching todos based on the filter that is set in the state
    const todos = useAppSelector(state =>
        state.todos.items.filter(todo =>{
            if (state.filter === 'active') return !todo.completed;
            if (state.filter === 'completed') return todo.completed;
            return true; //return all the todos if the filter is 'all'
        })
    );

    return (
        <div>
            {
                todos.length == 0 ?
                (<p>No Todos yet!</p>) :
                (
                    todos.map(
                        todo => (
                            <TodoItem key={todo.id} todo={todo} />
                        )
                    )
                )
            }
        </div>
    )
}

export default React.memo(TodoList);