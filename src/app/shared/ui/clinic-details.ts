import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CLINIC } from '../../core/config/clinic.config';
import { ContactLinksService } from '../../core/contact/contact-links.service';
import { visibleField } from '../../core/content/content-visibility';
import { LocalizePipe, TranslatePipe } from '../../core/i18n/i18n.pipes';
import { Icon } from './icon';

/**
 * Address, phone numbers, consultation hours and appointment guidance.
 * Each row appears only when that detail is approved in clinic.config.ts.
 */
@Component({
  selector: 'app-clinic-details',
  imports: [TranslatePipe, LocalizePipe, Icon],
  template: `
    <dl class="cd">
      <div class="cd__row">
        <dt><app-icon name="geo-alt" /> {{ (address ? 'contact.addressTitle' : 'contact.locationTitle') | t }}</dt>
        <dd>{{ (address ? address.value : clinic.locality) | loc }}</dd>
      </div>

      @if (links.phones.length) {
        <div class="cd__row">
          <dt><app-icon name="telephone" /> {{ 'contact.phoneTitle' | t }}</dt>
          <dd>
            <ul class="cd__phones">
              @for (p of links.phones; track p.href) {
                <li><a [href]="p.href">{{ p.display }}</a></li>
              }
            </ul>
          </dd>
        </div>
      }

      @if (hours; as h) {
        <div class="cd__row">
          <dt><app-icon name="clock" /> {{ 'contact.hoursTitle' | t }}</dt>
          <dd>{{ h.value | loc }}</dd>
        </div>
      }

      @if (alsoAt; as a) {
        <div class="cd__row">
          <dt><app-icon name="heart-pulse" /> {{ 'contact.alsoAtTitle' | t }}</dt>
          <dd>
            <strong>{{ a.value.name | loc }}</strong>, {{ a.value.address | loc }}
            <span class="cd__sub">{{ a.value.hours | loc }}</span>
          </dd>
        </div>
      }
    </dl>

    @if (appointment; as n) {
      <p class="cd__note">
        <app-icon name="calendar-heart" />
        <span>{{ n.value | loc }}</span>
      </p>
    }
  `,
  styles: `
    @use 'tokens' as *;

    :host {
      display: block;
    }

    .cd {
      display: grid;
      gap: 1.25rem;
      margin: 0;
    }

    .cd__row {
      display: grid;
      gap: 0.3rem;
    }

    dt {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: $teal;
    }

    :host-context(html[lang='or']) dt {
      letter-spacing: 0.02em;
      font-size: 0.88rem;
    }

    dd {
      margin: 0;
      font-size: 1.02rem;
      line-height: 1.55;
      color: $charcoal;
    }

    .cd__sub {
      display: block;
      margin-top: 0.15rem;
      color: $muted;
      font-size: 0.95rem;
    }

    .cd__phones {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      margin: 0.15rem 0 0;
      padding: 0;
      list-style: none;

      a {
        display: inline-flex;
        align-items: center;
        min-height: 40px;
        padding: 0.35rem 0.9rem;
        border-radius: 999px;
        background: $sage-soft;
        color: $teal-dark;
        font-weight: 600;
        font-size: 0.95rem;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        text-decoration: none;
        transition: background-color 0.2s, color 0.2s;

        &:hover {
          background: $teal;
          color: $white;
        }
      }
    }

    .cd__note {
      display: flex;
      gap: 0.6rem;
      align-items: flex-start;
      margin: 1.5rem 0 0;
      padding: 0.9rem 1.1rem;
      border-radius: 1rem;
      background: $cream;
      font-size: 0.93rem;
      line-height: 1.5;
      color: $charcoal;

      app-icon {
        margin-top: 0.2rem;
        color: $teal;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClinicDetails {
  protected readonly links = inject(ContactLinksService);
  protected readonly clinic = CLINIC;
  protected readonly address = visibleField(CLINIC.address);
  protected readonly hours = visibleField(CLINIC.hours);
  protected readonly alsoAt = visibleField(CLINIC.alsoAt);
  protected readonly appointment = visibleField(CLINIC.appointmentNote);
}
