import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { signal } from "@angular/core";
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from "@angular/forms";
import { HttpErrorResponse } from "@angular/common/http";

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  route = inject(ActivatedRoute);
  private auth = inject(AuthService);
  private router = inject(Router);

  form = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(6)] }),
    remember: new FormControl(false, { nonNullable: true }),
  });

  loading = signal(false);
  serverError = signal<string | null>(null);
  showPassword = signal(false);

  readonly artIcons = ['i-corn', 'i-milk', 'i-bread', 'i-snack'];

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.serverError.set(null);

    const { email, password, remember } = this.form.getRawValue();

    this.auth.login(email,password,remember).subscribe({
      next: () => {
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/village';
        this.router.navigateByUrl(returnUrl);
      },
      error: (err: HttpErrorResponse) => {
        this.loading.set(false)
        this.serverError.set(err.error?.error?.message ?? 'שגיאה בשרת. נסו שוב מאוחר יותר.')
      }
    })
  }
}
