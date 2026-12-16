import { useEffect, useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import toast from "react-hot-toast";
import {
  getVolunteerOptions,
  submitVolunteerApplication,
  type AvailabilityOption,
  type VolunteerFormData,
  type VolunteerOption,
} from "../api/services/public/volunteer.service";
import { getErrorMessage } from "../lib/getErrorMessage";
import LeadershipVoicesGallery from "./LeadershipVoicesGallery";

type FormErrors = Record<string, string | undefined>;

type ApiValidationError = {
  errors?: Array<{ field: string; message: string }>;
};

const initialVolunteerForm: VolunteerFormData = {
  fullName: "",
  email: "",
  phone: "",
  areaOfInterest: "",
  availability: "",
  details: {},
  message: "",
};

const volunteerAreas = [
  ["Mentoring and coaching", "Guide emerging leaders through practical support and encouragement."],
  ["Events", "Help create welcoming, well-run programmes and community gatherings."],
  ["Community outreach", "Build relationships and connect LCF with local communities."],
  ["Communications", "Share our work through content, storytelling, and digital platforms."],
  ["Fundraising", "Support sustainable programmes through fundraising ideas and partnerships."],
  ["Admin support", "Bring your organisational skills to the work that keeps LCF moving."],
];

export default function GetInvolvedPage() {
  return (
    <>
      <VolunteerHero />
      <Ready />
      <LeadershipVoicesGallery />
    </>
  );
}

export function VolunteerHero() {
  return (
    <section className="relative mt-15 overflow-hidden bg-[#EA580C] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)
            `,
            backgroundSize: "35px 35px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative mx-auto mt-15 flex max-w-7xl flex-col gap-4 px-6 py-10 md:px-8 lg:px-12">
        <div className="flex max-w-3xl flex-col gap-4">
          <h1 className="text-2xl font-bold leading-[1.08] tracking-tight text-[#ffdcc0] md:text-4xl lg:text-5xl">
            Get Involved with LCF
          </h1>

          <p className="max-w-2xl text-base leading-7 text-white md:text-md md:leading-8">
            Share your skills, time, and perspective to help strengthen
            communities and develop future leaders.
          </p>
          <a href="#leadership-voices" className="inline-flex min-h-11 w-fit items-center rounded-lg border border-white bg-white px-4 py-2 font-semibold text-orange-800 hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            Explore Leadership Voices
          </a>
        </div>
      </div>
    </section>
  );
}

export function Ready() {
  const [options, setOptions] = useState<VolunteerOption[]>([]);
  const [availabilityOptions, setAvailabilityOptions] = useState<
    AvailabilityOption[]
  >([]);
  const [form, setForm] = useState<VolunteerFormData>(initialVolunteerForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [optionsError, setOptionsError] = useState("");

  useEffect(() => {
    let active = true;

    getVolunteerOptions()
      .then((volunteerFormOptions) => {
        if (active) {
          setOptions(volunteerFormOptions.options);
          setAvailabilityOptions(volunteerFormOptions.availabilityOptions);
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setOptionsError(
            getErrorMessage(error, "Unable to load volunteer opportunities."),
          );
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const selectedOption = options.find(
    (option) => option.value === form.areaOfInterest,
  );

  const volunteerMutation = useMutation({
    mutationFn: submitVolunteerApplication,
    onSuccess: (response) => {
      toast.success(response.message || "Thank you for volunteering. We will be in touch soon.");
      setForm(initialVolunteerForm);
      setErrors({});
    },
    onError: (error: unknown) => {
      const validationErrors = (error as AxiosError<ApiValidationError>)?.response
        ?.data?.errors;

      if (validationErrors?.length) {
        setErrors(
          validationErrors.reduce<FormErrors>((current, item) => {
            current[item.field] = item.message;
            return current;
          }, {}),
        );
        return;
      }

      setErrors({ form: getErrorMessage(error, "Unable to submit your application. Please try again.") });
    },
  });

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleAreaChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const areaOfInterest = event.target.value;
    setForm((current) => ({ ...current, areaOfInterest, details: {} }));
    setErrors((current) => ({ ...current, areaOfInterest: undefined }));
  };

  const handleDetailChange = (fieldName: string, value: string) => {
    setForm((current) => ({
      ...current,
      details: { ...current.details, [fieldName]: value },
    }));
    setErrors((current) => ({ ...current, [`details.${fieldName}`]: undefined }));
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};
    const fullName = form.fullName.trim();
    const email = form.email.trim().toLowerCase();
    const phone = form.phone?.trim() || "";
    const availability = form.availability.trim();
    const message = form.message?.trim() || "";

    if (fullName.length < 2 || fullName.length > 100) newErrors.fullName = "Enter a name between 2 and 100 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) newErrors.email = "Enter a valid email address.";
    if (phone.length > 20) newErrors.phone = "Phone number cannot exceed 20 characters.";
    if (!selectedOption) newErrors.areaOfInterest = "Select an area of interest.";
    if (!availabilityOptions.some((option) => option.value === availability)) newErrors.availability = "Select your availability.";
    if (message.length > 2000) newErrors.message = "Message cannot exceed 2,000 characters.";

    selectedOption?.fields.forEach((field) => {
      const value = form.details[field.name]?.trim() || "";
      if (field.required && !value) newErrors[`details.${field.name}`] = `${field.label} is required.`;
      else if (value.length > 1000) newErrors[`details.${field.name}`] = `${field.label} cannot exceed 1,000 characters.`;
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0
      ? { fullName, email, phone, availability, message }
      : null;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanForm = validateForm();
    if (!cleanForm) return;

    volunteerMutation.mutate({
      ...form,
      ...cleanForm,
      details: Object.fromEntries(
        Object.entries(form.details).map(([name, value]) => [name, value.trim()]),
      ),
    });
  };

  return (
    <section
      className="bg-white mx-auto px-4 md:px-8 lg:px-12 py-10 space-y-6"
      id="volunteer"
    >
      <div>
        <h2 className="text-lg font-bold text-gray-900 md:text-3xl">
          Volunteer with LCF
        </h2>
        <div className="mt-2 h-1 w-20 rounded-full bg-orange-500" />
        <p className="mt-4 max-w-3xl leading-7 text-gray-600">
          Choose the area where you can make the greatest contribution. We will
          review your application and get in touch.
        </p>
      </div>
      <div className="grid gap-x-8 gap-y-6 border-y border-orange-100 py-7 md:grid-cols-2 lg:grid-cols-3">
        {volunteerAreas.map(([title, description]) => (
          <div key={title} className="border-l-2 border-orange-500 pl-4">
            <h3 className="font-semibold text-gray-900">{title}</h3>
            <p className="mt-1 text-sm leading-6 text-gray-600">
              {description}
            </p>
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="rounded-xl bg-orange-500 p-6 text-white md:p-8">
        <div className="mb-6 space-y-2">
          <h2 className="text-xl font-bold">Ready to Volunteer?</h2>
          <p className="text-sm leading-6 text-orange-50">Tell us how you would like to contribute and we will be in touch.</p>
        </div>

        {optionsError ? <p role="alert" className="rounded-md bg-red-100 p-3 text-sm text-red-800">{optionsError}</p> : (
          <>
            {errors.form && <p role="alert" className="mb-5 rounded-md bg-red-100 p-3 text-sm text-red-800">{errors.form}</p>}
            <div className="grid gap-5 md:grid-cols-2">
              <FormField label="Full name" name="fullName" value={form.fullName} error={errors.fullName} onChange={handleChange} required maxLength={100} />
              <FormField label="Email address" name="email" type="email" value={form.email} error={errors.email} onChange={handleChange} required maxLength={254} />
              <FormField label="Phone number" name="phone" type="tel" value={form.phone || ""} error={errors.phone} onChange={handleChange} maxLength={20} />
              <div>
                <label htmlFor="availability" className="mb-2 block text-sm font-semibold">Availability <span aria-hidden="true">*</span></label>
                <select id="availability" name="availability" value={form.availability} onChange={handleChange} disabled={!availabilityOptions.length} required className={inputClassName(errors.availability)}>
                  <option value="">{availabilityOptions.length ? "Select availability" : "Loading availability..."}</option>
                  {availabilityOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
                <FieldError message={errors.availability} />
              </div>
              <div>
                <label htmlFor="areaOfInterest" className="mb-2 block text-sm font-semibold">Area of interest <span aria-hidden="true">*</span></label>
                <select id="areaOfInterest" value={form.areaOfInterest} onChange={handleAreaChange} disabled={!options.length} className={inputClassName(errors.areaOfInterest)}>
                  <option value="">{options.length ? "Select an opportunity" : "Loading opportunities..."}</option>
                  {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
                <FieldError message={errors.areaOfInterest} />
              </div>
            </div>

            {selectedOption && <div className="mt-5 grid gap-5 md:grid-cols-2">
              {selectedOption.fields.map((field) => {
                const error = errors[`details.${field.name}`];
                return <div key={field.name}>
                  <label htmlFor={`details-${field.name}`} className="mb-2 block text-sm font-semibold">{field.label}{field.required && <span aria-hidden="true"> *</span>}</label>
                  {field.type === "textarea" ? <textarea id={`details-${field.name}`} value={form.details[field.name] || ""} onChange={(event) => handleDetailChange(field.name, event.target.value)} required={field.required} maxLength={1000} className={`${inputClassName(error)} min-h-28`} /> : <input id={`details-${field.name}`} type="text" value={form.details[field.name] || ""} onChange={(event) => handleDetailChange(field.name, event.target.value)} required={field.required} maxLength={1000} className={inputClassName(error)} />}
                  <FieldError message={error} />
                </div>;
              })}
            </div>}

            <div className="mt-5">
              <label htmlFor="message" className="mb-2 block text-sm font-semibold">Why would you like to volunteer?</label>
              <textarea id="message" name="message" value={form.message || ""} onChange={handleChange} maxLength={2000} className={`${inputClassName(errors.message)} min-h-32`} />
              <FieldError message={errors.message} />
            </div>
            <button type="submit" disabled={volunteerMutation.isPending || !options.length || !availabilityOptions.length} className="mt-6 rounded-md bg-white px-5 py-3 text-sm font-semibold text-orange-600 transition hover:bg-orange-100 disabled:cursor-not-allowed disabled:opacity-70">
              {volunteerMutation.isPending ? "Submitting application..." : "Apply to Volunteer"}
            </button>
          </>
        )}
      </form>
    </section>
  );
}

function inputClassName(error?: string) {
  return `w-full rounded-md border bg-white p-3 text-gray-900 outline-none transition focus:border-orange-700 ${error ? "border-red-500" : "border-orange-200"}`;
}

type FormFieldProps = {
  label: string;
  name: "fullName" | "email" | "phone";
  type?: "text" | "email" | "tel";
  value: string;
  error?: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  required?: boolean;
  maxLength: number;
};

function FormField({
  label,
  name,
  type = "text",
  value,
  error,
  onChange,
  required = false,
  maxLength,
}: FormFieldProps) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-semibold">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        maxLength={maxLength}
        className={inputClassName(error)}
      />
      <FieldError message={error} />
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  return message ? <p role="alert" className="mt-1 text-sm text-red-100">{message}</p> : null;
}
