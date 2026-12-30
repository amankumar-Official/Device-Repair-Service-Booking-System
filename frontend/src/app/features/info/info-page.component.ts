import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { FeedbackCategory } from '../../core/models';
import { AppConfigService, AuthService, PublicBookingApiService } from '../../core/services';
import { SiteFooterComponent } from '../../shared/components/site-footer/site-footer.component';

export type InfoTopic = 'about' | 'help' | 'privacy' | 'terms';

interface InfoSection {
  readonly icon: string;
  readonly heading: string;
  readonly body: string;
}

interface InfoTopicContent {
  readonly title: string;
  readonly summary: string;
  readonly sections: readonly InfoSection[];
}

interface HelpFaqItem {
  readonly question: string;
  readonly answer: string;
}

const HELP_FAQS: readonly HelpFaqItem[] = [
  {
    question: 'How do I book a doorstep repair?',
    answer:
      'Choose your device on the Home page (Mobile, Laptop, Tablet, or Other electronics), list each problem with optional photos, pick a 2-hour visit window between 10:00 AM and 6:00 PM IST, and submit your request.',
  },
  {
    question: 'How are quotes and final charges approved?',
    answer:
      'Your technician inspects the device first and shares a diagnosis and maximum estimate cap. Repair work begins only after you share your 6-digit approval OTP, and final charges cannot exceed the approved estimate.',
  },
  {
    question: 'Which payment methods are accepted?',
    answer:
      'Once a repair is closed with a balance due, signed-in customers can record settlement in My Requests using UPI, Debit / Credit Card, Net Banking, or Cash to Technician.',
  },
  {
    question: 'How do I track, reschedule, or cancel my repair?',
    answer:
      'Use Track Repair with your Job Reference and Private Tracking Code to view updates or cancel before technician travel begins. Signed-in customers can also reschedule missed unassigned windows in My Requests.',
  },
  {
    question: 'What if a repair needs a spare part or revisit?',
    answer:
      'Each reported problem is tracked separately. If a replacement part is required, the technician can mark the job as waiting for parts or schedule a revisit for the remaining issue.',
  },
];

const FEEDBACK_CATEGORIES: readonly FeedbackCategory[] = [
  'Question',
  'Suggestion',
  'Repair issue',
  'Account / OTP help',
  'Feedback',
];

const TOPIC_CONTENT: Record<'about' | 'privacy' | 'terms', InfoTopicContent> = {
  about: {
    title: 'About TechVisit',
    summary:
      'TechVisit brings verified service-center technicians directly to your doorstep for smartphone, laptop, tablet, and electronics repairs — with clear quotes, live progress tracking, and zero guesswork.',
    sections: [
      {
        icon: 'event_available',
        heading: 'Scheduled 2-Hour Home Visits',
        body: 'Pick a convenient visit window between 10:00 AM and 6:00 PM IST. Available slots update in real time based on active technician capacity.',
      },
      {
        icon: 'verified_user',
        heading: 'OTP-Confirmed Quotes & Completion',
        body: 'Your technician inspects the device at home and explains the maximum cost estimate first. Work starts only after your approval OTP and closes only with your completion OTP.',
      },
      {
        icon: 'checklist',
        heading: 'Per-Issue Tracking & Spare Parts',
        body: 'Report multiple problems on a single request with photos, track each issue outcome separately, and review itemized spare parts, labor, and GST charges.',
      },
      {
        icon: 'reviews',
        heading: 'Verified Customer Ratings',
        body: 'Only customers whose repairs are completed can leave ratings and reviews, helping everyone see honest feedback on technician service.',
      },
    ],
  },
  privacy: {
    title: 'How TechVisit handles customer & repair data',
    summary:
      'TechVisit collects only the details needed to schedule home visits, diagnose reported issues, and keep customer contact information protected.',
    sections: [
      {
        icon: 'visibility_off',
        heading: 'Contact Masking & Role Access',
        body: 'Customer phone numbers and home addresses stay hidden from technicians before visit acceptance and are automatically masked once a visit closes or cancels.',
      },
      {
        icon: 'lock',
        heading: 'Session & Credential Protection',
        body: 'Passwords are stored with one-way BCrypt hashing, access tokens remain in browser memory only, and persistent sessions use HttpOnly rotating cookies with CSRF protection.',
      },
      {
        icon: 'photo_camera',
        heading: 'Uploaded Repair Photos',
        body: 'Problem photos uploaded during booking are validated on upload and accessible only to the owning customer and authorized TechVisit staff handling the repair.',
      },
      {
        icon: 'vpn_key',
        heading: 'Tracking Codes & Email OTP',
        body: 'Guest tracking requires a private tracking code associated with your booking, and new customer accounts verify ownership via a time-limited email OTP.',
      },
    ],
  },
  terms: {
    title: 'Booking, quotes, cancellations & billing terms',
    summary:
      'Clear rules govern home visit scheduling, cost approval, parts installation, and visit completion across every TechVisit booking.',
    sections: [
      {
        icon: 'edit_calendar',
        heading: 'Booking Windows & Missed Visits',
        body: 'Appointments reserve technician capacity for a 2-hour window. If no technician accepts an open request before its start time, you can reschedule or cancel it in My Requests.',
      },
      {
        icon: 'cancel',
        heading: 'Cancellations Before Departure',
        body: 'You may cancel a booking online anytime before the assigned technician marks travel as started.',
      },
      {
        icon: 'price_check',
        heading: 'Approved Cost Caps',
        body: 'Technicians record a diagnosis and maximum estimate cap on site, confirmed with your approval OTP. Final parts and labor charges cannot exceed your approved estimate.',
      },
      {
        icon: 'receipt_long',
        heading: 'Completion OTP & Billing',
        body: 'Completed repairs require your final completion OTP. Total charges reflect itemized spare parts, labor, and applicable GST less any recorded payment.',
      },
    ],
  },
};

