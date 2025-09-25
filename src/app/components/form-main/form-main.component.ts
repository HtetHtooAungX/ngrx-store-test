import { Component, inject } from '@angular/core';
import { ReactiveFormComponent } from '../reactive-form/reactive-form.component';
import { AppState } from '../../ngrx/reducer/taskReducer';
import { Store } from '@ngrx/store';
import { selectTask } from '../../ngrx/selector/task.selector';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { deleteTaskAction } from '../../ngrx/action/task.action';
import { RouterLink } from '@angular/router';
import { Task } from '../../ds/task.ds';

@Component({
  selector: 'app-form-main',
  imports: [ ReactiveFormComponent, AsyncPipe, RouterLink ],
  templateUrl: './form-main.component.html',
  styleUrl: './form-main.component.scss'
})
export class FormMainComponent {

	tasks$: Observable<Task[]>

	store = inject(Store<AppState>)

	constructor() {
		this.tasks$ = this.store.select(selectTask)
	}

	deleteTask(id : number) {
		this.store.dispatch(deleteTaskAction({id}))
	}
}
