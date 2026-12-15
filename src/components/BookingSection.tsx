import { type MouseEvent, useState } from 'react';
import { Check, Copy, MessageCircle, AlertCircle } from 'lucide-react';
import {
  APPROXIMATE_SIZES,
  PRICING_DISCLAIMER,
  STUDIO_LOCATIONS,
  TATTOO_PLACEMENTS,
  TATTOO_STYLES,
  WHATSAPP_CONTACTS,
  type WhatsAppContact,
} from '../data/studio';
import {
  buildWhatsAppUrl,
  formatBookingWhatsAppMessage,
  validateBookingForm,
  type BookingFormData,
  type BookingValidationErrors,
} from '../utils/booking';

interface BookingSectionProps {
  formData: BookingFormData;
  onChange: (next: BookingFormData) => void;
}

export function BookingSection({ formData, onChange }: BookingSectionProps) {
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [preparedContact, setPreparedContact] = useState<WhatsAppContact | null>(null);
  const [copied, setCopied] = useState(false);

  const todayIso = new Date().toISOString().slice(0, 10);
  const currentErrors = validateBookingForm(formData, todayIso);
  const isFormValid = Object.keys(currentErrors).length === 0;
  const formattedPreview = formatBookingWhatsAppMessage(formData);

  const updateField = <K extends keyof BookingFormData>(
    field: K,
    value: BookingFormData[K],
  ) => {
    const updated = { ...formData, [field]: value };
    onChange(updated);
    if (errors[field]) {
      const nextErrors = { ...errors };
      delete nextErrors[field];
      setErrors(nextErrors);
    }
    if (preparedContact) {
      setPreparedContact(null);
    }
  };

  const handleWhatsAppLaunch = (
    event: MouseEvent<HTMLAnchorElement>,
    contact: WhatsAppContact,
  ) => {
    const validationErrors = validateBookingForm(formData, todayIso);
    if (Object.keys(validationErrors).length > 0) {
      event.preventDefault();
      setErrors(validationErrors);
      setPreparedContact(null);
      return;
    }
    setErrors({});
    setPreparedContact(contact);
  };

  const handleCopyBrief = async () => {
    const validationErrors = validateBookingForm(formData, todayIso);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    try {
      await navigator.clipboard.writeText(formattedPreview);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="border-b border-white/10 bg-[#0A0B0D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="border-b border-white/10 pb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
              Studio Booking System
            </p>
            <h2
              id="booking-heading"
              className="font-display mt-3 text-[clamp(1.75rem,3vw,2.65rem)] font-semibold tracking-[0.03em] text-[#F4F1EA] [text-wrap:balance]"
            >
              Request Your Session via WhatsApp
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B8B3A8]">
              Complete your tattoo brief below and send it directly to either LASTNUMBER studio WhatsApp line. Every booking is reviewed personally by our artists before date confirmation.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Booking Form */}
          <form
            noValidate
            onSubmit={(e) => e.preventDefault()}
            className="space-y-6 rounded-sm border border-white/10 bg-[#111214] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-customer-name"
                  className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#D8D3C8]"
                >
                  Customer Name <span className="text-[#DF6B27]">*</span>
                </label>
                <input
                  id="booking-customer-name"
                  name="customerName"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={formData.customerName}
                  onChange={(e) => updateField('customerName', e.target.value)}
                  aria-invalid={Boolean(errors.customerName)}
                  aria-describedby={errors.customerName ? 'err-customer-name' : undefined}
                  className="mt-2 block min-h-[46px] w-full rounded-sm border border-white/15 bg-[#070708] px-4 py-2.5 text-sm text-[#F4F1EA] placeholder-[#6B6862] focus:border-[#D4AF37] focus:outline-none"
                />
                {errors.customerName && (
                  <p id="err-customer-name" className="mt-1.5 text-xs text-[#F28C52]">
                    {errors.customerName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-whatsapp-number"
                  className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#D8D3C8]"
                >
                  Your WhatsApp Number <span className="text-[#DF6B27]">*</span>
                </label>
                <input
                  id="booking-whatsapp-number"
                  name="whatsappNumber"
                  type="tel"
                  autoComplete="tel"
                  placeholder="e.g. 075 132 8404"
                  value={formData.whatsappNumber}
                  onChange={(e) => updateField('whatsappNumber', e.target.value)}
                  aria-invalid={Boolean(errors.whatsappNumber)}
                  aria-describedby={errors.whatsappNumber ? 'err-whatsapp' : undefined}
                  className="mt-2 block min-h-[46px] w-full rounded-sm border border-white/15 bg-[#070708] px-4 py-2.5 text-sm text-[#F4F1EA] placeholder-[#6B6862] tabular-nums focus:border-[#D4AF37] focus:outline-none"
                />
                {errors.whatsappNumber && (
                  <p id="err-whatsapp" className="mt-1.5 text-xs text-[#F28C52]">
                    {errors.whatsappNumber}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-style"
                  className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#D8D3C8]"
                >
                  Preferred Tattoo Style <span className="text-[#DF6B27]">*</span>
                </label>
                <select
                  id="booking-style"
                  name="preferredStyle"
                  value={formData.preferredStyle}
                  onChange={(e) => updateField('preferredStyle', e.target.value)}
                  className="mt-2 block min-h-[46px] w-full rounded-sm border border-white/15 bg-[#070708] px-4 py-2.5 text-sm text-[#F4F1EA] focus:border-[#D4AF37] focus:outline-none"
                >
                  {TATTOO_STYLES.map((style) => (
                    <option key={style} value={style}>
                      {style}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-placement"
                  className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#D8D3C8]"
                >
                  Tattoo Placement <span className="text-[#DF6B27]">*</span>
                </label>
                <select
                  id="booking-placement"
                  name="placement"
                  value={formData.placement}
                  onChange={(e) => updateField('placement', e.target.value)}
                  className="mt-2 block min-h-[46px] w-full rounded-sm border border-white/15 bg-[#070708] px-4 py-2.5 text-sm text-[#F4F1EA] focus:border-[#D4AF37] focus:outline-none"
                >
                  {TATTOO_PLACEMENTS.map((place) => (
                    <option key={place} value={place}>
                      {place}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-size"
                  className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#D8D3C8]"
                >
                  Approximate Size <span className="text-[#DF6B27]">*</span>
                </label>
                <select
                  id="booking-size"
                  name="approximateSize"
                  value={formData.approximateSize}
                  onChange={(e) => updateField('approximateSize', e.target.value)}
                  className="mt-2 block min-h-[46px] w-full rounded-sm border border-white/15 bg-[#070708] px-4 py-2.5 text-sm text-[#F4F1EA] focus:border-[#D4AF37] focus:outline-none"
                >
                  {APPROXIMATE_SIZES.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#D8D3C8]"
                >
                  Preferred Appointment Date <span className="text-[#DF6B27]">*</span>
                </label>
                <input
                  id="booking-date"
                  name="preferredDate"
                  type="date"
                  min={todayIso}
                  value={formData.preferredDate}
                  onChange={(e) => updateField('preferredDate', e.target.value)}
                  aria-invalid={Boolean(errors.preferredDate)}
                  aria-describedby={errors.preferredDate ? 'err-date' : undefined}
                  className="mt-2 block min-h-[46px] w-full rounded-sm border border-white/15 bg-[#070708] px-4 py-2.5 text-sm text-[#F4F1EA] tabular-nums [color-scheme:dark] focus:border-[#D4AF37] focus:outline-none"
                />
                {errors.preferredDate && (
                  <p id="err-date" className="mt-1.5 text-xs text-[#F28C52]">
                    {errors.preferredDate}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-location"
                className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#D8D3C8]"
              >
                Preferred Studio Location <span className="text-[#DF6B27]">*</span>
              </label>
              <select
                id="booking-location"
                name="studioLocation"
                value={formData.studioLocation}
                onChange={(e) => updateField('studioLocation', e.target.value)}
                className="mt-2 block min-h-[46px] w-full rounded-sm border border-white/15 bg-[#070708] px-4 py-2.5 text-sm text-[#F4F1EA] focus:border-[#D4AF37] focus:outline-none"
              >
                {STUDIO_LOCATIONS.map((loc) => (
                  <option key={loc.id} value={loc.verbatimAddress}>
                    {loc.label}: {loc.verbatimAddress}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="booking-description"
                className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#D8D3C8]"
              >
                Additional Description
              </label>
              <textarea
                id="booking-description"
                name="description"
                rows={4}
                placeholder="Describe your tattoo concept, reference ideas, lettering, cover-up details, or specific timing notes..."
                value={formData.description}
                onChange={(e) => updateField('description', e.target.value)}
                className="mt-2 block w-full rounded-sm border border-white/15 bg-[#070708] px-4 py-3 text-sm leading-relaxed text-[#F4F1EA] placeholder-[#6B6862] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            {/* Validation summary if user clicks WhatsApp with missing fields */}
            {Object.keys(errors).length > 0 && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-sm border border-[#DF6B27]/60 bg-[#1B120C] px-4 py-3 text-xs text-[#F7B086]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#DF6B27]" aria-hidden="true" />
                <span>
                  Please complete your name, a valid WhatsApp number, and your preferred appointment date before sending your request.
                </span>
              </div>
            )}

            {/* Direct WhatsApp Booking Actions */}
            <div className="border-t border-white/10 pt-6">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#EBD17C]">
                Send Booking Request Directly on WhatsApp
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {WHATSAPP_CONTACTS.map((contact, idx) => {
                  const href = isFormValid
                    ? buildWhatsAppUrl(contact.rawNumber, formData)
                    : '#booking';
                  return (
                    <a
                      key={contact.id}
                      href={href}
                      target={isFormValid ? '_blank' : undefined}
                      rel={isFormValid ? 'noopener noreferrer' : undefined}
                      onClick={(e) => handleWhatsAppLaunch(e, contact)}
                      className={`inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm px-5 py-3 text-xs font-bold tracking-[0.12em] uppercase whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF6B27] ${
                        idx === 0
                          ? 'bg-[#D4AF37] text-[#070708] hover:bg-[#EBD17C]'
                          : 'border border-[#D4AF37]/60 bg-[#18191D] text-[#F4F1EA] hover:border-[#D4AF37] hover:text-[#EBD17C]'
                      }`}
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>WhatsApp · {contact.displayNumber}</span>
                    </a>
                  );
                })}
              </div>

              {preparedContact && (
                <div
                  role="status"
                  className="mt-4 rounded-sm border border-[#D4AF37]/45 bg-[#15140F] px-4 py-3 text-xs leading-relaxed text-[#EBD17C]"
                >
                  WhatsApp enquiry prepared for{' '}
                  <span className="font-semibold tabular-nums">
                    {preparedContact.displayNumber}
                  </span>
                  . Your appointment is not confirmed until our studio artist replies directly on WhatsApp with availability and a final quote.
                </div>
              )}
            </div>
          </form>

          {/* Right Column: Live WhatsApp Brief Preview & Honest Studio Policy */}
          <aside className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-sm border border-white/10 bg-[#111214] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#D4AF37]">
                    Live WhatsApp Brief
                  </p>
                  <p className="mt-1 text-xs text-[#9E9B93]">
                    Generated from your selections
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-white/15 px-3 py-1.5 text-xs font-medium text-[#F4F1EA] whitespace-nowrap transition-colors hover:border-[#D4AF37] hover:text-[#EBD17C]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Brief</span>
                    </>
                  )}
                </button>
              </div>

              <pre
                data-testid="whatsapp-preview"
                className="mt-5 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#D8D3C8]"
              >
                {formattedPreview}
              </pre>
            </div>

            <div className="rounded-sm border border-white/10 bg-[#111214] p-6 sm:p-8">
              <h3 className="font-display text-lg font-semibold tracking-wide text-[#F4F1EA]">
                How Studio Scheduling Works
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#B8B3A8]">
                <li>
                  1. Submit your details directly to <span className="text-[#F4F1EA] tabular-nums">075 132 8404</span> or <span className="text-[#F4F1EA] tabular-nums">082 779 2206</span> via WhatsApp.
                </li>
                <li>
                  2. Share reference artwork in the WhatsApp thread so our artist can assess complexity and session duration.
                </li>
                <li>
                  3. Confirm your preferred date and exact studio entrance directly with the team.
                </li>
              </ul>
              <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-[#9E9B93]">
                {PRICING_DISCLAIMER}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
