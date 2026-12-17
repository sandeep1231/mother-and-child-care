import { Injectable, computed, inject } from '@angular/core';
import { CLINIC } from '../config/clinic.config';
import { isApproved } from '../content/content-visibility';
import { I18nService } from '../i18n/i18n.service';
import { TranslationKey } from '../i18n/translations.en';
import { PhoneNumber } from '../models/content.models';

export interface ContactAction {
  id: 'call' | 'whatsapp' | 'directions';
  icon: string;
  shortLabel: TranslationKey;
  label: TranslationKey;
  href: string;
  external: boolean;
}

export interface PhoneLink {
  display: string;
  href: string;
}

const toLink = (p: PhoneNumber): PhoneLink => ({ display: p.display, href: `tel:+${p.e164Digits}` });

/**
 * Builds Call / WhatsApp / Directions links from the clinic config.
 * An action exists ONLY when its detail is approved — in every build, including previews.
 */
@Injectable({ providedIn: 'root' })
export class ContactLinksService {
  private readonly i18n = inject(I18nService);

  readonly actions = computed<ContactAction[]>(() => {
    const actions: ContactAction[] = [];
    if (isApproved(CLINIC.phone)) {
      actions.push({
        id: 'call',
        icon: 'telephone',
        shortLabel: 'contact.call',
        label: 'contact.callClinic',
        href: `tel:+${CLINIC.phone.value.e164Digits}`,
        external: false,
      });
    }
    if (isApproved(CLINIC.whatsapp)) {
      const text = encodeURIComponent(this.i18n.loc(CLINIC.whatsappMessage));
      actions.push({
        id: 'whatsapp',
        icon: 'whatsapp',
        shortLabel: 'contact.whatsapp',
        label: 'contact.whatsappClinic',
        href: `https://wa.me/${CLINIC.whatsapp.value.e164Digits}?text=${text}`,
        external: true,
      });
    }
    // Exact coordinates when approved; otherwise a Maps search for the approved address.
    const destination = isApproved(CLINIC.coordinates)
      ? `${CLINIC.coordinates.value.lat},${CLINIC.coordinates.value.lng}`
      : isApproved(CLINIC.address)
        ? encodeURIComponent(`${CLINIC.name}, ${CLINIC.address.value.en}`)
        : null;
    if (destination) {
      actions.push({
        id: 'directions',
        icon: 'sign-turn-right',
        shortLabel: 'contact.directions',
        label: 'contact.getDirections',
        href: `https://www.google.com/maps/dir/?api=1&destination=${destination}`,
        external: true,
      });
    }
    return actions;
  });

  readonly hasActions = computed(() => this.actions().length > 0);

  /** Every approved appointment number, main line first, as tel: links. */
  readonly phones: PhoneLink[] = [
    ...(isApproved(CLINIC.phone) ? [CLINIC.phone.value] : []),
    ...(isApproved(CLINIC.mobiles) ? CLINIC.mobiles.value : []),
  ].map(toLink);

  /** The clinic's own emergency numbers, when approved. */
  readonly emergencyPhones: PhoneLink[] = (isApproved(CLINIC.emergencyPhones) ? CLINIC.emergencyPhones.value : []).map(toLink);

  readonly phoneApproved = isApproved(CLINIC.phone);
  readonly addressApproved = isApproved(CLINIC.address);
  readonly hoursApproved = isApproved(CLINIC.hours);
}
