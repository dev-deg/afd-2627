import AddTodoForm from './components/AddTodoForm/AddTodoForm';
import TodoList from './components/TodoList/TodoList';
import FilterButtons from './components/FilterButtons/FilterButtons';
import styles from './App.module.css'
import TodoFooter from './components/TodoFooter/TodoFooter';

const TodoApp: React.FC = () => {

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
