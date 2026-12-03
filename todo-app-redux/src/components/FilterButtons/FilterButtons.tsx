import React from "react";
import type {FilterType } from "../../types/todo";
import styles from './FilterButtons.module.css';
import { useAppDispatch,useAppSelector } from "../../store/hooks";
import { filterChanged } from "../../store/filterSlice";

const FilterButtons: React.FC = () => {
    
    const activeFilter = useAppSelector(state => state.filter);
    const dispatch = useAppDispatch();
    
    const onFilterChange = (filter: FilterType) => dispatch(filterChanged(filter))
    return (
        <div className={styles.filterButtons}>
            <button className={`${styles.filterButton} ${activeFilter === 'all' ? styles.active : ''}`} onClick={() => onFilterChange('all')}>
                All
            </button>
            <button className={`${styles.filterButton} ${activeFilter === 'active' ? styles.active : ''}`} onClick={() => onFilterChange('active')}>
                Active
            </button>
            <button className={`${styles.filterButton} ${activeFilter === 'completed' ? styles.active : ''}`} onClick={() => onFilterChange('completed')}>
                Completed
            </button>
        </div>
    );
};

export default React.memo(FilterButtons);