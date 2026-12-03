export type FilterType = 'all' | 'active' | 'completed';

export interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

export interface TodoItemProps{
    todo: Todo;
}

export interface SearchBoxProps{
    value: string;
    isStale: boolean; // this is going to be true when the search is taking a long time to complete and the user has typed something new since the last search started
}