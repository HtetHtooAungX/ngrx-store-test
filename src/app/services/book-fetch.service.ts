import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { catchError, Observable, throwError } from 'rxjs';
import { selectAuth } from '../ngrx/selector/book.selector';
import { PageRequest } from '../ds/pagerequest.ds';
import { Book } from '../ds/book.ds';
import { PageResult } from '../ds/pageresult.ds';
import { BookUpload } from '../ds/bookupload.ds';

@Injectable({
	providedIn: 'root'
})
export class BookFetchService {

	token!:string | undefined

	private readonly URL = "http://localhost:8080/api/book/find";

	private readonly UPLOAD_URL = "http://localhost:8080/api/bookupload";

	private readonly http = inject(HttpClient)

	private readonly store = inject(Store)

	constructor() { 
		this.store.select(selectAuth).subscribe(
			(data) => this.token = data?.token
		)
	}

	getAllBook():Observable<Book[]> {
		return this.http.get<Book[]>(this.URL, {
			headers : {
				Authorization: `Bearer ${this.token}`
			}
		})
	}

	getBookWithPagination(pagerRequest: PageRequest):Observable<PageResult<Book>> {
		let reqUrl =`${this.URL}/${pagerRequest.currentPage}/${pagerRequest.size}`;
		if (pagerRequest.colName) {
			reqUrl = reqUrl.concat(`/${pagerRequest.colName}`)
			if (pagerRequest.desc) {
				reqUrl = reqUrl.concat(`/${pagerRequest.desc}`)
			}
		}
		return this.http.get<PageResult<Book>>(reqUrl)
	}

	saveBookUpload(bookupload: BookUpload): Observable<BookUpload> {
		return this.http.post<BookUpload>(this.UPLOAD_URL.concat('/save'), bookupload);
	}

	getBookUploadWithPagination(pagerRequest: PageRequest):Observable<PageResult<BookUpload>> {
		let reqUrl =`${this.UPLOAD_URL}/find/${pagerRequest.currentPage}/${pagerRequest.size}`;
		if (pagerRequest.colName) {
			reqUrl = reqUrl.concat(`/${pagerRequest.colName}`)
			if (pagerRequest.desc) {
				reqUrl = reqUrl.concat(`/${pagerRequest.desc}`)
			}
		}
		return this.http.get<PageResult<BookUpload>>(reqUrl)
	}

	findBookUploadById(id: number):Observable<BookUpload> {
		let reqUrl =`${this.UPLOAD_URL}/find/${id}`;
		return this.http.get<BookUpload>(reqUrl)
	}
}
