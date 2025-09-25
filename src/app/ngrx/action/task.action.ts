import { createAction, props } from "@ngrx/store";
import { Task } from "../../ds/task.ds";
import { Book } from "../../ds/book.ds";
import { AuthInfo } from "../../ds/authInfo.ds";
import { LoginDto } from "../../ds/loginDto.ds";
import { PageResult } from "../../ds/pageresult.ds";
import { PageRequest } from "../../ds/pagerequest.ds";
import { BookUpload } from "../../ds/bookupload.ds";

export const addTaskAction = createAction("[Task] Add Task", props<{ task:Task }>());
export const updateTaskAction = createAction("[Task] Update Task", props<{ task:Task }>());
export const deleteTaskAction = createAction("[Task] Delete Task", props<{ id: number }>());

export const pullBookAction = createAction("[Book] Pull Book Init");
export const pullBookSuccesAction = createAction("[Book] Pull Book Success", props<{ books: Book[]}>())
export const pullBookFailAction = createAction("[Book] Pull Book Fail", props< {err : string} >())
export const pullBookWithPaginationAction = createAction("[Book] Pull Book With Pagination Init", props<{ pageRequest: PageRequest }>());
export const pullBookWithPaginationSuccesAction = createAction("[Book] Pull Book With Pagination Success", props<{ pageResult : PageResult<Book> }>())
export const pullBookWithPaginationFailAction = createAction("[Book] Pull Book With Pagination Fail", props< {err : string} >())
export const clearBookAction = createAction("[Book] Clear Book Action")

export const saveBookUploadAction = createAction("[Book Upload] Save" ,props<{ book : BookUpload }>())
export const saveBookUploadActionSuccess = createAction("[Book Upload] Save Success")
export const saveBookUploadActionFail = createAction("[Book Upload] Save Fail")
export const pullBookUploadWithPaginationAction = createAction("[Book Upload] Pull Book Upload With Pagination Init", props<{ pageRequest: PageRequest }>());
export const pullBookUploadWithPaginationSuccesAction = createAction("[Book Upload] Pull Book Upload With Pagination Success", props<{ pageResult : PageResult<BookUpload> }>())
export const pullBookUploadWithPaginationFailAction = createAction("[Book Upload] Pull Book Upload With Pagination Fail", props< {err : string} >())
export const clearBookUploadAction = createAction("[Book Upload] Clear Book Upload Action")

export const loginAction = createAction("[Auth] User Login", props<{ loginDto: LoginDto }>());
export const loginActionSuccess = createAction("[Auth] User Login Success", props<{ authInfo:AuthInfo }>())
export const loginActionFail = createAction("[Auth] User Login Fail", props<{ err : string }>())
export const clearAuthInfo = createAction("[Auth] Clear Auth Info Action")

export const LogOutAction = createAction("[Auth] User Log Out", props<{ authInfo : AuthInfo }>());
export const LogOutActionSuccess = createAction("[Auth] User Log Out Success") 
export const LogOutActionFail =createAction("[Auth] User Log Out Fail");