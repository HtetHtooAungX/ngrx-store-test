import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AppState } from '../../ngrx/reducer/taskReducer';
import { Store } from '@ngrx/store';
import { selectTaskById } from '../../ngrx/selector/task.selector';
import { map, tap } from 'rxjs';
import { ReactiveFormComponent } from '../reactive-form/reactive-form.component';
import { Task } from '../../ds/task.ds';

@Component({
  selector: 'app-update-task-form',
  imports: [ ReactiveFormComponent ],
  templateUrl: './update-task-form.component.html',
  styleUrl: './update-task-form.component.scss'
})
export class UpdateTaskFormComponent {

  private readonly route = inject(ActivatedRoute)

  store = inject(Store<AppState>)

  taskId!: number

  task!: Task | undefined

  ngOnInit() {
    // this.route.paramMap.pipe(
    //     tap(param => this.taskId = parseInt(param.get('id') as string))
    //   ).subscribe()

    this.taskId = Number(this.route.snapshot.paramMap.get('id'))

    this.store.select(selectTaskById(this.taskId)).pipe(
        tap(task => this.task = task)
    ).subscribe()
  }
}
