import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '../../ngrx/reducer/taskReducer';
import { LogOutAction, pullBookWithPaginationAction } from '../../ngrx/action/task.action';
import { selectAuth, selectBookState } from '../../ngrx/selector/book.selector';
import { Book } from '../../ds/book.ds';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { combineLatest, take, tap } from 'rxjs';
import { AuthInfo } from '../../ds/authInfo.ds';

@Component({
    selector: 'app-book-pagination',
    imports: [ ReactiveFormsModule, RouterLink ],
    templateUrl: './book-pagination.component.html',
    styleUrl: './book-pagination.component.scss'
})
export class BookPaginationComponent {

    searchForm!: FormGroup

    books!: Book[]
    currentPage!: number
    size!: number
    totalItems!: number
    totalPages!: number
    links!: number[]
    authInfo!: AuthInfo

    private readonly store = inject(Store<AppState>);
    private readonly fb = inject(FormBuilder);

    constructor() {
        this.store.dispatch(pullBookWithPaginationAction({ pageRequest: { currentPage: 0, size: 3 } }));
        this.selectFromStore();
        this.prepareForm();
        this.subscribeToValueChange();
    }

    selectFromStore = () => {
        combineLatest(
            [   
                this.store.select(selectBookState),
                this.store.select(selectAuth)
            ]
        ).pipe(
            tap(([bookState, authState]) => {
                this.books = bookState.books;
                this.currentPage = bookState.currentPage;
                this.size = bookState.size;
                this.totalItems = bookState.totalItems;
                this.totalPages = bookState.totalPages;
                this.links = bookState.links;
                this.authInfo = authState
            })
        ).subscribe();
    }

    private prepareForm() {
        this.searchForm = this.fb.group({
            size: [this.size || 3, [Validators.required]],
            colName: ['default', [Validators.required]],
            descending: [false, [Validators.required]]
        });
    }

    private subscribeToValueChange() {
        Object.keys(this.searchForm.controls).forEach(
            controlName => this.searchForm.get(controlName)?.valueChanges.subscribe(() => this.invoke(0))
        );
    }

    invoke(requestedPage: number) {
        (this.reqColName?.value === 'default') ?
        this.store.dispatch(pullBookWithPaginationAction({ pageRequest: { 
                            currentPage: requestedPage,
                            size: this.reqSize?.value } }))
        :
        this.store.dispatch(pullBookWithPaginationAction({ pageRequest: { 
                            currentPage: requestedPage,
                            size: this.reqSize?.value,
                            colName: this.reqColName?.value,
                            desc: this.reqDescending?.value} }))
    }

    logout() {
        this.store.dispatch(LogOutAction({ authInfo : this.authInfo }))
    }

    get reqSize() {
        return this.searchForm.get('size')
    }

    get reqColName() {
        return this.searchForm.get('colName')
    }

    get reqDescending() {
        return this.searchForm.get('descending')
    }
}