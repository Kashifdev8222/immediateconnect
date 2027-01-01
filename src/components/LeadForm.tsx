"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { UTM_KEYS, UTM_STORE } from "@/components/UtmCapture";

/*
 * Lead form: same fields, endpoint, payload and error handling as the
 * Immediate AI network, with offerName "ImmediateConnect-Site".
 * Speed: the phone library (intl-tel-input from cdnjs) and the country lookup
 * load only when the form is about to scroll into view.
 */

type IntlTelInstance = {
  getNumber: () => string;
  isValidNumber: () => boolean;
  destroy: () => void;
};

declare global {
  interface Window {
    intlTelInput?: (el: HTMLInputElement, opts: Record<string, unknown>) => IntlTelInstance;
    IMMEDIATE_CONNECT_CONFIG?: { leadApiEndpoint?: string };
  }
}

const ENDPOINT = "https://meridianc-au.com/webactive-gb.php";
const OFFER_NAME = "ImmediateConnect-Site";
const ITI_CSS = "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/19.2.16/css/intlTelInput.css";
const ITI_JS = "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/19.2.16/js/intlTelInput.min.js";
const ITI_UTILS = "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/19.2.16/js/utils.js";
const PREFERRED = ["gb", "us", "ca", "au", "de", "fr", "es", "it"];

/* country lookups, tried in order (same services as the Immediate AI network) */
const lookups: (() => Promise<string>)[] = [
  async () => {
    const r = await fetch("https://ipapi.co/json/");
    if (!r.ok) throw new Error("ipapi failed");
    const j = await r.json();
    if (typeof j.country !== "string") throw new Error("no country");
    return j.country.toLowerCase();
  },
  async () => {
    const r = await fetch("https://get.geojs.io/v1/ip/geo.json");
    if (!r.ok) throw new Error("geojs failed");
    const j = await r.json();
    if (typeof j.country_code !== "string") throw new Error("no country");
    return j.country_code.toLowerCase();
  },
  async () => {
    const r = await fetch("https://ipwho.is/");
    if (!r.ok) throw new Error("ipwhois failed");
    const j = await r.json();
    if (typeof j.country_code !== "string") throw new Error("no country");
    return j.country_code.toLowerCase();
  },
];

async function detectCountry() {
  try {
    const saved = localStorage.getItem("immediateconnect-country");
    if (saved) return saved;
  } catch {}
  for (const fn of lookups) {
    try {
      const c = await fn();
      try {
        localStorage.setItem("immediateconnect-country", c);
      } catch {}
      return c;
    } catch {}
  }
  return "us";
}

function loadScript(src: string) {
  return new Promise<void>((resolve) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      if (window.intlTelInput) return resolve();
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => resolve();
    document.head.appendChild(s);
  });
}

/* a fresh random password per lead instead of one shared password for everyone */
function makePassword() {
  const sets = ["ABCDEFGHJKLMNPQRSTUVWXYZ", "abcdefghijkmnopqrstuvwxyz", "23456789"];
  const all = sets.join("");
  const rand = (n: number) => {
    const a = new Uint32Array(1);
    crypto.getRandomValues(a);
    return a[0] % n;
  };
  const chars = sets.map((s) => s[rand(s.length)]);
  while (chars.length < 10) chars.push(all[rand(all.length)]);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}

type Errors = Partial<Record<"first_name" | "last_name" | "email" | "phone", string>>;

