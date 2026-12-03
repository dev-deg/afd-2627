import React, { useEffect } from 'react';
import type {TodoItemProps} from "../../types/todo"
import styles from './TodoItem.module.css'

//REDUX
import { useAppDispatch } from '../../store/hooks';
import { todoDeleted, todoEdited, todoToggled } from '../../store/todosSlice';

const TodoItem: React.FC<TodoItemProps> = ({todo}) => {
    const [isEditing, setIsEditing] = React.useState(false);
    const [editedText, setEditedText] = React.useState(todo.text);
    const inputRef = React.useRef<HTMLInputElement>(null);

    const dispatch = useAppDispatch();

    const handleDoubleClick = () => {
        setIsEditing(true);
        setEditedText(todo.text);
    }

    const handleCancel = () => {
        setIsEditing(false);
        setEditedText(todo.text);
    }

    const handleSave = () => {
        setIsEditing(false);
        if (editedText.trim() !== '') {
            //REDUX dispatch
            dispatch(todoEdited({id: todo.id, newText: editedText}));
        }
    };

    return (
        <div>
            <input
            type='checkbox'
            className={styles.checkbox}
            checked={todo.completed}
            //REDUX dispatch
            onChange={() => dispatch(todoToggled(todo.id))
            }></input>
            {isEditing ? (
                <input
                    ref={inputRef}
                    type='text'
                    className={styles.editInput}
                    value={editedText}
                    onChange={(e) => setEditedText(e.target.value)}
                    onBlur={() => setIsEditing(false)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleSave();
                            return;
                        }
                        if (e.key === 'Escape') {
                            handleCancel();
                        }
                    }}
                />
            ) : (
                <span className={`${styles.todoItem} ${todo.completed ? styles.completedText : ''}`}
                onDoubleClick={handleDoubleClick}>
                    {todo.text}
                </span>
            )}
            //REDUX dispatch
            <button className={styles.deleteButton}onClick={()=> dispatch(todoDeleted(todo.id))}>Delete</button>
            <div>
            </div>
        </div>
    );
};

export default React.memo(TodoItem);