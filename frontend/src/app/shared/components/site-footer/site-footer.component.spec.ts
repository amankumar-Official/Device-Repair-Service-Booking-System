import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '../../../core/services';
import { InfoPageComponent } from '../../../features/info/info-page.component';
import { SiteFooterComponent } from './site-footer.component';

describe('SiteFooterComponent & InfoPageComponent', () => {
  let httpMock: HttpTestingController;
  let authService: AuthService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SiteFooterComponent, InfoPageComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    authService = TestBed.inject(AuthService);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('uses Services heading and renders clean role-aware footer links', () => {
    const fixture = TestBed.createComponent(SiteFooterComponent);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.tv-footer-col h3')?.textContent?.trim()).toBe('Services');
    expect(el.textContent).not.toContain('Repair Services');
    expect(el.textContent).toContain('Quick Links');
    expect(el.textContent).toContain('Company');
    expect(el.textContent).not.toContain('Need a device fixed at home?');
    expect(el.textContent).not.toContain('10:00 AM – 6:00 PM IST');
    expect(el.textContent).not.toContain('OTP-Verified Quotes');
    expect(el.textContent).not.toContain('Privacy Policy');
    expect(el.textContent).not.toContain('Terms & Service');
    expect(el.textContent).not.toContain('How It Works');
    expect(el.textContent).not.toContain('FAQs');
    expect(el.textContent).not.toContain('Sign In');
    expect(el.querySelector('a[href="/track"]')?.textContent?.trim()).toBe('Track Repair');
    expect(el.querySelector('a[href="/login?device=MOBILE"]')?.textContent?.trim()).toBe(
      'Mobile Repair',
    );
    expect(el.querySelector('a[href="/about"]')?.textContent?.trim()).toBe('About Us');
    expect(el.querySelector('a[href="/contact"]')).toBeNull();
    expect(el.textContent).not.toContain('Contact Us');
    expect(el.querySelector('a[href="/help"]')?.textContent?.trim()).toBe('Help & Feedback');

    authService.login({ email: 'ananya@example.test', password: 'secret' }).subscribe();
    httpMock.expectOne('/api/auth/login').flush({
      token: 'cust-jwt',
      email: 'ananya@example.test',
      fullName: 'Ananya Sharma',
      role: 'CUSTOMER',
    });
    fixture.detectChanges();
    expect(el.querySelector('a[href="/book?device=MOBILE"]')).not.toBeNull();
    expect(el.textContent).toContain('My Requests');

    authService.login({ email: 'rohan@techvisit.test', password: 'secret' }).subscribe();
    httpMock.expectOne('/api/auth/login').flush({
      token: 'tech-jwt',
      email: 'rohan@techvisit.test',
      fullName: 'Rohan Verma',
      role: 'TECHNICIAN',
    });
    fixture.detectChanges();
    expect(el.querySelector('.tv-footer-col a[href="/workbench"]')?.textContent?.trim()).toBe(
      'Workbench',
    );
    expect(el.querySelector('.tv-footer-col h3')?.textContent?.trim()).toBe('Quick Links');
  });

  it('renders About TechVisit and working Help & feedback form', () => {
    const fixture = TestBed.createComponent(InfoPageComponent);
    const el = fixture.nativeElement as HTMLElement;

    fixture.componentRef.setInput('topic', 'about');
    fixture.detectChanges();
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('About TechVisit');
    expect(el.textContent).toContain('replace phone-tag scheduling and paper job cards');

    fixture.componentRef.setInput('topic', 'help');
    fixture.detectChanges();
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('Help & feedback');
    expect(el.textContent).toContain('FAQs');
    expect(el.textContent).toContain('Get in touch');

    const submitBtn = el.querySelector('[data-testid="feedback-submit-btn"]') as HTMLButtonElement;
    submitBtn.click();
    fixture.detectChanges();
    expect(el.querySelector('[data-testid="feedback-error"]')).not.toBeNull();

    fixture.componentInstance.feedbackForm.setValue({
      name: 'Ananya Sharma',
      email: 'ananya@example.com',
      category: 'Question',
      subject: 'Visit window',
      message: 'Can I book for tomorrow morning?',
    });
    submitBtn.click();
    const req = httpMock.expectOne('/api/public/feedback');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      name: 'Ananya Sharma',
      email: 'ananya@example.com',
      category: 'Question',
      subject: 'Visit window',
      message: 'Can I book for tomorrow morning?',
    });
    req.flush({ sent: true, message: 'Thank you! Your message has been sent.' });
    fixture.detectChanges();
    expect(el.querySelector('[data-testid="feedback-success"]')?.textContent).toContain(
      'Thank you! Your message has been sent.',
    );

    fixture.componentInstance.feedbackForm.setValue({
      name: 'Ananya Sharma',
      email: 'ananya@example.com',
      category: 'Feedback',
      subject: 'App feedback',
      message: 'Very easy to track!',
    });
    submitBtn.click();
    httpMock
      .expectOne('/api/public/feedback')
      .flush({ message: 'Support messaging is not configured yet.' }, { status: 503, statusText: 'Service Unavailable' });
    fixture.detectChanges();
    expect(el.querySelector('[data-testid="feedback-error"]')?.textContent).toContain(
      'Support messaging is not configured yet.',
    );
    expect(fixture.componentInstance.feedbackForm.controls.message.value).toBe(
      'Very easy to track!',
    );
  });
});
