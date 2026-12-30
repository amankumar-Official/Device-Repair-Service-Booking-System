import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { map, tap } from 'rxjs';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService, NotificationService } from '../../core/services';
import { ISSUE_TITLES, readSelection } from '../../core/models/repair-selection';
import {
  STANDARD_PASSWORD_HINT,
  strongPasswordValidator,
  tenDigitIndianPhoneValidator,
} from '../../shared/utils/formatters';

function passwordsMatchValidator(): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const pass = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    if (!confirm) {
      return null;
    }
    return pass === confirm ? null : { passwordMismatch: true };
  };
}

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPageComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly authService = inject(AuthService);
  private readonly notifications = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute, { optional: true });
  private readonly destroyRef = inject(DestroyRef);

  private readonly queryParamMap = this.route?.queryParamMap
    ? toSignal(this.route.queryParamMap, {
        initialValue: this.route.snapshot.queryParamMap,
      })
    : signal(this.route?.snapshot?.queryParamMap);

  protected readonly selection = computed(() => readSelection(this.queryParamMap()));
  protected readonly problemLabels = computed(() =>
    this.selection()?.issues.map((value) => ISSUE_TITLES[value]).join(' · '),
  );

  protected readonly isRegisterMode = signal<boolean>(
    this.route?.snapshot?.data?.['initialMode'] === 'register',
  );
  protected readonly hidePassword = signal<boolean>(true);
  protected readonly hideRegPassword = signal<boolean>(true);
  protected readonly submitting = signal<boolean>(false);
  protected readonly registerSubmitting = signal<boolean>(false);
  protected readonly passwordHint = STANDARD_PASSWORD_HINT;
  protected readonly otpSending = signal<boolean>(false);
  protected readonly otpVerifying = signal<boolean>(false);
  protected readonly otpVerified = signal<boolean>(false);
  protected readonly otpToken = signal<string>('');
  protected readonly otpSentToEmail = signal<string>('');
  protected readonly loginError = signal<string | null>(null);
  protected readonly registerError = signal<string | null>(null);

  readonly loginForm = this.fb.group({
    email: this.fb.control('', [Validators.required, Validators.email]),
    password: this.fb.control('', [Validators.required]),
  });

  readonly registerForm = this.fb.group(
    {
      fullName: this.fb.control('', [Validators.required, Validators.maxLength(120)]),
      phone: this.fb.control('', [
        Validators.required,
        Validators.minLength(10),
        Validators.maxLength(10),
        tenDigitIndianPhoneValidator(),
      ]),
      email: this.fb.control('', [
        Validators.required,
        Validators.email,
        Validators.maxLength(180),
      ]),
      emailOtp: this.fb.control('', [Validators.required, Validators.pattern(/^\d{6}$/)]),
      password: this.fb.control('', [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(100),
        strongPasswordValidator(),
      ]),
      confirmPassword: this.fb.control('', [Validators.required]),
      verificationTrackingCode: this.fb.control('', [Validators.maxLength(100)]),
    },
    { validators: passwordsMatchValidator() },
  );

  protected readonly otpEntered = toSignal(
    this.registerForm.controls.emailOtp.valueChanges.pipe(
      tap(() => {
        this.otpVerified.set(false);
      }),
      map((value) => (value ?? '').trim().length > 0),
    ),
    { initialValue: false },
  );

  constructor() {
    this.route?.data
      ?.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((data) => {
        const registerMode = data['initialMode'] === 'register';
        if (registerMode !== this.isRegisterMode()) {
          this.setRegisterMode(registerMode, false);
        }
      });

    const prefillEmail =
      this.router.currentNavigation?.()?.extras?.state?.['prefillEmail'] ??
      (typeof history !== 'undefined' ? (history.state as { prefillEmail?: unknown } | null)?.prefillEmail : undefined);
    if (typeof prefillEmail === 'string' && prefillEmail.trim()) {
      this.loginForm.patchValue({ email: prefillEmail.trim() });
    }

    this.registerForm.controls.email.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        const normalized = value.trim().toLowerCase();
        if (this.otpSentToEmail() && normalized !== this.otpSentToEmail()) {
          this.otpToken.set('');
          this.otpSentToEmail.set('');
          this.otpVerified.set(false);
          this.registerForm.controls.emailOtp.setValue('');
          this.registerForm.controls.emailOtp.markAsPristine();
          this.registerForm.controls.emailOtp.markAsUntouched();
        }
      });
  }

  setRegisterMode(registerMode: boolean, syncRoute = true): void {
    this.isRegisterMode.set(registerMode);
    this.loginError.set(null);
    this.registerError.set(null);
    this.otpToken.set('');
    this.otpSentToEmail.set('');
    this.otpVerified.set(false);
    if (!syncRoute) {
      return;
    }
    const targetPath = registerMode ? '/register' : '/login';
    const currentPath = (this.router.url ?? '').split('?')[0].split('#')[0];
    const routeKey = registerMode ? 'register' : 'login';
    if (currentPath !== targetPath && this.router.config.some((route) => route.path === routeKey)) {
      void this.router.navigate([targetPath], { queryParamsHandling: 'preserve' });
    }
  }

  onSendRegistrationOtp(): void {
    this.registerError.set(null);
    const emailControl = this.registerForm.controls.email;
    if (emailControl.invalid || this.otpSending()) {
      emailControl.markAsTouched();
      return;
    }

    const email = emailControl.value.trim().toLowerCase();
    const fullName = this.registerForm.controls.fullName.value.trim();
    this.otpSending.set(true);
    this.otpVerified.set(false);
    this.authService
      .sendRegistrationEmailOtp({
        email,
        ...(fullName ? { fullName } : {}),
      })
      .subscribe({
        next: (res) => {
          this.otpSending.set(false);
          this.otpToken.set(res.otpToken);
          this.otpSentToEmail.set(res.email);
          this.registerForm.controls.emailOtp.setValue('');
          this.registerForm.controls.emailOtp.markAsPristine();
          this.registerForm.controls.emailOtp.markAsUntouched();
          this.notifications.success(
            `Verification OTP sent to ${res.email}. Please check your email inbox.`,
          );
        },
        error: (err) => {
          this.otpSending.set(false);
          this.registerError.set(
            this.notifications.extractErrorMessage(
              err,
              'Could not send email verification OTP. Please check your email or SMTP setup.',
            ),
          );
        },
      });
  }

  onVerifyRegistrationOtp(): void {
    this.registerError.set(null);
    const emailControl = this.registerForm.controls.email;
    const otpControl = this.registerForm.controls.emailOtp;
    const email = emailControl.value.trim().toLowerCase();

    if (emailControl.invalid) {
      emailControl.markAsTouched();
      return;
    }
    if (!this.otpToken() || email !== this.otpSentToEmail()) {
      this.registerError.set('Click Send OTP first and enter the 6-digit OTP sent to your email.');
      return;
    }
    if (otpControl.invalid) {
      otpControl.markAsTouched();
      return;
    }
    if (this.otpVerifying() || this.otpVerified()) {
      return;
    }

    this.otpVerifying.set(true);
    this.authService
      .verifyRegistrationEmailOtp({
        email,
        emailOtp: otpControl.value.trim(),
        otpToken: this.otpToken(),
      })
      .subscribe({
        next: (res) => {
          this.otpVerifying.set(false);
          this.otpVerified.set(Boolean(res.verified));
          this.notifications.success(`Email OTP verified for ${res.email}.`);
        },
        error: (err) => {
          this.otpVerifying.set(false);
          this.otpVerified.set(false);
          this.registerError.set(
            this.notifications.extractErrorMessage(
              err,
              'Incorrect email verification OTP. Please check your inbox and try again.',
            ),
          );
        },
      });
  }

  onRegisterPhoneInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const digitsOnly = input.value.replace(/\D+/g, '').slice(0, 10);
    if (digitsOnly !== input.value) {
      input.value = digitsOnly;
    }
    if (this.registerForm.controls.phone.value !== digitsOnly) {
      this.registerForm.controls.phone.setValue(digitsOnly);
    }
  }

  onSubmit(): void {
    this.loginError.set(null);
    if (this.loginForm.invalid || this.submitting()) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const raw = this.loginForm.getRawValue();
    this.submitting.set(true);
    this.authService
      .login({
        email: raw.email.trim(),
        password: raw.password,
      })
      .subscribe({
        next: (res) => {
          this.submitting.set(false);
          this.notifications.success(`Signed in as ${res.fullName}.`, 2200);
          const chosen = this.selection();
          if (res.role === 'CUSTOMER' && chosen) {
            void this.router.navigate(['/book'], { queryParams: chosen.query });
            return;
          }
          const returnUrl = this.route?.snapshot?.queryParamMap?.get('returnUrl');
          if (returnUrl && returnUrl.startsWith('/') && !returnUrl.startsWith('//')) {
            void this.router.navigateByUrl(returnUrl);
            return;
          }
          const destination =
            res.role === 'ADMIN'
              ? '/dashboard'
              : res.role === 'TECHNICIAN'
                ? '/workbench'
                : '/my-requests';
          void this.router.navigateByUrl(destination);
        },
        error: (err) => {
          this.submitting.set(false);
          this.loginError.set(
            this.notifications.extractErrorMessage(err, 'Invalid email or password.'),
          );
        },
      });
  }

  onRegisterSubmit(): void {
    this.registerError.set(null);
    if (!this.otpToken() || this.registerForm.controls.email.value.trim().toLowerCase() !== this.otpSentToEmail()) {
      this.registerForm.controls.email.markAsTouched();
      this.registerForm.controls.emailOtp.markAsTouched();
      this.registerError.set('Click Send OTP and enter the 6-digit OTP sent to your email.');
      return;
    }
    if (this.registerForm.invalid || this.registerSubmitting()) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const raw = this.registerForm.getRawValue();
    this.registerSubmitting.set(true);
    this.authService
      .registerCustomer({
        fullName: raw.fullName.trim(),
        phone: raw.phone.trim(),
        email: raw.email.trim(),
        password: raw.password,
        emailOtp: raw.emailOtp.trim(),
        otpToken: this.otpToken(),
        verificationTrackingCode: raw.verificationTrackingCode.trim() || null,
      })
      .subscribe({
        next: (res) => {
          this.registerSubmitting.set(false);
          this.otpToken.set('');
          this.otpSentToEmail.set('');
          this.otpVerified.set(false);
          this.registerForm.reset({
            fullName: '',
            phone: '',
            email: '',
            emailOtp: '',
            password: '',
            confirmPassword: '',
            verificationTrackingCode: '',
          });
          const chosen = this.selection();
          this.setRegisterMode(false, false);
          this.loginForm.patchValue({ email: res.email, password: '' });
          this.notifications.success(
            `Account created for ${res.fullName}. Please sign in to continue.`,
          );
          if (this.router.url.startsWith('/register')) {
            void this.router.navigate(['/login'], {
              ...(chosen ? { queryParams: chosen.query } : {}),
              state: { prefillEmail: res.email },
            });
          }
        },
        error: (err) => {
          this.registerSubmitting.set(false);
          this.registerError.set(
            this.notifications.extractErrorMessage(
              err,
              'Could not create customer account. Please review your details.',
            ),
          );
        },
      });
  }
}
