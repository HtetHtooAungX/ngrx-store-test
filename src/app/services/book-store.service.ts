import { inject, Injectable } from '@angular/core';
import { BookFetchService } from './book-fetch.service';
import { Store } from '@ngrx/store';
import { AppState } from '../ngrx/reducer/taskReducer';

@Injectable({
	providedIn: 'root'
})
export class BookStoreService {

	private readonly fetchService = inject(BookFetchService)

	private store = inject(Store<AppState>)

	constructor() {
	 }
}
