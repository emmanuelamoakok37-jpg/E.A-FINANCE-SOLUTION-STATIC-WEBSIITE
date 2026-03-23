"use client";

import { useState, type FormEvent } from "react";
import styles from "./ContactForm.module.css";

type Errors = Partial<Record<"name" | "email" | "phone" | "message", string>>;

function validate(
  name: string,
  email: string,
  phone: string,
  message: string,
): Errors {
  const e: Errors = {};
  if (!name.trim()) e.name = "Please enter your name.";
  if (!email.trim()) e.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    e.email = "Enter a valid email address.";
  if (!phone.trim()) e.phone = "Please enter a phone number we can reach.";
  if (!message.trim()) e.message = "Please share a short note about your enquiry.";
  return e;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const next = validate(name, email, phone, message);
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setSent(true);
    }, 450);
  };

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-name">
          Full name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
          value={name}
          onChange={(ev) => setName(ev.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
        />
        {errors.name ? (
          <p id="contact-name-error" className={styles.error} role="alert">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-email">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
          value={email}
          onChange={(ev) => setEmail(ev.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
        />
        {errors.email ? (
          <p id="contact-email-error" className={styles.error} role="alert">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-phone">
          Phone
        </label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className={`${styles.input} ${errors.phone ? styles.inputError : ""}`}
          value={phone}
          onChange={(ev) => setPhone(ev.target.value)}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "contact-phone-error" : undefined}
        />
        {errors.phone ? (
          <p id="contact-phone-error" className={styles.error} role="alert">
            {errors.phone}
          </p>
        ) : null}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-message">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          className={`${styles.textarea} ${errors.message ? styles.inputError : ""}`}
          value={message}
          onChange={(ev) => setMessage(ev.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
        />
        {errors.message ? (
          <p id="contact-message-error" className={styles.error} role="alert">
            {errors.message}
          </p>
        ) : null}
      </div>

      <p className={styles.privacy}>
        We use this information only to respond to your enquiry. We do not sell
        contact data or add you to marketing lists without explicit consent.
      </p>

      <button type="submit" className={styles.submit} disabled={busy}>
        {busy ? "Sending" : "Send message"}
      </button>

      <div
        className={`${styles.success} ${sent ? styles.successVisible : ""}`}
        role="status"
        aria-live="polite"
      >
        {sent
          ? "Thank you. This is a static demonstration build, so no message was transmitted. Connect the form to your email service or CRM when deploying."
          : null}
      </div>
    </form>
  );
}
