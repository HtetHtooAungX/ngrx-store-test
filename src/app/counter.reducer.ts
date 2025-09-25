import { ActionReducerMap, createReducer, on } from "@ngrx/store";
import { decrement, increment, reset } from "./counter.action";
import { AppState, taskReducers } from "./ngrx/reducer/taskReducer";

export const InitialState = 0;
export const counterReducer = createReducer(
    InitialState,
    on(increment , (state) => state + 1),
    on(decrement, (state) => state - 1),
    on(reset, (state) => 0)
);

