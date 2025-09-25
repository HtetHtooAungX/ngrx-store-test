import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { AppState, InitialAuthState } from '../../ngrx/reducer/taskReducer';
import { pullBookAction, LogOutAction } from '../../ngrx/action/task.action';
import { Book } from '../../ds/book.ds';
import { selectBook, selectCombined } from '../../ngrx/selector/book.selector';
import { Observable } from 'rxjs';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-book',
  imports: [ AsyncPipe, RouterLink ],
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss'
})
export class BookComponent {

	private readonly store = inject(Store<AppState>)

	books$!: Observable<Book[]>;

	combinedBook$: Observable<any>;

	constructor() {
		this.books$ = this.store.select(selectBook)
		this.combinedBook$ = this.store.select(selectCombined)
	}

	pullBookTrigger() {
		this.books$.subscribe({
			next: (books) => (
				books.length === 0  ? this.store.dispatch(pullBookAction()) : false
			)
		})
	}

	logout() {
		this.store.dispatch(LogOutAction({ authInfo : InitialAuthState.authInfo }))
	}
}
