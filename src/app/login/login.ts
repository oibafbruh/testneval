import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../services/auth';
import { debounceTime } from 'rxjs/operators';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private fb = inject(FormBuilder);
  private auth = inject(Auth);

  loginForm: FormGroup;

  constructor() {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]]
    });

    this.loginForm.valueChanges
      .pipe(debounceTime(300))
      .subscribe(value => {
        console.log('Form value:', value);
      });

    this.loginForm.statusChanges
      .pipe(debounceTime(300))
      .subscribe(status => {
        console.log('Form status:', status);
      });

    this.username.valueChanges
      .pipe(debounceTime(300))
      .subscribe(value => {
        console.log('Username value:', value);
        console.log('Username errors:', this.username.errors);
      });
  }

  get username() {
    return this.loginForm.get('username')!;
  }

  validatorLog() {
    console.log('Form valid:', this.loginForm.valid);
    console.log('Form invalid:', this.loginForm.invalid);
    console.log('Username errors:', this.username.errors);
    console.log('Username touched:', this.username.touched);
    console.log('Username dirty:', this.username.dirty);
    console.log('Username value:', this.username.value);
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.auth.login(this.username.value);
      this.loginForm.reset();
    }
  }
}