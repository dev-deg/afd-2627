import React from 'react';
import styles from './TodoFooter.module.css'
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { completedCleared } from '../../store/todosSlice';


const TodoFooter: React.FC = () => {

    const todos = useAppSelector(state => state.todos.items);
    const dispatch = useAppDispatch();
    return (
        <footer>
            <div className={styles.footer}>
                <div className={styles.counters}>
                    <div className={styles.counter}>
                        Total: {todos.length}
                    </div>
                    <div className={styles.counter}>
                        Active: {todos.filter(t => !t.completed).length}
                    </div>
                    <div className={styles.counter}>
                        Completed: {todos.filter(t => t.completed).length}
                    </div>
                    {
                        todos.some(t => t.completed) ?                     
                        <button className={styles.clearButton} onClick={() => dispatch(completedCleared())}>
                            Clear Completed
                        </button> : null
                    }

                </div>
            </div>
        </footer>
    )
    };


export default React.memo(TodoFooter);