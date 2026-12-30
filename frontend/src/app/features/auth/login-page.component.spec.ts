import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, Router } from '@angular/router';
import { LoginPageComponent } from './login-page.component';

describe('Booking sign-in', () => {
  it('returns the customer to their device and multiple selected problems', () => {
    const query = { device: 'MOBILE', issue: ['DISPLAY_SCREEN', 'POWER_BATTERY'] };
    TestBed.configureTestingModule({
      imports: [LoginPageComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { queryParamMap: convertToParamMap(query) } },
        },
      ],
    });
    const http = TestBed.inject(HttpTestingController);
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    const component = TestBed.createComponent(LoginPageComponent).componentInstance;
    component.loginForm.setValue({ email: 'customer@example.test', password: 'sample' });
    component.onSubmit();
    http
      .expectOne('/api/auth/login')
      .flush({
        fullName: 'Customer',
        email: 'customer@example.test',
        role: 'CUSTOMER',
        token: 'example',
      });
    expect(navigate).toHaveBeenCalledWith(['/book'], { queryParams: query });
    http.verify();
  });

  it('preserves device and problem query params across registration to login', () => {
    const query = { device: 'MOBILE', issue: ['DISPLAY_SCREEN', 'POWER_BATTERY'] };
    TestBed.configureTestingModule({
      imports: [LoginPageComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              data: { initialMode: 'register' },
              queryParamMap: convertToParamMap(query),
            },
          },
        },
      ],
    });
    const http = TestBed.inject(HttpTestingController);
    const router = TestBed.inject(Router);
    vi.spyOn(router, 'url', 'get').mockReturnValue(
      '/register?device=MOBILE&issue=DISPLAY_SCREEN&issue=POWER_BATTERY',
    );
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    const fixture = TestBed.createComponent(LoginPageComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    // Verify account creation phone input restricts placeholder & value to 10 digits only
    const phoneInput = (fixture.nativeElement as HTMLElement).querySelector(
      'input[formControlName="phone"]',
    ) as HTMLInputElement;
    expect(phoneInput.getAttribute('maxlength')).toBe('10');
    expect(phoneInput.getAttribute('placeholder')).toBe('9876543210');

    component.registerForm.controls.phone.setValue('+91 9876543210');
    expect(component.registerForm.controls.phone.hasError('invalidTenDigitPhone')).toBe(true);

    phoneInput.value = '+91-9876543210';
    phoneInput.dispatchEvent(new Event('input'));
    expect(component.registerForm.controls.phone.value).toBe('9198765432');

    component.registerForm.patchValue({
      fullName: 'Riya Mehta',
      phone: '9876543210',
      email: 'riya@example.test',
      password: 'password123',
      confirmPassword: 'password123',
      verificationTrackingCode: '',
    });
    expect(component.registerForm.controls.password.hasError('weakPassword')).toBe(true);

    component.registerForm.patchValue({
      password: 'Password@123',
      confirmPassword: 'Password@123',
    });
    expect(component.registerForm.controls.password.valid).toBe(true);

    const hostEl = fixture.nativeElement as HTMLElement;
    expect(hostEl.querySelector('input[formControlName="verificationJobNumber"]')).toBeNull();
    expect(hostEl.querySelector('input[formControlName="verificationTrackingCode"]')).not.toBeNull();

    // Verify OTP button is hidden until the user enters an OTP value
    expect(hostEl.querySelector('[data-testid="verify-email-otp-btn"]')).toBeNull();

    // Submitting without requesting Email OTP must block and call zero register APIs
    component.onRegisterSubmit();
    http.expectNone('/api/auth/register');

    component.onSendRegistrationOtp();
    const otpReq = http.expectOne('/api/auth/register/email-otp');
    expect(otpReq.request.body).toEqual({ email: 'riya@example.test', fullName: 'Riya Mehta' });
    otpReq.flush({
      email: 'riya@example.test',
      otpToken: 'signed-otp-token-1',
      expiresAt: '2026-12-20T10:10:00Z',
    });

    // Entering OTP reveals Verify OTP button; clicking Verify OTP checks backend without consuming token
    component.registerForm.controls.emailOtp.setValue('482915');
    fixture.detectChanges();
    const verifyBtn = hostEl.querySelector<HTMLButtonElement>('[data-testid="verify-email-otp-btn"]')!;
    expect(verifyBtn).not.toBeNull();
    expect(verifyBtn.textContent?.trim()).toBe('Verify OTP');

    verifyBtn.click();
    const verifyReq = http.expectOne('/api/auth/register/verify-email-otp');
    expect(verifyReq.request.body).toEqual({
      email: 'riya@example.test',
      emailOtp: '482915',
      otpToken: 'signed-otp-token-1',
    });
    verifyReq.flush(
      { message: 'Incorrect email verification OTP. Please check your inbox and try again.' },
      { status: 400, statusText: 'Bad Request' },
    );
    fixture.detectChanges();
    expect(hostEl.textContent).toContain('Incorrect email verification OTP.');
    expect(hostEl.querySelector('[data-testid="otp-verified-banner"]')).toBeNull();

    // Test successful verification banner and Verified state
    verifyBtn.click();
    http.expectOne('/api/auth/register/verify-email-otp').flush({
      email: 'riya@example.test',
      verified: true,
    });
    fixture.detectChanges();
    expect(hostEl.querySelector('[data-testid="verify-email-otp-btn"]')?.textContent?.trim()).toBe(
      'Verified',
    );
    expect(hostEl.querySelector('[data-testid="otp-verified-banner"]')?.textContent).toContain(
      'riya@example.test',
    );

    // Editing OTP resets Verified state back to Verify OTP; clearing OTP hides Verify OTP button
    component.registerForm.controls.emailOtp.setValue('111111');
    fixture.detectChanges();
    expect(hostEl.querySelector('[data-testid="verify-email-otp-btn"]')?.textContent?.trim()).toBe(
      'Verify OTP',
    );
    expect(hostEl.querySelector('[data-testid="otp-verified-banner"]')).toBeNull();

    // Resend OTP clears the field and hides Verify OTP until new code is entered
    component.onSendRegistrationOtp();
    http.expectOne('/api/auth/register/email-otp').flush({
      email: 'riya@example.test',
      otpToken: 'signed-otp-token-2',
      expiresAt: '2026-12-20T10:15:00Z',
    });
    fixture.detectChanges();
    expect(component.registerForm.controls.emailOtp.value).toBe('');
    expect(hostEl.querySelector('[data-testid="verify-email-otp-btn"]')).toBeNull();

    // Verify new OTP and create account
    component.registerForm.controls.emailOtp.setValue('482915');
    fixture.detectChanges();
    hostEl.querySelector<HTMLButtonElement>('[data-testid="verify-email-otp-btn"]')!.click();
    http.expectOne('/api/auth/register/verify-email-otp').flush({
      email: 'riya@example.test',
      verified: true,
    });
    fixture.detectChanges();

    component.onRegisterSubmit();
    const registerReq = http.expectOne('/api/auth/register');
    expect(registerReq.request.body).toEqual({
      fullName: 'Riya Mehta',
      phone: '9876543210',
      email: 'riya@example.test',
      password: 'Password@123',
      emailOtp: '482915',
      otpToken: 'signed-otp-token-2',
      verificationTrackingCode: null,
    });
    registerReq.flush({
      email: 'riya@example.test',
      fullName: 'Riya Mehta',
      role: 'CUSTOMER',
    });

    expect(navigate).toHaveBeenCalledWith(['/login'], {
      queryParams: query,
      state: { prefillEmail: 'riya@example.test' },
    });
    http.verify();
  });
});
