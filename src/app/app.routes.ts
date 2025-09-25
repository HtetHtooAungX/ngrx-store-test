import { Routes } from '@angular/router';
import { FormMainComponent } from './components/form-main/form-main.component';
import { TaskComponent } from './components/task/task.component';
import { UpdateTaskFormComponent } from './components/update-task-form/update-task-form.component';
import { AppComponent } from './app.component';
import { ReactiveFormComponent } from './components/reactive-form/reactive-form.component';
import { BookComponent } from './components/book/book.component';
import { LoginComponent } from './components/login/login.component';
import { BookPaginationComponent } from './components/book-pagination/book-pagination.component';
import { BookUploadComponent } from './components/book-upload/book-upload.component';

export const routes: Routes = [
    {
        path : '',
        component : LoginComponent
    },
    {
        path : 'tasks',
        component : AppComponent,
        children : [
            {
                path: '',
                loadComponent : () => import('./components/form-main/form-main.component')
                                    .then(mod => mod.FormMainComponent)
            },
            {
                path : ':id',
                loadComponent : () => import('./components/update-task-form/update-task-form.component')
                                    .then(mod => mod.UpdateTaskFormComponent)
            }
        ]
    },
    {
        path : 'book',
        component: BookPaginationComponent
    },
    {
        path : 'bookUpload',
        children : [
            {
                path: '',
                loadComponent : () => import('./components/book-upload/book-upload.component')
                                    .then(mod => mod.BookUploadComponent)
            },
            {
                path : ':id',
                loadComponent : () => import('./components/book-upload/book-upload-detail/book-upload-detail.component')
                                    .then(mod => mod.BookUploadDetailComponent)
            }
        ]
    }
];
