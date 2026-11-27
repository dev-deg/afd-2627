import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import TodoApp from './App.tsx'
import {store} from "./store/store.ts";
import {Provider} from "react-redux";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <TodoApp />
    </Provider>
  </StrictMode>,
)
