import { useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingForm, isConfigured, formAction, hiddenFields } from '@/data/bookingForm';
import { track } from '@/lib/analytics';

type Field = 'name' | 'email' | 'phone' | 'message';
const REQUIRED: Field[] = ['name', 'email', 'phone', 'message'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Honeypot: a real person never sees or fills this. Bots that parse the DOM and
// complete every input do. Named plausibly so it reads as a genuine field.
const TRAP = 'company-website';

interface BookingFormProps {
  variant?: 'panel' | 'full';
}

// Custom on-brand form that posts to a Google Form response endpoint (no-cors,
// via a hidden iframe sink). Demo mode until bookingForm.formId is set. Mirrors
// the exact contract of the Astro build's initBooking().
export function BookingForm({ variant = 'full' }: BookingFormProps) {
  const configured = isConfigured();
  const action = formAction();
  const e = bookingForm.entries;
  const formRef = useRef<HTMLFormElement>(null);
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  // A second submit while the first is in flight would double-count the lead.
  const submitted = useRef(false);

  const validate = (data: FormData): boolean => {
    const next: Partial<Record<Field, string>> = {};
    for (const key of REQUIRED) {
      const val = String(data.get(e[key] ?? key) ?? '').trim();
      if (!val) next[key] = 'This field is required.';
      else if (key === 'email' && !EMAIL_RE.test(val)) next[key] = 'Enter a valid email address.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (submitted.current) return;
    const form = ev.currentTarget;
    const data = new FormData(form);

    // Trap filled → a bot. Show the success state and send nothing, so the
    // sender learns nothing from the difference.
    if (String(data.get(TRAP) ?? '').trim()) {
      setDone(true);
      return;
    }

    if (!validate(data)) return;
    data.delete(TRAP);

    submitted.current = true;
    setSending(true);
    try {
      if (configured && action) {
        const params = new URLSearchParams(data as unknown as Record<string, string>);
        for (const [key, value] of hiddenFields()) params.append(key, value);
        await fetch(action, { method: 'POST', mode: 'no-cors', body: params });
      } else {
        await new Promise((r) => setTimeout(r, 500));
      }
      // Fired here rather than in the catch-all finally: a demo-mode or failed
      // submit must not be counted as a lead.
      if (configured) {
        track('generate_lead', {
          service: String(data.get(nameFor('service')) ?? ''),
          form_variant: variant,
        });
      }
    } catch {
      /* no-cors responses are opaque; fail soft */
    } finally {
      setSending(false);
      // Show the inline success state first — it is what the visitor sees if
      // navigation is blocked or slow — then move to /thank-you, which is the
      // URL Ads and Meta can actually count a conversion on.
      setDone(true);
      navigate('/thank-you');
    }
  };

  const nameFor = (key: Field | 'service') => e[key] ?? key;
  const clear = (key: Field) =>
    setErrors((prev) => ({ ...prev, [key]: undefined }));

  return (
    <form
      ref={formRef}
      className={`lead lead--${variant}`}
      onSubmit={onSubmit}
      noValidate
      aria-label="Book a discovery call"
    >
      <div className="lead__head">
        <p className="lead__eyebrow">Book a discovery call</p>
        <p className="lead__note text-secondary">
          A 45-minute conversation about the business, not the brief.
        </p>
      </div>

      <div className="lead__fields">
        <Text name={nameFor('name')} placeholder="Your name" autoComplete="name" error={errors.name} onInput={() => clear('name')} />
        <Text name={nameFor('email')} type="email" placeholder="Work email" autoComplete="email" error={errors.email} onInput={() => clear('email')} />
        <Text name={nameFor('phone')} type="tel" placeholder="Phone" autoComplete="tel" error={errors.phone} onInput={() => clear('phone')} />
        <div className="field field__select-wrap">
          <select className="field__input field__select" name={nameFor('service')} aria-label="What can we help with?" defaultValue={bookingForm.serviceOptions[0]}>
            {bookingForm.serviceOptions.map((opt) => (
              <option value={opt} key={opt}>
                {opt}
              </option>
            ))}
          </select>
          <span className="field__chev" aria-hidden="true">
            ↓
          </span>
        </div>
        {variant === 'full' && (
          <div className="field">
            <textarea
              className="field__input lead__textarea"
              name={nameFor('message')}
              placeholder="A sentence on what you’re building"
              rows={4}
              onInput={() => clear('message')}
            />
            {errors.message && <span className="field__error">{errors.message}</span>}
          </div>
        )}
        {variant === 'panel' && (
          <input type="hidden" name={nameFor('message')} value="(from hero panel)" readOnly />
        )}

        {/* Honeypot. Hidden from sight and from assistive tech, and skipped by
            tabbing, so no real visitor can reach it. Not type="hidden" — bots
            skip those. */}
        <div className="lead__trap" aria-hidden="true">
          <label htmlFor={TRAP}>Company website — leave this empty</label>
          <input
            id={TRAP}
            name={TRAP}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            defaultValue=""
          />
        </div>
      </div>

      <button type="submit" className="btn lead__submit" disabled={sending}>
        <span className="booking__submit-label">{sending ? 'Sending…' : 'Request my call'}</span>
        <span className="btn__arrow" aria-hidden="true">
          →
        </span>
      </button>
      <p className="lead__fine text-secondary">No obligation. We reply within two working days.</p>

      {done && (
        <div className="lead__success" role="status" aria-live="polite">
          <p className="lead__success-mark" aria-hidden="true">
            ✓
          </p>
          <h3 className="lead__success-title">Your request is in.</h3>
          <p className="text-secondary">We’ll be in touch shortly to arrange your call.</p>
        </div>
      )}

      {!configured && <p className="lead__demo">Demo mode — connect a Google Form in <code>src/data/bookingForm.ts</code>.</p>}
    </form>
  );
}

interface TextProps {
  name: string;
  type?: string;
  placeholder: string;
  autoComplete?: string;
  error?: string;
  onInput?: () => void;
}
function Text({ name, type = 'text', placeholder, autoComplete, error, onInput }: TextProps) {
  return (
    <div className={`field ${error ? 'is-invalid' : ''}`.trim()}>
      <input
        className="field__input"
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onInput={onInput}
      />
      {error && <span className="field__error">{error}</span>}
    </div>
  );
}
