import { createSelector } from "@ngrx/store";
import { AppState } from "../reducer/taskReducer";

export const selectTask = (state: AppState) => state.taskState.tasks

export const selectTaskById = (id: number) => createSelector(selectTask, (tasks) => tasks.find(task => task.id === id))

export const selectTaskLength = createSelector(selectTask, (tasks) => tasks.length)