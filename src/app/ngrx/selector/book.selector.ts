import { createSelector } from "@ngrx/store";
import { AppState } from "../reducer/taskReducer";
import { selectTask } from "./task.selector";

export const selectBook = (state: AppState) => state.bookState.books
export const selectBookState = (state:AppState) => state.bookState
export const selectBookUploadState = (state:AppState) => state.bookUploadState
export const selectAuth = (state: AppState) => state.authState.authInfo

export const selectBookUploadStateById = (id: number) => createSelector(selectBookUploadState, (state) => state.books.find((book) => book.id === id))

export const selectCombined = createSelector(
    selectBook,
    selectTask,
    (books, tasks) => books.filter(book =>  tasks.some(task => book.id === task.id)
    )
)