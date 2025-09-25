import { ActionReducer, ActionReducerMap, createReducer, MetaReducer, on } from "@ngrx/store";
import { addTaskAction, clearAuthInfo, clearBookAction, clearBookUploadAction, deleteTaskAction, loginAction, loginActionFail, loginActionSuccess, LogOutAction, pullBookAction, pullBookFailAction, pullBookSuccesAction, pullBookUploadWithPaginationSuccesAction, pullBookWithPaginationSuccesAction, saveBookUploadAction, saveBookUploadActionFail, saveBookUploadActionSuccess, updateTaskAction } from "../action/task.action.js"
import { LocalStorageConfig, localStorageSync } from "ngrx-store-localstorage";
import { Task } from "../../ds/task.ds.js";
import { Book } from "../../ds/book.ds.js";
import { AuthInfo } from "../../ds/authInfo.ds.js";
import { BookUpload } from "../../ds/bookupload.ds.js";


export interface AppState {
    taskState: TaskState
    bookState: BookState
    bookUploadState : BookUploadState
    authState: AuthState
}

export interface BookState {
    books: Book[],
    totalItems : number,
    totalPages : number,
    currentPage : number,
    size : number,
    links : number[]
}

export interface BookUploadState {
    books: BookUpload[],
    totalItems : number,
    totalPages : number,
    currentPage : number,
    size : number,
    links : number[],
    isLoading : boolean
}

export interface TaskState {
    tasks: Task[];
}

export interface AuthState {
    authInfo: AuthInfo
}

export const InitialTaskState: TaskState = {
    tasks: []
}

export const taskReducers = createReducer(InitialTaskState,
    on(addTaskAction, (state, action) => {
        return {
            tasks: [...state.tasks, action.task]
        }
    }),
    on(updateTaskAction, (state, action) => {
        return {
            tasks: state.tasks.map(task => task.id === action.task.id ? action.task : task)
        }
    }),
    on(deleteTaskAction, (state, action) => {
        return {
            tasks: state.tasks.filter(task => task.id !== action.id)
        }
    })
)

export const InitialBookState: BookState = {
    books: [],
    currentPage : 0,
    size: 0,
    totalItems : 0,
    totalPages : 0,
    links : []
}

export const bookReducers = createReducer(
    InitialBookState,
    on(pullBookAction, (state, action) => {
        console.log(action.type);
        return {
            ...state
        }
    }),
    on(pullBookSuccesAction, (state, action) => {
        console.log(action.type);
        return {
            ...state, books: [...state.books, ...action.books]
        }
    }),
    on(pullBookFailAction, (state, action) => {
        console.log('Error : '+action.err);
        return {
            ...state
        }
    }),
    on(clearBookAction, (_state,_action) => {
        return {
            ...InitialBookState
        }
    }),
    on(pullBookWithPaginationSuccesAction, (state, action) => {
        return {
            ...state, books: action.pageResult.contents,
                currentPage: action.pageResult.currentPage,
                links: action.pageResult.links,
                size: action.pageResult.size,
                totalItems: action.pageResult.totalItems,
                totalPages: action.pageResult.totalPages
        }
    })
)

export const InitialBookUploadState: BookUploadState = {
    books: [],
    currentPage : 0,
    size: 0,
    totalItems : 0,
    totalPages : 0,
    links : [],
    isLoading : false
}

export const bookUploadReducers = createReducer(
    InitialBookUploadState,
    on(clearBookUploadAction, (_state,_action) => {
        return {
            ...InitialBookUploadState
        }
    }),
    on(saveBookUploadAction, (state, _action) => {
        return {
            ...state, isLoading : true
        }
    }),
    on(saveBookUploadActionSuccess, (state, _action) => {
        return {
            ...state, isLoading : false
        }
    }),
    on(saveBookUploadActionFail, (state, _action) => {
        return {
            ...state, isLoading : false
        }
    }),
    on(pullBookUploadWithPaginationSuccesAction, (state, action) => {
        return {
            ...state, books: action.pageResult.contents,
                currentPage: action.pageResult.currentPage,
                links: action.pageResult.links,
                size: action.pageResult.size,
                totalItems: action.pageResult.totalItems,
                totalPages: action.pageResult.totalPages
        }
    })
)

export const InitialAuthState: AuthState = {
    authInfo: {
        username: "",
        role: "",
        token: "",
        isAlreadyLogin: ""
    }
}

export const authReducers = createReducer(InitialAuthState,
    on(loginActionSuccess, (_state, action) => {
        return {
            authInfo : action.authInfo
        }
    }),
    on(loginActionFail, (state, action) => {
        console.log(action.err);
        return {
            ...state
        }
        
    }),
    on(clearAuthInfo, (_state, _action) => {
        return {
            ...InitialAuthState
        }
    })
)

export const appReducers: ActionReducerMap<AppState> = {
    taskState: taskReducers,
    bookState: bookReducers,
    bookUploadState: bookUploadReducers,
    authState: authReducers
}

const localConfig: LocalStorageConfig = {
    rehydrate: true, 
    storage: sessionStorage,
    removeOnUndefined: false,
    storageKeySerializer: (key => `ser_${key}`),
    keys: [
        "taskState", "bookState", "bookUploadState", "authState"
    ]
}

export const metaReducers: MetaReducer[] = [(reducer: ActionReducer<any, any> ) => localStorageSync({...localConfig, storage: sessionStorage})(reducer)];


// export const metaReducers: MetaReducer [] = [metaReducer];
// export const TaskReducer = (state: AppState = InitialState, action: any) : AppState => {
//     switch(action.type) {
//         case addTask.type:
//             return {...state, tasks: [...state.tasks, action.task]};

//         case updateTask.type:
//             return {...state, tasks: state.tasks.map(task => task.id === action.task.id ? action.task : task)}

//         case deleteTask.type:
//             return {...state, tasks: state.tasks.filter(task => task.id !== action.id)}

//         default:
//             return state;
//     }
// }
