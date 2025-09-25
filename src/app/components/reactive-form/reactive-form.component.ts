import { Component, inject, Input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AppState } from '../../ngrx/reducer/taskReducer';
import { Store } from '@ngrx/store';
import { addTaskAction, updateTaskAction } from '../../ngrx/action/task.action';
import { selectTaskLength } from '../../ngrx/selector/task.selector';
import { map, Observable, tap } from 'rxjs';
import { Router, RouterLink } from '@angular/router';
import { Task } from '../../ds/task.ds';

@Component({
	selector: 'app-reactive-form',
	imports: [ReactiveFormsModule],
	templateUrl: './reactive-form.component.html',
	styleUrl: './reactive-form.component.scss'
})
export class ReactiveFormComponent {

	private readonly router = inject(Router)

	private readonly formBuilder = inject(FormBuilder)

	store = inject(Store<AppState>)

	@Input()
	task!: Task | undefined

	taskLength$: Observable<number> = this.store.select(selectTaskLength);

	taskForm!: FormGroup

	constructor() {
		console.log(this.task);
	}

	ngOnInit() {
		this.taskForm = this.createTaskForm();
		console.log("form : ", this.taskForm);
		if(!this.task) {
			this.setTaskLength();
		}
	}

	createTaskForm() {
		return this.formBuilder.group({
			id: [this.task?.id],
			name: [this.task?.name ? this.task.name : '', [Validators.required]],
			description: [this.task?.description ? this.task.description : '', [Validators.required]]
		})
	}

	setTaskLength() {
		this.taskLength$.pipe().subscribe(value => {
			const control = this.taskForm.get('id');
			control?.setValue(value+1);
			control?.updateValueAndValidity();
		});
	}

	submitFormAction() {
		if (this.taskForm.valid) {
			this.store.dispatch(addTaskAction({ task: this.taskForm.value }));
			this.taskForm.reset();
			this.setTaskLength();
		}
	}

	updateFormAction() {
		if (this.taskForm.valid) {
			this.store.dispatch(updateTaskAction({ task : this.taskForm.value }))
			this.router.navigateByUrl("/tasks")
		}
	}

	goBack() {
		this.task ? this.router.navigateByUrl('/tasks') : this.router.navigateByUrl('/bookUpload')
	}

	get id() {
		return this.taskForm.get('id');
	}

	get name() {
		return this.taskForm.get('name');
	}

	get description() {
		return this.taskForm.get('description')
	}
}
