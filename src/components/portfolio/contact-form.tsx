import { useState, type FormEvent, type ReactNode } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";

import { contactSchema, type ContactField, type ContactInput } from "@/lib/contact";
import { submitContact } from "@/lib/contact.functions";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const initialValues: ContactInput = {
  name: "",
  email: "",
  company: "",
  projectType: "",
  message: "",
  trap: "",
};

type FieldErrors = Partial<Record<ContactField, string>>;

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const callSubmitContact = useServerFn(submitContact);
  const mutation = useMutation({ mutationFn: callSubmitContact });

  function updateField(field: ContactField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setFormError("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    const result = contactSchema.safeParse(values);
    if (!result.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (
          typeof field === "string" &&
          field in initialValues &&
          !nextErrors[field as ContactField]
        ) {
          nextErrors[field as ContactField] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    mutation.mutate(
      { data: result.data },
      {
        onSuccess: (response) => {
          if (!response.ok) {
            setFormError("Your message could not be saved. Please try again in a moment.");
            return;
          }
          setSubmitted(true);
          setValues(initialValues);
          setErrors({});
        },
        onError: () => setFormError("Something interrupted the message. Please try again."),
      },
    );
  }

  if (submitted) {
    return (
      <div className="form-success" role="status">
        <span className="form-success-icon">
          <Check size={28} />
        </span>
        <span className="eyebrow">Message received</span>
        <h3>Thank you. I'll take it from here.</h3>
        <p>Your project details have been sent. I'll read through them and get back to you.</p>
        <button onClick={() => setSubmitted(false)}>
          Send another enquiry <ArrowUpRight size={16} />
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <FormField label="Your name" error={errors.name} htmlFor="contact-name">
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            placeholder="Jane Smith"
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            maxLength={80}
          />
        </FormField>
        <FormField label="Email address" error={errors.email} htmlFor="contact-email">
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="jane@company.com"
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            maxLength={255}
          />
        </FormField>
      </div>
      <div className="form-row">
        <FormField label="Company (optional)" error={errors.company} htmlFor="contact-company">
          <input
            id="contact-company"
            name="company"
            autoComplete="organization"
            placeholder="Your company"
            value={values.company}
            onChange={(event) => updateField("company", event.target.value)}
            maxLength={120}
          />
        </FormField>
        <FormField
          label="What can I help with?"
          error={errors.projectType}
          htmlFor="contact-project-type"
        >
          <Select
            value={values.projectType}
            onValueChange={(value) => updateField("projectType", value)}
          >
            <SelectTrigger
              id="contact-project-type"
              className="contact-select"
              aria-invalid={Boolean(errors.projectType)}
              aria-describedby={errors.projectType ? "contact-projectType-error" : undefined}
            >
              <SelectValue placeholder="Choose a project type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="New website">New website</SelectItem>
              <SelectItem value="Website redesign">Website redesign</SelectItem>
              <SelectItem value="Product design">Product design</SelectItem>
              <SelectItem value="E-commerce">E-commerce</SelectItem>
              <SelectItem value="Something else">Something else</SelectItem>
            </SelectContent>
          </Select>
        </FormField>
      </div>
      <FormField
        label="Tell me a little about the project"
        error={errors.message}
        htmlFor="contact-message"
      >
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="A little context, what you need, and where you are in the process…"
          value={values.message}
          onChange={(event) => updateField("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          maxLength={1500}
        />
        <span className="character-count">{values.message.length} / 1,500</span>
      </FormField>
      <div className="form-trap" aria-hidden="true">
        <label htmlFor="contact-trap">Leave this field empty</label>
        <input
          id="contact-trap"
          name="trap"
          tabIndex={-1}
          autoComplete="off"
          value={values.trap}
          onChange={(event) => updateField("trap", event.target.value)}
        />
      </div>
      {formError && (
        <p className="form-error-banner" role="alert">
          {formError}
        </p>
      )}
      <div className="form-submit-row">
        <p>
          No polished brief needed.
          <br />A few honest lines are plenty.
        </p>
        <button className="button button--accent" type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? (
            <>
              <LoaderCircle className="animate-spin" size={17} /> Sending…
            </>
          ) : (
            <>
              Send enquiry <ArrowUpRight size={17} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

interface FormFieldProps {
  label: string;
  error: string | undefined;
  htmlFor: string;
  children: ReactNode;
}

function FormField({ label, error, htmlFor, children }: FormFieldProps) {
  const errorId =
    htmlFor === "contact-project-type" ? "contact-projectType-error" : `${htmlFor}-error`;
  return (
    <div className="form-field">
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {error && (
        <span className="form-field-error" id={errorId} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
