import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DeviceType } from '../../../core/models';
import { AuthService } from '../../../core/services';

interface FooterDeviceLink {
  readonly label: string;
  readonly type: DeviceType;
}

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooterComponent {
  protected readonly authService = inject(AuthService);
  protected readonly currentYear = new Date().getFullYear();

  protected readonly repairLinks: readonly FooterDeviceLink[] = [
    { label: 'Mobile Repair', type: 'MOBILE' },
    { label: 'Laptop Repair', type: 'LAPTOP' },
    { label: 'Tablet Repair', type: 'TABLET' },
    { label: 'Electronics Repair', type: 'OTHER' },
  ];

  protected readonly serviceRoute = computed(() =>
    this.authService.isCustomer() ? '/book' : '/login',
  );
}
