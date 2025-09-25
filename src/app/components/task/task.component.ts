import { Component, inject } from '@angular/core';
import { AppState } from '../../ngrx/reducer/taskReducer';
import { Store } from '@ngrx/store';
import { addTaskAction, deleteTaskAction, updateTaskAction } from '../../ngrx/action/task.action';
import { selectTaskById, selectTaskLength } from '../../ngrx/selector/task.selector';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { Task } from '../../ds/task.ds';

@Component({
  selector: 'app-task',
  imports: [ AsyncPipe ],
  templateUrl: './task.component.html',
  styleUrl: './task.component.scss'
})
export class TaskComponent {
  store = inject(Store<AppState>)

  taskLength$: Observable<number> = this.store.select(selectTaskLength);

  tasks!: Task[]

  constructor() {
    this.store.select('taskState').subscribe(taskState => this.tasks = taskState.tasks)
  }

  addTask() {
    const newTask = {
      id : this.tasks.length+1,
      name : "Add Task",
      description: "Add Testing"
    };
    this.store.dispatch(addTaskAction({task : newTask}))
    this.store.select(selectTaskById(1)).subscribe(
      {
        next: data => console.log(data)
      } 
    )
  }

  updateTask(task: Task) {
    const updatedTask = {
        ...task,
         name : "Update Task",
         description : "Update Testing"
    }
    this.store.dispatch(updateTaskAction({task: updatedTask}))
  }

  deleteTask(id: number) {
    this.store.dispatch(deleteTaskAction({id : id}))
  }
}

