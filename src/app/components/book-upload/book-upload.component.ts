import { Component, inject } from '@angular/core';
import { combineLatest, Observable, Observer, tap } from 'rxjs';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzUploadFile, NzUploadModule } from 'ng-zorro-antd/upload';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BookUpload } from '../../ds/bookupload.ds';
import { Store } from '@ngrx/store';
import { AppState } from '../../ngrx/reducer/taskReducer';
import { LogOutAction, pullBookUploadWithPaginationAction, saveBookUploadAction } from '../../ngrx/action/task.action';
import { selectAuth, selectBookUploadState } from '../../ngrx/selector/book.selector';
import { Router } from '@angular/router';
import { AuthInfo } from '../../ds/authInfo.ds';

@Component({
    selector: 'app-book-upload',
    imports: [ReactiveFormsModule, NzButtonModule, NzIconModule, NzUploadModule, NzFormModule, NzInputModule],
    templateUrl: './book-upload.component.html',
    styleUrl: './book-upload.component.scss'
})
export class BookUploadComponent {

    loading!: boolean;
    bookUploads!: BookUpload[]
    currentPage!: number
    size!: number
    totalItems!: number
    totalPages!: number
    links!: number[]
    authInfo!: AuthInfo

    avatarUrl!: string
    fileType!: string

    uploadForm!: FormGroup
    searchForm!: FormGroup

    private readonly messageService = inject(NzMessageService);
    private readonly store = inject(Store<AppState>)
    private readonly fb = inject(FormBuilder);
    private readonly router = inject(Router)

    constructor() {
        this.selectFromStore();
        this.invoke(0);
    }

    private selectFromStore() {
        combineLatest([
            this.store.select(selectBookUploadState),
            this.store.select(selectAuth)
        ]).pipe(
            tap(([bookUploadState, authState]) => {
                this.bookUploads = bookUploadState.books;
                this.currentPage = bookUploadState.currentPage;
                this.size = bookUploadState.size;
                this.totalItems = bookUploadState.totalItems;
                this.totalPages = bookUploadState.totalPages;
                this.links = bookUploadState.links;
                this.loading = bookUploadState.isLoading;
                this.authInfo = authState
                this.prepareForm();
                this.subscribeToValueChange();
            })
        ).subscribe();
    }

    private prepareForm() {
        this.searchForm = this.fb.group({
            size: [this.size, [Validators.required]],
            colName: ['default', [Validators.required]],
            descending: [false, [Validators.required]]
        });

        this.uploadForm = this.fb.group({
            name: ['', [Validators.required]],
            author: ['', [Validators.required]]
        });
    }

    private subscribeToValueChange() {
        Object.keys(this.searchForm.controls).forEach(
            controlName => this.searchForm.get(controlName)?.valueChanges.subscribe(() => this.invoke(0))
        );
    }

    invoke(requestedPage: number) {
        (this.reqColName?.value === 'default') ?
            this.store.dispatch(pullBookUploadWithPaginationAction({
                pageRequest: {
                    currentPage: requestedPage,
                    size: this.reqSize?.value
                }
            }))
            :
            this.store.dispatch(pullBookUploadWithPaginationAction({
                pageRequest: {
                    currentPage: requestedPage,
                    size: this.reqSize?.value,
                    colName: this.reqColName?.value,
                    desc: this.reqDescending?.value
                }
            }))
    }

    beforeUpload = (file: NzUploadFile): Observable<boolean> =>
        new Observable((observer: Observer<boolean>) => {
            const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
            if (!isJpgOrPng) {
                this.messageService.error('You can only upload JPG file!');
                observer.complete();
                return;
            }

            const isLt3M = file.size! / 1024 / 1024 < 3;
            if (!isLt3M) {
                this.messageService.error('Image must smaller than 3MB!');
                observer.complete();
                return;
            }

            const reader = new FileReader();
            reader.readAsDataURL(file as any);
            reader.onload = () => {
                reader.DONE ?
                    this.avatarUrl = reader.result as string : null

                console.log(this.avatarUrl);


                this.fileType = file.type as string
            }

            observer.next(isJpgOrPng && isLt3M);
            observer.complete();
        });


    handleUpload = () => {
        if (this.uploadForm.valid) {
            const upload: BookUpload = {
                name: this.bookName?.value,
                author: this.bookAuthor?.value,
                image: this.avatarUrl?.split(",")[1].toString() as string,
                fileType: this.fileType
            }

            console.log(upload);
            this.store.dispatch(saveBookUploadAction({ book: upload }))
            this.uploadForm.reset();
            this.avatarUrl = ''
        }
    }

    showMore(id: any) {
        this.router.navigateByUrl(`/bookUpload/${id}`)
    }

    redirect() {
        this.router.navigateByUrl('/tasks')
    }

    logout() {
        this.store.dispatch(LogOutAction({ authInfo: this.authInfo }))
    }

    get bookName() {
        return this.uploadForm.get('name')
    }

    get bookAuthor() {
        return this.uploadForm.get('author')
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
