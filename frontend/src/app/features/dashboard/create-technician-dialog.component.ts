import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { TechnicianSummaryDto } from '../../core/models';
import { AdminApiService, NotificationService } from '../../core/services';
import { STANDARD_PASSWORD_HINT, strongPasswordValidator } from '../../shared/utils/formatters';

@Component({
  selector: 'app-create-technician-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2 mat-dialog-title>Add Technician Account</h2>
    <mat-dialog-content class="tv-tech-dialog">
      @if (errorMsg(); as err) {
        <div class="tv-err-box" role="alert">{{ err }}</div>
      }
      <form [formGroup]="form" class="tv-dialog-form" novalidate>
        <mat-form-field appearance="outline">
          <mat-label>Full Name</mat-label>
          <input matInput formControlName="fullName" maxlength="120" autocomplete="name" />
          @if (form.controls.fullName.hasError('required')) {
            <mat-error>Full name is required.</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Staff Email</mat-label>
          <input matInput type="email" formControlName="email" maxlength="180" autocomplete="email" />
          @if (form.controls.email.hasError('required')) {
            <mat-error>Staff email is required.</mat-error>
          } @else if (form.controls.email.hasError('email')) {
            <mat-error>Enter a valid email address.</mat-error>
          }
        </mat-form-field>

        <mat-form-field
          appearance="outline"
          subscriptSizing="dynamic"
          class="tv-password-field"
        >
          <mat-label>Initial Password</mat-label>
          <input
            matInput
            type="password"
            formControlName="password"
            maxlength="100"
            autocomplete="new-password"
          />
          <mat-hint>{{ passwordHint }}</mat-hint>
          @if (form.controls.password.hasError('required')) {
            <mat-error>Initial password is required.</mat-error>
          } @else if (
            form.controls.password.hasError('minlength') ||
            form.controls.password.hasError('weakPassword')
          ) {
            <mat-error>{{ passwordHint }}</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Specialty (Optional)</mat-label>
          <input matInput formControlName="specialty" maxlength="150" placeholder="e.g. Laptops & Thermal Repair" />
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button type="button" (click)="dialogRef.close()">Cancel</button>
      <button mat-flat-button color="primary" type="button" [disabled]="saving()" (click)="submit()">
        {{ saving() ? 'Creating...' : 'Create Technician' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: `
    .tv-tech-dialog {
      width: 100%;
      box-sizing: border-box;
    }

    .tv-dialog-form {
      display: flex;
      flex-direction: column;
      gap: 14px;
      padding-top: 8px;
    }

    .tv-password-field ::ng-deep .mat-mdc-form-field-subscript-wrapper {
      min-height: 36px;
    }

    .tv-err-box {
      padding: 8px 12px;
      margin-bottom: 10px;
      border-radius: 6px;
      background: #fef2f2;
      border: 1px solid #fecaca;
      color: #991b1b;
    }
  `,
})
export class CreateTechnicianDialogComponent {
  readonly dialogRef = inject<MatDialogRef<CreateTechnicianDialogComponent, TechnicianSummaryDto>>(MatDialogRef);
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly adminApi = inject(AdminApiService);
  private readonly notifications = inject(NotificationService);

  protected readonly passwordHint = STANDARD_PASSWORD_HINT;
  protected readonly saving = signal<boolean>(false);
  protected readonly errorMsg = signal<string | null>(null);

  readonly form = this.fb.group({
    fullName: this.fb.control('', [Validators.required, Validators.maxLength(120)]),
    email: this.fb.control('', [Validators.required, Validators.email, Validators.maxLength(180)]),
    password: this.fb.control('', [
      Validators.required,
      Validators.minLength(8),
      Validators.maxLength(100),
      strongPasswordValidator(),
    ]),
    specialty: this.fb.control('', [Validators.maxLength(150)]),
  });

  submit(): void {
    if (this.saving()) {
      return;
    }
    this.errorMsg.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    this.saving.set(true);
    this.adminApi
      .createTechnician({
        fullName: raw.fullName.trim(),
        email: raw.email.trim(),
        password: raw.password,
        specialty: raw.specialty.trim() || null,
      })
      .subscribe({
        next: (tech) => {
          this.saving.set(false);
          this.dialogRef.close(tech);
        },
        error: (err) => {
          this.saving.set(false);
          this.errorMsg.set(this.notifications.extractErrorMessage(err));
        },
      });
  }
}
