import { useState } from "react";
import type { FormEvent } from "react";
import { profile } from "../data/portfolio";

// Netlify finds this form through the hidden copy in index.html.
// Field names must match in both places.
const FORM_NAME = "contact";

const fields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "email", label: "Your email", type: "email", autoComplete: "email" },
  { name: "message", label: "Message", type: "textarea", autoComplete: "off" },
] as const;

type FieldName = (typeof fields)[number]["name"];
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const validate = (data: FormData): Errors => {
  const value = (name: FieldName) => String(data.get(name) ?? "").trim();
  const errors: Errors = {};
  if (!value("name")) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email")))
    errors.email = "Enter an email address, like name@example.com.";
  if (!value("message")) errors.message = "Write a message.";
  return errors;
};

const ContactForm = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);

    const found = validate(data);
    setErrors(found);
    const firstInvalid = fields.find(({ name }) => found[name]);
    if (firstInvalid) {
      setStatus("idle");
      form.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(
          [...data].map(([key, value]) => [key, String(value)]),
        ).toString(),
      });
      if (!response.ok) throw new Error(`Form returned ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  return (
    <form
      name={FORM_NAME}
      method="POST"
      noValidate
      onSubmit={handleSubmit}
      aria-label="Contact form"
      className="panel grid gap-5 p-6 sm:grid-cols-2 md:p-8"
    >
      <input type="hidden" name="form-name" value={FORM_NAME} />
      {/* Spam trap: people never see this field, bots fill it in. */}
      <p hidden>
        <label>
          Leave this empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      {fields.map(({ name, label, type, autoComplete }) => {
        const error = errors[name];
        const props = {
          id: `contact-${name}`,
          name,
          autoComplete,
          required: true,
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `contact-${name}-error` : undefined,
          className: "field",
        };
        return (
          <div key={name} className={type === "textarea" ? "sm:col-span-2" : ""}>
            <label htmlFor={props.id} className="mb-1.5 block font-medium">
              {label}
            </label>
            {type === "textarea" ? (
              <textarea {...props} rows={5} />
            ) : (
              <input {...props} type={type} />
            )}
            {error && (
              <p id={`contact-${name}-error`} className="mt-1.5 text-danger">
                {error}
              </p>
            )}
          </div>
        );
      })}

      <div className="sm:col-span-2">
        <button
          type="submit"
          aria-disabled={status === "sending"}
          className="btn btn-primary aria-disabled:cursor-wait aria-disabled:opacity-70 max-sm:w-full"
        >
          {status === "sending" ? "Sending..." : "Send message"}
        </button>

        <div role="status" className="not-empty:mt-5">
          {status === "sent" && <p>Message sent. I'll reply by email.</p>}
          {status === "failed" && (
            <p className="text-danger">
              Your message wasn't sent. Try again, or email me at{" "}
              <a href={`mailto:${profile.email}`} className="underline">
                {profile.email}
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </form>
  );
};

export default ContactForm;
