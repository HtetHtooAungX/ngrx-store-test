import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AppState } from '../../ngrx/reducer/taskReducer';
import { loginAction } from '../../ngrx/action/task.action';
import { AuthService } from '../../services/auth.service';
import { tap } from 'rxjs';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
	loginForm!: FormGroup;

	private readonly formBuilder = inject(FormBuilder);
	private readonly store = inject(Store<AppState>);
	private readonly authService = inject(AuthService);

	constructor() {
		this.loginForm = this.formBuilder.group({
			username : ['alice', [Validators.required]],
			password : ['password', [Validators.required]]
		})
	}

	submitFormAction() {
		if (this.loginForm.valid) {
			let loginDto = this.loginForm.getRawValue()
			this.store.dispatch(loginAction({loginDto}))
		}
	}
}
