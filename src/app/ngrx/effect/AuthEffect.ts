import { inject, Injectable } from "@angular/core";
import { AuthService } from "../../services/auth.service";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { catchError, EMPTY, map, mergeMap, of } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import { AuthInfo } from "../../ds/authInfo.ds";
import { clearAuthInfo, clearBookAction, clearBookUploadAction, loginAction, loginActionFail, loginActionSuccess, LogOutAction, LogOutActionSuccess } from "../action/task.action";
import { Store } from "@ngrx/store";
import { AppState } from "../reducer/taskReducer";
import { Router } from "@angular/router";

@Injectable()
export class AuthEffect {

    private readonly router = inject(Router)
    private readonly action$ = inject(Actions);
    private readonly service = inject(AuthService);
    
    login$ = createEffect(
        () => this.action$.pipe(
            ofType(loginAction),
            mergeMap(({loginDto}) => this.service.login(loginDto).pipe(
                    map((resp) => loginActionSuccess({ authInfo: resp })),
                    catchError((error : HttpErrorResponse) => of(loginActionFail({ err: error.message })))
                )
            )
        )
    );

    loginSuccess$ = createEffect(
        () => this.action$.pipe(
            ofType(loginActionSuccess),
            mergeMap(({ authInfo }) => {
                authInfo.isAlreadyLogin ? 
                    this.router.navigateByUrl("/tasks") : this.router.navigateByUrl('/bookUpload')
                return EMPTY;
            })
        ),
        { dispatch : false }
    );

    logOut$ = createEffect(
        () => this.action$.pipe(
            ofType(LogOutAction),
            mergeMap(({ authInfo }) => this.service.logOut(authInfo).pipe(
                    map((resp) => {     
                        console.log(resp);
                        return LogOutActionSuccess();
                    }),
                    catchError((err:HttpErrorResponse) => {
                        this.router.navigateByUrl("/")
                        return of(clearAuthInfo(),clearBookAction(),clearBookUploadAction())
                    })
                )
        )
    ));

    logOutSuccess$ = createEffect(
        () => this.action$.pipe(
            ofType(LogOutActionSuccess),
            mergeMap(
                () => {
                    this.router.navigateByUrl("/")
                    return of(clearAuthInfo(),clearBookAction(), clearBookUploadAction())
                }
            )
        )
    );
}