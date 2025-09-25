import { HttpErrorResponse, HttpEvent, HttpInterceptorFn, HttpSentEvent } from '@angular/common/http';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '../ngrx/reducer/taskReducer';
import { selectAuth, selectBookUploadState } from '../ngrx/selector/book.selector';
import { catchError, EMPTY, take, tap } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { loginActionSuccess, pullBookUploadWithPaginationAction } from '../ngrx/action/task.action';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

    const store = inject(Store<AppState>);

    let token = null;

    store.select(selectAuth).pipe(
        take(1),
        tap(
            (authInfo => token = authInfo.token)
        )
    ).subscribe();

    let cloneReq = req.clone({
        setHeaders: {
            Authorization: token ? `Bearer ${token}` : ''
        }
    })

    return next(cloneReq).pipe(

        tap(
            ((sentEvent:  any) =>
                sentEvent.url === 'http://localhost:8080/api/bookupload/save' && sentEvent.status === 200
                ? store.select(selectBookUploadState).pipe(
                    take(1),
                    tap((book) => store.dispatch(pullBookUploadWithPaginationAction({ pageRequest: {
                        currentPage : 0,
                        size: book.size ? book.size : 3
                    }})))
                ).subscribe() : null                
            )
        ),

        catchError((err: HttpErrorResponse) => {

            if (err.status === 409) {

                // service.login({ username: "diana", password: "password" }).pipe(
                //     tap(
                //         authInfo => store.dispatch(loginActionSuccess({ authInfo : authInfo }))
                //     )
                // ).subscribe();
            }

            return EMPTY
        }
        )
    );
};

