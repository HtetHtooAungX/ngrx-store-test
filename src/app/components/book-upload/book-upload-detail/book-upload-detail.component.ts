import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from '../../../ngrx/reducer/taskReducer';
import { selectBookUploadState, selectBookUploadStateById } from '../../../ngrx/selector/book.selector';
import { BookUpload } from '../../../ds/bookupload.ds';
import { tap } from 'rxjs';
import { BookFetchService } from '../../../services/book-fetch.service';

@Component({
    selector: 'app-book-upload-detail',
    imports: [],
    templateUrl: './book-upload-detail.component.html',
    styleUrl: './book-upload-detail.component.scss'
})
export class BookUploadDetailComponent {

    id!: number
    bookUpload!: BookUpload
    imgUrl!: string

    private readonly route = inject(ActivatedRoute)
    private readonly store = inject(Store<AppState>)
    private readonly service = inject(BookFetchService)

    constructor() {
        this.id = Number(this.route.snapshot.paramMap.get('id'));
        this.service.findBookUploadById(this.id).pipe(
            tap((book) => {
                this.bookUpload = book
                this.imgUrl = `data:${this.bookUpload.fileType};base64,${this.bookUpload.image}`
            })
        ).subscribe();
        
    }
}
