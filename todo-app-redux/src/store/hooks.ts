//react-redux gives React components two hooks for talking to the store:
//useSelector() => reads state from the store
//useDispatch() => dispatches actions to the store

import {useDispatch,useSelector} from "react-redux";
import type { RootState, AppDispatch } from "./store";

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();