@Component({
  selector: 'app-info-page',
  standalone: true,
  imports: [
    RouterLink,
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    SiteFooterComponent,
  ],
  templateUrl: './info-page.component.html',
  styleUrl: './info-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InfoPageComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly authService = inject(AuthService);
  private readonly publicApi = inject(PublicBookingApiService);
  protected readonly config = inject(AppConfigService);

  readonly topic = input<InfoTopic>('about');

  protected readonly helpFaqs = HELP_FAQS;
  protected readonly categories = FEEDBACK_CATEGORIES;
  protected readonly submitting = signal(false);
  protected readonly submitSuccess = signal<string | null>(null);
  protected readonly submitError = signal<string | null>(null);

  protected readonly content = computed(() => {
    const current = this.topic();
    if (current === 'privacy' || current === 'terms') {
      return TOPIC_CONTENT[current];
    }
    return TOPIC_CONTENT.about;
  });

  readonly feedbackForm = this.fb.group({
    name: this.fb.control('', [Validators.required, Validators.maxLength(120)]),
    email: this.fb.control('', [Validators.required, Validators.email, Validators.maxLength(180)]),
    category: this.fb.control<FeedbackCategory>('Question', [Validators.required]),
    subject: this.fb.control('', [Validators.required, Validators.maxLength(160)]),
    message: this.fb.control('', [Validators.required, Validators.maxLength(2000)]),
  });

  constructor() {
    effect(() => {
      const session = this.authService.session();
      if (!session) return;
      if (!this.feedbackForm.controls.name.value) {
        this.feedbackForm.controls.name.setValue(session.fullName);
      }
      if (!this.feedbackForm.controls.email.value) {
        this.feedbackForm.controls.email.setValue(session.email);
      }
    });
  }

  protected onSubmitFeedback(): void {
    if (this.submitting()) {
      return;
    }
    this.submitSuccess.set(null);
    this.submitError.set(null);

    if (this.feedbackForm.invalid) {
      this.feedbackForm.markAllAsTouched();
      this.submitError.set('Please complete all required fields with a valid email address.');
      return;
    }

    const raw = this.feedbackForm.getRawValue();
    this.submitting.set(true);
    this.publicApi
      .submitFeedback({
        name: raw.name.trim(),
        email: raw.email.trim(),
        category: raw.category,
        subject: raw.subject.trim(),
        message: raw.message.trim(),
      })
      .subscribe({
        next: (response) => {
          this.submitting.set(false);
          this.submitSuccess.set(response.message);
          const session = this.authService.session();
          this.feedbackForm.reset({
            name: session?.fullName ?? '',
            email: session?.email ?? '',
            category: 'Question',
            subject: '',
            message: '',
          });
        },
        error: (err: HttpErrorResponse) => {
          this.submitting.set(false);
          const apiMessage = err.error?.message;
          this.submitError.set(
            typeof apiMessage === 'string' && apiMessage.trim()
              ? apiMessage
              : 'Could not send your message right now. Please try again later.',
          );
        },
      });
  }
}
