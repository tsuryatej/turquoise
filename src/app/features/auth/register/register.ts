import { Component, ElementRef, ViewChild } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

declare const bootstrap: any;

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './register.html',
})
export class Register {

  @ViewChild('successToast') successToast!: ElementRef;

  nameRegex = /^[a-zA-Z\s]{3,50}$/;
  emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  form = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.pattern(this.nameRegex)]),
    email: new FormControl('', [Validators.required, Validators.pattern(this.emailRegex)]),
    password: new FormControl('', [Validators.required, Validators.pattern(this.passwordRegex)]),
    confirmPassword: new FormControl('', [Validators.required]),
  });

  get name() { return this.form.get('name'); }
  get email() { return this.form.get('email'); }
  get password() { return this.form.get('password'); }
  get confirmPassword() { return this.form.get('confirmPassword'); }

  constructor(private router: Router) { }

  showToast(): void {
    const toastEl = this.successToast.nativeElement;
    const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
    toast.show();
  }

  onSubmit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    if (this.password?.value !== this.confirmPassword?.value) {
      this.confirmPassword?.setErrors({ mismatch: true });
      return;
    }
    console.log(this.form.value);

    // Show toast then redirect
    this.showToast();
    setTimeout(() => this.router.navigate(['/login']), 3000);
  }
}