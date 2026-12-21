import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from 'lucide-react';
import { COMPANY, SERVICES, getWhatsAppUrl } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';

interface ContactSectionProps {
  selectedService: string;
}

interface FormValues {
  fullName: string;
  mobileNumber: string;
  service: string;
  location: string;
  details: string;
}

interface FormErrors {
  fullName?: string;
  mobileNumber?: string;
  service?: string;
  location?: string;
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    mobileNumber: '',
    service: selectedService || SERVICES[0].title,
    location: '',
    details: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({ ...prev, service: selectedService }));
      setSubmitted(false);
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const digitsOnly = values.mobileNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      next.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }
    if (!values.service.trim()) {
      next.service = 'Please select a service.';
    }
    if (!values.location.trim()) {
      next.location = 'Please enter your project location.';
    }
    return next;
  };

  const buildWhatsAppMessage = (formValues: FormValues) =>
    [
      `Hello ${COMPANY.name}, I would like to contact you regarding construction/renovation work.`,
      `Full Name: ${formValues.fullName.trim()}`,
      `Mobile Number: ${formValues.mobileNumber.trim()}`,
      `Service Required: ${formValues.service}`,
      `Project Location: ${formValues.location.trim()}`,
      formValues.details.trim() ? `Project Details: ${formValues.details.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

  const enquiryWhatsAppMessage = buildWhatsAppMessage(values);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const whatsappUrl = getWhatsAppUrl(buildWhatsAppMessage(values));
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const inputClass = (hasError?: boolean) =>
    `w-full min-h-[46px] rounded-sm border bg-white px-4 py-2.5 text-sm text-[#0B1D36] placeholder:text-slate-400 transition-colors focus:outline-none focus-visible:ring-2 ${
      hasError
        ? 'border-red-500 focus-visible:ring-red-500'
        : 'border-slate-300 focus:border-[#062858] focus-visible:ring-[#062858]'
    }`;

  return (
    <section
      id="contact"
      ref={ref}
      className={`bg-[#F5F6F8] py-20 lg:py-28 reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#062858]">
            Get In Touch
          </p>
          <div className="mt-2 h-[3px] w-14 bg-[#FFB000]" aria-hidden="true" />
          <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight text-[#062858]">
            Contact M A Builders Delhi NV
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
            Speak directly with {COMPANY.proprietor} to discuss your house, shop, kothi,
            floor, warehouse, or renovation requirement.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Verified Company Contact Info + Map */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-sm bg-[#062858] p-7 sm:p-8 text-white">
              <h3 className="text-xl font-bold text-white">{COMPANY.name}</h3>
              <p className="mt-1.5 text-sm text-[#FFB000] font-medium">
                All Work Done with Agreement Conditions
              </p>

              <dl className="mt-7 space-y-5 border-t border-white/15 pt-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-white/10 text-[#FFB000]">
                    <User className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-300">Proprietor</dt>
                    <dd className="mt-0.5 text-base font-semibold text-white">
                      {COMPANY.proprietor}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-white/10 text-[#FFB000]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-300">
                      Phone Number (Click to Call)
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={COMPANY.phoneHref}
                        className="text-lg font-bold text-white hover:text-[#FFB000] transition-colors tabular-nums"
                      >
                        {COMPANY.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-white/10 text-[#FFB000]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-300">Office Address</dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-white">
                      {COMPANY.address}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#FFB000] px-4 text-sm font-bold text-[#062858] hover:bg-[#E59E00] transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-white/40 px-4 text-sm font-semibold text-white hover:bg-white hover:text-[#062858] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            {/* Google Maps Embed for Nihal Vihar, Nangloi, Delhi – 110041 */}
            <div className="flex-1 min-h-[240px] flex flex-col overflow-hidden rounded-sm bg-white border border-slate-200">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                <span className="text-xs font-semibold text-[#062858]">
                  Location: Nihal Vihar, Nangloi, Delhi
                </span>
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#062858] hover:text-[#FFB000] transition-colors whitespace-nowrap"
                >
                  <span>Open Map</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <iframe
                title="M A BUILDERS DELHI NV location in Nihal Vihar, Nangloi, Delhi 110041"
                src={COMPANY.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full flex-1 min-h-[210px] border-0"
              />
            </div>
          </div>

          {/* Right Column: Validated Enquiry Form */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 rounded-sm bg-white border border-slate-200 p-7 sm:p-9 lg:p-10">
              <h3 className="text-2xl font-bold text-[#062858]">Send an Enquiry</h3>
              <p className="mt-1.5 text-sm text-[#4B5563]">
                Fill in your project details below to prepare your consultation request.
              </p>

              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 rounded-sm bg-[#F5F6F8] border border-[#062858]/20 p-6 sm:p-7"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-6 w-6 text-[#062858] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-lg font-bold text-[#062858]">
                        Opening WhatsApp with Your Details
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#374151]">
                        Thank you, <span className="font-semibold">{values.fullName}</span>.
                        Your form details are ready to send to {COMPANY.name} on WhatsApp.
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                        If WhatsApp did not open automatically, tap the button below to
                        send your message or call us directly.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a
                      href={getWhatsAppUrl(enquiryWhatsAppMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#16A34A] px-5 text-sm font-bold text-white hover:bg-[#15803D] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={COMPANY.phoneHref}
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#062858] px-5 text-sm font-bold text-white hover:bg-[#041B3C] transition-colors whitespace-nowrap tabular-nums"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call {COMPANY.phoneDisplay}</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setValues({
                        fullName: '',
                        mobileNumber: '',
                        service: SERVICES[0].title,
                        location: '',
                        details: '',
                      });
                    }}
                    className="mt-5 text-sm font-semibold text-[#062858] underline underline-offset-4 hover:text-[#FFB000] transition-colors cursor-pointer"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="full-name"
                        className="block text-sm font-semibold text-[#062858] mb-1.5"
                      >
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="full-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={values.fullName}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, fullName: e.target.value }));
                          if (errors.fullName) setErrors((er) => ({ ...er, fullName: undefined }));
                        }}
                        placeholder="Enter your full name"
                        className={inputClass(Boolean(errors.fullName))}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'full-name-error' : undefined}
                      />
                      {errors.fullName && (
                        <p id="full-name-error" className="mt-1.5 text-xs text-red-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="mobile-number"
                        className="block text-sm font-semibold text-[#062858] mb-1.5"
                      >
                        Mobile Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="mobile-number"
                        name="mobileNumber"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={values.mobileNumber}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, mobileNumber: e.target.value }));
                          if (errors.mobileNumber) {
                            setErrors((er) => ({ ...er, mobileNumber: undefined }));
                          }
                        }}
                        placeholder="e.g. 9818387071"
                        className={`${inputClass(Boolean(errors.mobileNumber))} tabular-nums`}
                        aria-invalid={Boolean(errors.mobileNumber)}
                        aria-describedby={errors.mobileNumber ? 'mobile-error' : undefined}
                      />
                      {errors.mobileNumber && (
                        <p id="mobile-error" className="mt-1.5 text-xs text-red-600">
                          {errors.mobileNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="service-required"
                        className="block text-sm font-semibold text-[#062858] mb-1.5"
                      >
                        Service Required <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="service-required"
                        name="service"
                        value={values.service}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, service: e.target.value }));
                          if (errors.service) setErrors((er) => ({ ...er, service: undefined }));
                        }}
                        className={inputClass(Boolean(errors.service))}
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                        <option value="Construction With Material">
                          Construction With Material
                        </option>
                        <option value="General Enquiry">General Enquiry</option>
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.service}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="project-location"
                        className="block text-sm font-semibold text-[#062858] mb-1.5"
                      >
                        Project Location <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="project-location"
                        name="location"
                        type="text"
                        value={values.location}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, location: e.target.value }));
                          if (errors.location) setErrors((er) => ({ ...er, location: undefined }));
                        }}
                        placeholder="e.g. Nihal Vihar, Nangloi, Delhi"
                        className={inputClass(Boolean(errors.location))}
                        aria-invalid={Boolean(errors.location)}
                        aria-describedby={errors.location ? 'location-error' : undefined}
                      />
                      {errors.location && (
                        <p id="location-error" className="mt-1.5 text-xs text-red-600">
                          {errors.location}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="project-details"
                      className="block text-sm font-semibold text-[#062858] mb-1.5"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="project-details"
                      name="details"
                      rows={4}
                      value={values.details}
                      onChange={(e) => setValues((v) => ({ ...v, details: e.target.value }))}
                      placeholder="Briefly share your plot/property type (house, shop, kothi, floor, warehouse) or renovation requirement."
                      className="w-full rounded-sm border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B1D36] placeholder:text-slate-400 transition-colors focus:border-[#062858] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#062858]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#16A34A] px-8 py-3 text-sm font-bold text-white hover:bg-[#15803D] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#062858] focus-visible:ring-offset-2"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Contact Now on WhatsApp</span>
                  </button>

                  <p className="text-xs leading-relaxed text-[#6B7280]">
                    Submitting opens WhatsApp with all your entered details pre-filled and
                    ready to send to {COMPANY.name} ({COMPANY.phoneDisplay}).
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
