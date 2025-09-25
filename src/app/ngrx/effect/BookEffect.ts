import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { BookFetchService } from "../../services/book-fetch.service";
import { catchError, EMPTY, exhaustMap, filter, map, mergeMap, Observable, of, withLatestFrom } from "rxjs";
import { pullBookAction, pullBookFailAction, pullBookSuccesAction, pullBookUploadWithPaginationAction, pullBookUploadWithPaginationFailAction, pullBookUploadWithPaginationSuccesAction, pullBookWithPaginationAction, pullBookWithPaginationFailAction, pullBookWithPaginationSuccesAction, saveBookUploadAction, saveBookUploadActionFail, saveBookUploadActionSuccess } from "../action/task.action";
import { Store } from "@ngrx/store";
import { AppState } from "../reducer/taskReducer";
import { HttpErrorResponse } from "@angular/common/http";

@Injectable()
export class BookEffect {
    private readonly action$ = inject(Actions);
    private readonly fetchService = inject(BookFetchService);
    private readonly store = inject(Store<AppState>)

    loadBooks$ = createEffect(
        () => this.action$.pipe(
            ofType(pullBookAction),
            mergeMap(() => {
                return this.fetchService.getAllBook().pipe(
                    map((bookss) => pullBookSuccesAction({ books : bookss})),
                    catchError((error: HttpErrorResponse) => of(pullBookFailAction({ err : error.message })
                            )       
                        )
                    )
            }
            )
        ),
        { dispatch : true }
    )

    loadBooksWithPagination$ = createEffect(
        () => this.action$.pipe(
            ofType(pullBookWithPaginationAction),
            mergeMap(({ pageRequest }) => {
                return this.fetchService.getBookWithPagination(pageRequest).pipe(
                    map((result) => pullBookWithPaginationSuccesAction({ pageResult: result })),
                    catchError((error: HttpErrorResponse) => of(pullBookWithPaginationFailAction({ err : error.message })
                            )       
                        )
                    )
                }
            )
        ),
        { dispatch : true }
    )

    saveBookUpload$ = createEffect(
        () => this.action$.pipe(
            ofType(saveBookUploadAction),
            mergeMap(({ book }) => 
                this.fetchService.saveBookUpload(book).pipe(
                    map((_result) => saveBookUploadActionSuccess()),
                    catchError((_err) => of(saveBookUploadActionFail())
                )
            )
        ) 
    ));

    loadBookUploadWithPagination$ = createEffect(
        () => this.action$.pipe(
            ofType(pullBookUploadWithPaginationAction),
            mergeMap(({ pageRequest }) => {
                return this.fetchService.getBookUploadWithPagination(pageRequest).pipe(
                    map((result) => pullBookUploadWithPaginationSuccesAction({ pageResult: result })),
                    catchError((error: HttpErrorResponse) => of(pullBookUploadWithPaginationFailAction({ err : error.message })
                            )       
                        )
                    )
                }
            )
        ),
        { dispatch : true }
    )
}