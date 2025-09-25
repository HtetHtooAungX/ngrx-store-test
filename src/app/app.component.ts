import { Component, HostListener, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { selectTask } from './ngrx/selector/task.selector';
import { Store } from '@ngrx/store';
import { AppState } from './ngrx/reducer/taskReducer';
import { combineLatestAll, debounce, distinctUntilChanged, exhaustMap, fromEvent, interval, map, of, scan, switchMap, take, takeWhile, tap } from 'rxjs';

@Component({
	selector: 'app-root',
	imports: [RouterOutlet],
	templateUrl: './app.component.html',
	styleUrl: './app.component.scss'
})
export class AppComponent {
	title = 'ngrx-store-test';

	private readonly store = inject(Store<AppState>)


	constructor() {
		of(
			{ engineVersion: '1.1.0', transmissionVersion: '1.2.0' },
			{ engineVersion: '1.1.0', transmissionVersion: '1.4.0' },
			{ engineVersion: '1.3.0', transmissionVersion: '1.4.0' },
			{ engineVersion: '1.3.0', transmissionVersion: '1.5.0' },
			{ engineVersion: '2.0.0', transmissionVersion: '1.5.0' }
		)
			.pipe(distinctUntilChanged(
				(prev, curr) => prev.engineVersion === curr.engineVersion && prev.transmissionVersion === prev.transmissionVersion
			))
			.subscribe(console.log);

		// const clicks = fromEvent(document, 'click');
		// const result = clicks.pipe(switchMap(() => interval(1000)));
		// result.subscribe(x => console.log(x));

		// this.store.select(selectTask).pipe(
		// 	tap(tasks => console.log(tasks)
		// 	)
		// ).subscribe()
		// sessionStorage.clear()
	}

	// @HostListener('window:beforeunload', ['$event'])
	// beforeUnloadHandler(event: Event) {
	// 	this.store.select(selectTask).subscribe(
	// 		tasks => sessionStorage.setItem("tasks", JSON.stringify(tasks))
	// 	)
	// }

	// @HostListener('submit', ['$event'])
	// formIntercepter(event: Event) {
	// 	console.log('submitted');
	// }
}
