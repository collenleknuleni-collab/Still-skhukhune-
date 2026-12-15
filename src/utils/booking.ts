import {
  COMPLETED_WORK,
  FLASH_DESIGNS,
  GALLERY_ITEMS,
  SERVICES,
  STUDIO_LOCATIONS,
  type FlashCategory,
  type FlashDesign,
  type GalleryCategory,
  type GalleryItem,
} from '../data/studio';

export interface BookingFormData {
  customerName: string;
  whatsappNumber: string;
  preferredStyle: string;
  placement: string;
  approximateSize: string;
  studioLocation: string;
  preferredDate: string;
  description: string;
}

export type BookingValidationErrors = Partial<Record<keyof BookingFormData, string>>;

export function createInitialBookingState(): BookingFormData {
  return {
    customerName: '',
    whatsappNumber: '',
    preferredStyle: 'Sleeve Tattoos',
    placement: 'Forearm',
    approximateSize: 'Half Sleeve (From R600)',
    studioLocation: STUDIO_LOCATIONS[0].verbatimAddress,
    preferredDate: '',
    description: '',
  };
}

/**
 * Normalizes a South African local phone number (e.g. 0751328404) or
 * international format (+27 75 132 8404) into digits suitable for wa.me links.
 */
export function toInternationalWhatsAppNumber(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0') && digits.length === 10) {
    return `27${digits.slice(1)}`;
  }
  if (digits.startsWith('27') && digits.length === 11) {
    return digits;
  }
  return digits;
}

export function isValidWhatsAppInput(input: string): boolean {
  const digits = input.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 15;
}

export function validateBookingForm(
  data: BookingFormData,
  todayIso: string = new Date().toISOString().slice(0, 10),
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (data.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your full name.';
  }

  if (!isValidWhatsAppInput(data.whatsappNumber)) {
    errors.whatsappNumber = 'Enter a valid WhatsApp number (e.g. 075 132 8404).';
  }

  if (!data.preferredStyle.trim()) {
    errors.preferredStyle = 'Select your preferred tattoo style.';
  }

  if (!data.placement.trim()) {
    errors.placement = 'Select a tattoo placement.';
  }

  if (!data.approximateSize.trim()) {
    errors.approximateSize = 'Select an approximate size tier.';
  }

  if (!data.studioLocation.trim()) {
    errors.studioLocation = 'Select your preferred studio location.';
  }

  if (!data.preferredDate.trim()) {
    errors.preferredDate = 'Choose a preferred appointment date.';
  } else if (data.preferredDate < todayIso) {
    errors.preferredDate = 'Preferred date cannot be in the past.';
  }

  return errors;
}

export function formatBookingWhatsAppMessage(data: BookingFormData): string {
  const lines = [
    'Hello LASTNUMBER TATTOO STUDIO, I would like to request a tattoo consultation/booking.',
    '',
    `Name: ${data.customerName.trim() || 'Not provided'}`,
    `Client WhatsApp: ${data.whatsappNumber.trim() || 'Not provided'}`,
    `Preferred Style: ${data.preferredStyle}`,
    `Placement: ${data.placement}`,
    `Approximate Size / Tier: ${data.approximateSize}`,
    `Preferred Studio: ${data.studioLocation}`,
    `Preferred Date: ${data.preferredDate || 'Flexible'}`,
  ];

  const notes = data.description.trim();
  if (notes) {
    lines.push(`Description: ${notes}`);
  }

  lines.push('', 'Please let me know availability and final quotation.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(businessLocalOrIntl: string, data: BookingFormData): string {
  const target = toInternationalWhatsAppNumber(businessLocalOrIntl);
  const message = formatBookingWhatsAppMessage(data);
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}

export function filterGalleryItems(
  items: readonly GalleryItem[],
  category: GalleryCategory,
): GalleryItem[] {
  if (category === 'All') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function mapServiceToBookingDefaults(serviceId: string): Partial<BookingFormData> {
  const found = SERVICES.find((s) => s.id === serviceId);
  if (!found) {
    return {};
  }
  return {
    preferredStyle: found.defaultStyle,
    approximateSize: found.defaultSize,
  };
}

export function mapGalleryItemToBookingDefaults(itemId: string): Partial<BookingFormData> {
  const found = GALLERY_ITEMS.find((item) => item.id === itemId);
  if (!found) {
    return {};
  }
  return {
    preferredStyle: found.defaultStyle,
    approximateSize: found.defaultSize,
  };
}

export function filterFlashDesigns(
  designs: readonly FlashDesign[],
  category: FlashCategory,
): FlashDesign[] {
  if (category === 'All Designs') {
    return [...designs];
  }
  return designs.filter((design) => design.category === category);
}

export function mapFlashDesignToBookingDefaults(designId: string): Partial<BookingFormData> {
  const found = FLASH_DESIGNS.find((design) => design.id === designId);
  if (!found) {
    return {};
  }
  return {
    preferredStyle: found.defaultStyle,
    placement: found.defaultPlacement,
    approximateSize: found.defaultSize,
    description: `Concept reference: ${found.title} (${found.category} — ${found.technique}).`,
  };
}

export function mapCompletedWorkToBookingDefaults(workId: string): Partial<BookingFormData> {
  const found = COMPLETED_WORK.find((work) => work.id === workId);
  if (!found) {
    return {};
  }
  return {
    preferredStyle: found.defaultStyle,
    placement: found.defaultPlacement,
    approximateSize: found.defaultSize,
    description: `Studio work reference: ${found.title} (${found.placement}).`,
  };
}
