import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  INVENTORY_RANGES,
  MANDATE_OPTIONS,
  PROJECT_TYPES,
  buildMailtoUrl,
  buildWhatsAppUrl,
  type MandateSelection,
} from '../data/siteContent';
import { Reveal } from './Reveal';

interface FormValues {
  companyName: string;
  contactPerson: string;
  designation: string;
  phone: string;
  email: string;
  projectName: string;
  projectLocation: string;
  projectType: string;
  approximateInventory: string;
  mandateType: MandateSelection;
  notes: string;
  /** Honeypot spam trap — must remain empty */
  companyWebsite: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface SubmittedSummary {
  values: FormValues;
  mailtoUrl: string;
  whatsappUrl: string;
  dispatchedToEndpoint: boolean;
}

interface ContactSectionProps {
  selectedMandate: MandateSelection;
  onMandateChange: (mandate: MandateSelection) => void;
}

const INITIAL_VALUES: FormValues = {
  companyName: '',
  contactPerson: '',
  designation: '',
  phone: '',
  email: '',
  projectName: '',
  projectLocation: '',
  projectType: PROJECT_TYPES[0],
  approximateInventory: INVENTORY_RANGES[1],
  mandateType: 'Sole Mandate Partnership',
  notes: '',
  companyWebsite: '',
};

const MIN_SUBMIT_MS = 2000;
const COOLDOWN_MS = 15000;

function formatEnquiryBody(values: FormValues): string {
  return [
    'Developer Mandate Enquiry — Proplister Global',
    '----------------------------------------------',
    `Company Name: ${values.companyName}`,
    `Contact Person: ${values.contactPerson}`,
    `Designation: ${values.designation}`,
    `Phone: ${values.phone}`,
    `Email: ${values.email}`,
    `Project Name: ${values.projectName}`,
    `Project Location: ${values.projectLocation}`,
    `Project Type: ${values.projectType}`,
    `Approximate Inventory: ${values.approximateInventory}`,
    `Preferred Mandate Type: ${values.mandateType}`,
    values.notes.trim() ? `Additional Context: ${values.notes.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.companyName.trim()) {
    errors.companyName = 'Enter the builder or developer company name.';
  }
  if (!values.contactPerson.trim()) {
    errors.contactPerson = 'Enter the primary contact person’s name.';
  }
  if (!values.designation.trim()) {
    errors.designation = 'Enter the contact person’s designation or role.';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Enter a direct phone or WhatsApp number.';
  } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Enter a valid phone number (10 to 15 digits).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Enter an official email address.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.projectName.trim()) {
    errors.projectName = 'Enter the residential project name.';
  }
  if (!values.projectLocation.trim()) {
    errors.projectLocation = 'Enter the project micro-market or location.';
  }
  if (!values.projectType) {
    errors.projectType = 'Select a project type.';
  }
  if (!values.approximateInventory) {
    errors.approximateInventory = 'Select approximate inventory size.';
  }
  if (!values.mandateType) {
    errors.mandateType = 'Select a preferred mandate type.';
  }

  return errors;
}

const inputBaseClass =
  'mt-1.5 w-full border border-[#CFD7E3] bg-white px-4 py-3 text-sm text-[#102D59] placeholder:text-[#6B7A90] transition-colors focus:border-[#102D59] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B875]';

const labelBaseClass = 'block text-sm font-medium text-[#102D59]';

export function ContactSection({ selectedMandate, onMandateChange }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    ...INITIAL_VALUES,
    mandateType: selectedMandate,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedSummary | null>(null);

  const mountedAtRef = useRef<number>(Date.now());
  const lastSubmitAtRef = useRef<number>(0);

  useEffect(() => {
    setValues((prev) => ({ ...prev, mandateType: selectedMandate }));
  }, [selectedMandate]);

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (key === 'mandateType') {
      onMandateChange(value as MandateSelection);
    }
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusMessage(null);

    if (values.companyWebsite.trim().length > 0) {
      setStatusMessage('Unable to process this request. Please contact our desk directly.');
      return;
    }

    const now = Date.now();
    if (now - mountedAtRef.current < MIN_SUBMIT_MS) {
      setStatusMessage('Please review your details briefly before submitting the enquiry.');
      return;
    }

    if (lastSubmitAtRef.current > 0 && now - lastSubmitAtRef.current < COOLDOWN_MS) {
      setStatusMessage(
        'An enquiry was just prepared. Please wait a few seconds before sending again.',
      );
      return;
    }

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage('Please review the highlighted fields and try again.');
      return;
    }

    const formattedBody = formatEnquiryBody(values);
    const subject = `Mandate Enquiry: ${values.projectName} — ${values.companyName}`;
    const mailtoUrl = buildMailtoUrl(subject, formattedBody);
    const whatsappUrl = buildWhatsAppUrl(formattedBody);

    setSubmitting(true);
    let dispatchedToEndpoint = false;

    if (BRAND_CONFIG.enquiryEndpoint) {
      try {
        const response = await fetch(BRAND_CONFIG.enquiryEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            companyName: values.companyName.trim(),
            contactPerson: values.contactPerson.trim(),
            designation: values.designation.trim(),
            phone: values.phone.trim(),
            email: values.email.trim(),
            projectName: values.projectName.trim(),
            projectLocation: values.projectLocation.trim(),
            projectType: values.projectType,
            approximateInventory: values.approximateInventory,
            mandateType: values.mandateType,
            notes: values.notes.trim(),
          }),
        });
        dispatchedToEndpoint = response.ok;
        if (!response.ok) {
          setStatusMessage(
            'Direct submission could not be completed. Use the Email or WhatsApp buttons below to dispatch your prepared enquiry immediately.',
          );
        }
      } catch {
        setStatusMessage(
          'Network error while sending enquiry. Use the Email or WhatsApp buttons below to dispatch your prepared enquiry immediately.',
        );
      }
    }

    lastSubmitAtRef.current = Date.now();
    setSubmitting(false);
    setSubmitted({
      values: { ...values },
      mailtoUrl,
      whatsappUrl,
      dispatchedToEndpoint,
    });
  };

  const resetForm = () => {
    setSubmitted(null);
    setErrors({});
    setStatusMessage(null);
    setValues({ ...INITIAL_VALUES, mandateType: selectedMandate });
  };

  const directEmailHref = buildMailtoUrl(
    'Developer Mandate Enquiry — Proplister Global',
    'Hello Proplister Global,\n\nWe would like to discuss a residential project mandate partnership.\n\nCompany:\nProject Name:\nLocation:\nPhone:',
  );

  const directWhatsAppHref = buildWhatsAppUrl(
    'Hello Proplister Global, I am reaching out regarding a residential project mandate enquiry.',
  );

  return (
    <section id="enquiry" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left corporate advisory column */}
          <Reveal className="lg:col-span-5">
            <p className="inline-flex items-center gap-3 text-sm font-semibold text-[#9A7D3A]">
              <span className="h-px w-8 bg-[#D6B875]" aria-hidden="true" />
              Contact &amp; Enquiry
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.15] font-medium text-[#102D59] sm:text-4xl lg:text-[2.75rem]">
              Start a confidential developer enquiry
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#3C4B62]">
              Share brief details about your residential development and preferred mandate model.
              Every submission is reviewed directly by our mandate advisory desk.
            </p>

            <div className="mt-10 divide-y divide-[#DFE5EE] border-y border-[#DFE5EE]">
              <div className="flex items-start gap-4 py-5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#9A7D3A]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#102D59]">Direct Phone Lines</p>
                  <div className="mt-1.5 flex flex-col gap-1.5">
                    {BRAND_CONFIG.phones.map((phone) => (
                      <a
                        key={phone.raw}
                        href={`tel:${phone.tel}`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#102D59] underline decoration-[#D6B875] underline-offset-4 transition-colors hover:text-[#9A7D3A]"
                      >
                        <span>{phone.display}</span>
                        <span className="text-xs font-normal text-[#6B7A90] no-underline">
                          ({phone.label})
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#9A7D3A]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#102D59]">Email Enquiry Desk</p>
                  <a
                    href={directEmailHref}
                    className="mt-1 inline-block text-sm font-medium text-[#102D59] underline decoration-[#D6B875] underline-offset-4 transition-colors hover:text-[#9A7D3A]"
                  >
                    {BRAND_CONFIG.contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <MessageSquare
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#9A7D3A]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#102D59]">WhatsApp Advisory Desk</p>
                  <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1.5">
                    <a
                      href={directWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-sm font-medium text-[#102D59] underline decoration-[#D6B875] underline-offset-4 transition-colors hover:text-[#9A7D3A]"
                    >
                      WhatsApp {BRAND_CONFIG.phones[0].display}
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        'Hello Proplister Global, I am reaching out regarding a residential project mandate enquiry.',
                        BRAND_CONFIG.phones[1].raw,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-sm font-medium text-[#102D59] underline decoration-[#D6B875] underline-offset-4 transition-colors hover:text-[#9A7D3A]"
                    >
                      WhatsApp {BRAND_CONFIG.phones[1].display}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border border-[#DFE5EE] bg-[#F3F5F8] p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#9A7D3A]"
                  aria-hidden="true"
                />
                <div className="text-sm leading-relaxed text-[#3C4B62]">
                  <p className="font-semibold text-[#102D59]">Confidentiality &amp; Governance</p>
                  <p className="mt-1.5">
                    Project plans, inventory figures, and pricing discussions remain strictly
                    confidential. Submission of an enquiry does not constitute a mandate or
                    exclusive representation until a formal agreement is executed.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right developer enquiry form */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="border border-[#DFE5EE] bg-[#F3F5F8] p-6 sm:p-10">
              {submitted ? (
                <div className="animate-panel-fade space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-3.5 border-b border-[#DFE5EE] pb-6">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#9A7D3A]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-serif text-3xl font-medium text-[#102D59]">
                        {submitted.dispatchedToEndpoint
                          ? 'Mandate enquiry received'
                          : 'Mandate enquiry prepared'}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#3C4B62]">
                        {submitted.dispatchedToEndpoint
                          ? 'Your project enquiry has been sent to our advisory desk. You may also share a copy directly via WhatsApp or email below.'
                          : 'Your structured developer brief is ready below. Send it directly via email or WhatsApp to reach the Proplister Global advisory desk immediately.'}
                      </p>
                    </div>
                  </div>

                  {statusMessage && (
                    <div className="flex items-start gap-2.5 border border-[#D6B875] bg-white px-4 py-3 text-sm text-[#102D59]">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7D3A]" />
                      <p>{statusMessage}</p>
                    </div>
                  )}

                  <dl className="grid grid-cols-1 gap-4 border border-[#DFE5EE] bg-white p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#6B7A90]">Company</dt>
                      <dd className="mt-0.5 font-medium text-[#102D59]">
                        {submitted.values.companyName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6B7A90]">Contact Person</dt>
                      <dd className="mt-0.5 font-medium text-[#102D59]">
                        {submitted.values.contactPerson} ({submitted.values.designation})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6B7A90]">Project</dt>
                      <dd className="mt-0.5 font-medium text-[#102D59]">
                        {submitted.values.projectName} — {submitted.values.projectLocation}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6B7A90]">Preferred Mandate</dt>
                      <dd className="mt-0.5 font-medium text-[#102D59]">
                        {submitted.values.mandateType}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6B7A90]">Project Type &amp; Inventory</dt>
                      <dd className="mt-0.5 font-medium text-[#102D59]">
                        {submitted.values.projectType} ({submitted.values.approximateInventory})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6B7A90]">Contact Details</dt>
                      <dd className="mt-0.5 font-medium text-[#102D59]">
                        {submitted.values.phone} / {submitted.values.email}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={submitted.mailtoUrl}
                      className="inline-flex flex-1 items-center justify-center gap-2 border border-[#102D59] bg-[#102D59] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#173B70]"
                    >
                      <Mail className="h-4 w-4 text-[#D6B875]" aria-hidden="true" />
                      Send via Email
                    </a>
                    <a
                      href={submitted.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 border border-[#D6B875] bg-[#D6B875] px-5 py-3.5 text-sm font-semibold text-[#102D59] transition-colors hover:bg-[#E3CB96]"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      Send via WhatsApp
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-sm font-medium text-[#3C4B62] underline underline-offset-4 transition-colors hover:text-[#102D59]"
                  >
                    Submit another project enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="border-b border-[#DFE5EE] pb-5">
                    <h3 className="font-serif text-2xl font-medium text-[#102D59]">
                      Developer Project Enquiry Form
                    </h3>
                    <p className="mt-1 text-sm text-[#3C4B62]">
                      All fields marked with * are required to evaluate your mandate enquiry.
                    </p>
                  </div>

                  {/* Honeypot field */}
                  <div
                    className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                    aria-hidden="true"
                  >
                    <label htmlFor="companyWebsite">Company website</label>
                    <input
                      id="companyWebsite"
                      name="companyWebsite"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.companyWebsite}
                      onChange={(e) => updateField('companyWebsite', e.target.value)}
                    />
                  </div>

                  {statusMessage && (
                    <div
                      role="alert"
                      className="mt-6 flex items-start gap-2.5 border border-[#B91C1C]/30 bg-white px-4 py-3 text-sm text-[#991B1B]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <p>{statusMessage}</p>
                    </div>
                  )}

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="companyName" className={labelBaseClass}>
                        Company Name *
                      </label>
                      <input
                        id="companyName"
                        type="text"
                        required
                        autoComplete="organization"
                        placeholder="e.g., Horizon Residential Developers Pvt. Ltd."
                        value={values.companyName}
                        onChange={(e) => updateField('companyName', e.target.value)}
                        aria-invalid={Boolean(errors.companyName)}
                        className={inputBaseClass}
                      />
                      {errors.companyName && (
                        <p className="mt-1 text-xs text-[#991B1B]">{errors.companyName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contactPerson" className={labelBaseClass}>
                        Contact Person *
                      </label>
                      <input
                        id="contactPerson"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Full name"
                        value={values.contactPerson}
                        onChange={(e) => updateField('contactPerson', e.target.value)}
                        aria-invalid={Boolean(errors.contactPerson)}
                        className={inputBaseClass}
                      />
                      {errors.contactPerson && (
                        <p className="mt-1 text-xs text-[#991B1B]">{errors.contactPerson}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="designation" className={labelBaseClass}>
                        Designation *
                      </label>
                      <input
                        id="designation"
                        type="text"
                        required
                        autoComplete="organization-title"
                        placeholder="e.g., Managing Director, VP Sales"
                        value={values.designation}
                        onChange={(e) => updateField('designation', e.target.value)}
                        aria-invalid={Boolean(errors.designation)}
                        className={inputBaseClass}
                      />
                      {errors.designation && (
                        <p className="mt-1 text-xs text-[#991B1B]">{errors.designation}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className={labelBaseClass}>
                        Phone *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="+91 98XXX XXXXX"
                        value={values.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        className={inputBaseClass}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#991B1B]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className={labelBaseClass}>
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="name@company.com"
                        value={values.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        className={inputBaseClass}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#991B1B]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="projectName" className={labelBaseClass}>
                        Project Name *
                      </label>
                      <input
                        id="projectName"
                        type="text"
                        required
                        placeholder="Residential project name"
                        value={values.projectName}
                        onChange={(e) => updateField('projectName', e.target.value)}
                        aria-invalid={Boolean(errors.projectName)}
                        className={inputBaseClass}
                      />
                      {errors.projectName && (
                        <p className="mt-1 text-xs text-[#991B1B]">{errors.projectName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="projectLocation" className={labelBaseClass}>
                        Project Location *
                      </label>
                      <input
                        id="projectLocation"
                        type="text"
                        required
                        placeholder="City or micro-market"
                        value={values.projectLocation}
                        onChange={(e) => updateField('projectLocation', e.target.value)}
                        aria-invalid={Boolean(errors.projectLocation)}
                        className={inputBaseClass}
                      />
                      {errors.projectLocation && (
                        <p className="mt-1 text-xs text-[#991B1B]">{errors.projectLocation}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="projectType" className={labelBaseClass}>
                        Project Type *
                      </label>
                      <select
                        id="projectType"
                        value={values.projectType}
                        onChange={(e) => updateField('projectType', e.target.value)}
                        className={inputBaseClass}
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.projectType && (
                        <p className="mt-1 text-xs text-[#991B1B]">{errors.projectType}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="approximateInventory" className={labelBaseClass}>
                        Approximate Inventory *
                      </label>
                      <select
                        id="approximateInventory"
                        value={values.approximateInventory}
                        onChange={(e) => updateField('approximateInventory', e.target.value)}
                        className={inputBaseClass}
                      >
                        {INVENTORY_RANGES.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                      {errors.approximateInventory && (
                        <p className="mt-1 text-xs text-[#991B1B]">
                          {errors.approximateInventory}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="mandateType" className={labelBaseClass}>
                        Preferred Mandate Type *
                      </label>
                      <select
                        id="mandateType"
                        value={values.mandateType}
                        onChange={(e) =>
                          updateField('mandateType', e.target.value as MandateSelection)
                        }
                        className={inputBaseClass}
                      >
                        {MANDATE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.mandateType && (
                        <p className="mt-1 text-xs text-[#991B1B]">{errors.mandateType}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="notes" className={labelBaseClass}>
                        Project Stage &amp; Notes{' '}
                        <span className="font-normal text-[#6B7A90]">(optional)</span>
                      </label>
                      <textarea
                        id="notes"
                        rows={3}
                        placeholder="Share launch timeline, approval status, or specific sales requirements."
                        value={values.notes}
                        onChange={(e) => updateField('notes', e.target.value)}
                        className={inputBaseClass}
                      />
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col gap-4 border-t border-[#DFE5EE] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center border border-[#102D59] bg-[#102D59] px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#D6B875] hover:bg-[#173B70] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? 'Preparing Enquiry…' : 'Submit Mandate Enquiry'}
                    </button>
                    <p className="text-xs leading-relaxed text-[#6B7A90]">
                      Protected against automated spam submissions. Direct WhatsApp and email
                      dispatch options appear upon submission.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