export default function LeadForm({
  formName = "lead-form",
  submitLabel = "Create Free Account",
  heading = "Create Your Free Account",
  tone = "dark",
}: {
  formName?: string;
  submitLabel?: string;
  heading?: string;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  const itiClass = light ? "iti-light" : "iti-dark";
  const router = useRouter();
  const pathname = usePathname();
  const wrapRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const itiRef = useRef<IntlTelInstance | null>(null);

  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [agree, setAgree] = useState(true);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting">("idle");
  const [formError, setFormError] = useState("");

  /* lazy-load the phone widget when the form is close to the viewport */
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    let cancelled = false;

    const init = async () => {
      if (!document.querySelector(`link[href="${ITI_CSS}"]`)) {
        const l = document.createElement("link");
        l.rel = "stylesheet";
        l.href = ITI_CSS;
        document.head.appendChild(l);
      }
      const [, country] = await Promise.all([loadScript(ITI_JS), detectCountry()]);
      if (!cancelled && phoneRef.current && window.intlTelInput && !itiRef.current) {
        itiRef.current = window.intlTelInput(phoneRef.current, {
          initialCountry: country,
          separateDialCode: true,
          preferredCountries: PREFERRED,
          countrySearch: true,
          utilsScript: ITI_UTILS,
          /* never open the fullscreen mobile popup, keep the list anchored
             under the field on every device */
          useFullscreenPopup: false,
          /* keep the country list inside the form so phones show the same
             anchored dropdown as desktop instead of the fullscreen popup */
          dropdownContainer: wrapRef.current?.querySelector(`.${itiClass}`) || undefined,
        });
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          init();
        }
      },
      { rootMargin: "400px" }
    );
    io.observe(wrap);

    return () => {
      cancelled = true;
      io.disconnect();
      itiRef.current?.destroy();
      itiRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const clear = (k: keyof Errors) =>
    setErrors((e) => {
      const n = { ...e };
      delete n[k];
      return n;
    });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");

    const honeypot = e.currentTarget.querySelector<HTMLInputElement>('input[name="website"]');
    if (honeypot && honeypot.value) return;

    const errs: Errors = {};
    if (!first.trim()) errs.first_name = "Please enter your first name.";
    if (!last.trim()) errs.last_name = "Please enter your last name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errs.email = "Please enter a valid email address.";
    if (!phone.trim()) errs.phone = "Please enter your phone number.";
    else if (itiRef.current ? !itiRef.current.isValidNumber() : phone.trim().length < 6)
      errs.phone = "Please enter a valid phone number.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("submitting");

    const params = new URLSearchParams(window.location.search);
    let utm: Record<string, string> = {};
    try {
      utm = JSON.parse(sessionStorage.getItem(UTM_STORE) || "{}");
    } catch {}
    UTM_KEYS.forEach((k) => {
      const v = params.get(k);
      if (v) utm[k] = v;
    });

    const payload = {
      firstName: first.trim(),
      lastName: last.trim(),
      email: email.trim(),
      phone: itiRef.current?.getNumber?.() || phone.trim(),
      password: makePassword(),
      offerName: OFFER_NAME,
      offerWebsite: window.location.hostname,
      custom1: window.location.hostname,
      custom2: window.location.href,
      custom3: "a",
      ...utm,
    };

    try {
      const endpoint = window.IMMEDIATE_CONNECT_CONFIG?.leadApiEndpoint || ENDPOINT;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (data.status === "error") {
        const fieldErrs: Errors = {};
        try {
          const raw = data?._debug?.affilix_raw;
          if (typeof raw === "string") {
            (JSON.parse(raw)?.errors || []).forEach((er: { code: number; message: string }) => {
              if (er.code === 10001 || er.code === 10006) fieldErrs.first_name = er.message;
              if (er.code === 10002 || er.code === 10007) fieldErrs.last_name = er.message;
              if (er.code === 10003 || er.code === 10008) fieldErrs.email = er.message;
              if (er.code === 10005) fieldErrs.phone = er.message;
            });
          }
        } catch {}
        const has = Object.keys(fieldErrs).length > 0;
        if (has) setErrors(fieldErrs);
        setFormError(!has && data.message ? data.message : "Server error. Please try again.");
        setStatus("idle");
        return;
      }
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      router.push("/thank-you");
    } catch {
      setFormError("Something went wrong. Please try again or contact support.");
      setStatus("idle");
    }
  };

  const label = light
    ? "text-xs font-semibold uppercase tracking-[0.2em] text-ink/55"
    : "text-xs font-semibold uppercase tracking-[0.2em] text-white/55";
  const input = light
    ? "mt-3 w-full rounded-xl border bg-white px-4 py-3 text-base text-ink placeholder:text-ink/30 transition-colors focus:outline-none"
    : "mt-3 w-full rounded-xl border bg-white/[0.04] px-4 py-3 text-base text-white placeholder:text-white/25 transition-colors focus:outline-none";
  const line = (k: keyof Errors) =>
    errors[k]
      ? light
        ? "border-red-500 focus:border-red-500"
        : "border-danger/70 focus:border-danger"
      : light
        ? "border-slate-300 focus:border-electric-500"
        : "border-white/10 focus:border-electric-400";
  const errText = light ? "text-red-500" : "text-danger";

  return (
    <div ref={wrapRef}>
      <h3
        className={`mb-7 flex items-center gap-3 font-display text-xl font-bold sm:text-2xl ${
          light ? "text-ink" : "text-white"
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full ${light ? "bg-electric-500" : "bg-cyan-glow shadow-[0_0_12px_rgba(34,211,238,0.9)]"}`}
        />
        {heading}
      </h3>
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${formName}-first`} className={label}>
              First Name <span className="text-danger">*</span>
            </label>
            <input
              id={`${formName}-first`}
              name="first_name"
              type="text"
              placeholder="John"
              autoComplete="given-name"
              value={first}
              onChange={(e) => {
                setFirst(e.target.value);
                clear("first_name");
              }}
              className={`${input} ${line("first_name")}`}
            />
            {errors.first_name && <p className={`mt-2 text-sm ${errText}`}>{errors.first_name}</p>}
          </div>
          <div>
            <label htmlFor={`${formName}-last`} className={label}>
              Last Name <span className="text-danger">*</span>
            </label>
            <input
              id={`${formName}-last`}
              name="last_name"
              type="text"
              placeholder="Doe"
              autoComplete="family-name"
              value={last}
              onChange={(e) => {
                setLast(e.target.value);
                clear("last_name");
              }}
              className={`${input} ${line("last_name")}`}
            />
            {errors.last_name && <p className={`mt-2 text-sm ${errText}`}>{errors.last_name}</p>}
          </div>
          <div>
            <label htmlFor={`${formName}-email`} className={label}>
              Email Address <span className="text-danger">*</span>
            </label>
            <input
              id={`${formName}-email`}
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clear("email");
              }}
              className={`${input} ${line("email")}`}
            />
            {errors.email && <p className={`mt-2 text-sm ${errText}`}>{errors.email}</p>}
          </div>
          <div>
            <label htmlFor={`${formName}-phone`} className={label}>
              Phone Number <span className="text-danger">*</span>
            </label>
            <div className={`${itiClass} mt-3`}>
              <input
                ref={phoneRef}
                id={`${formName}-phone`}
                name="phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  clear("phone");
                }}
                className={`w-full rounded-xl border px-4 py-3 text-base transition-colors focus:outline-none ${
                  light
                    ? "bg-white text-ink placeholder:text-ink/30"
                    : "bg-white/[0.04] text-white placeholder:text-white/25"
                } ${line("phone")}`}
              />
            </div>
            {errors.phone && <p className={`mt-2 text-sm ${errText}`}>{errors.phone}</p>}
          </div>
        </div>

        <input type="hidden" name="source_page" value={pathname} readOnly />
        <input type="hidden" name="form_name" value={formName} readOnly />
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

        <div className="flex items-start gap-3">
          <input
            id={`${formName}-privacy`}
            name="privacy"
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[#22d3ee]"
          />
          <label
            htmlFor={`${formName}-privacy`}
            className={`text-sm leading-relaxed ${light ? "text-ink/60" : "text-white/60"}`}
          >
            I agree to the{" "}
            <Link
              href="/terms-and-conditions"
              className={`font-semibold underline ${light ? "text-electric-700" : "text-white"}`}
            >
              Terms
            </Link>
            ,{" "}
            <Link
              href="/privacy-policy"
              className={`font-semibold underline ${light ? "text-electric-700" : "text-white"}`}
            >
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link
              href="/risk-disclosure"
              className={`font-semibold underline ${light ? "text-electric-700" : "text-white"}`}
            >
              Risk Disclosure
            </Link>
            , and that my details are shared with our account partner.
          </label>
        </div>

        <button
          type="submit"
          disabled={status === "submitting" || !agree}
          aria-busy={status === "submitting"}
          className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Submitting..." : submitLabel}
          {status !== "submitting" && <span aria-hidden="true">→</span>}
        </button>

        {formError && (
          <p className={`text-sm ${errText}`} role="alert">
            {formError}
          </p>
        )}
      </form>
    </div>
  );
}
