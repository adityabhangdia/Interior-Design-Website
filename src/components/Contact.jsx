import { useState } from "react";
import { CONTACT_INFO } from "../data/data";
import { useInView } from "../hooks/useInView";
import { MapPin, Mail, Phone, CheckCircle2 } from "lucide-react";

/**
 * Contact Section — editorial layout with contact info left,
 * inquiry form right. Simulates submission with success state.
 */
export default function Contact() {
  const [sectionRef, inView] = useInView();
  const [form, setForm] = useState({ name: "", email: "", project: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Name is required";
    if (!form.email.trim())   e.email   = "Email is required";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSubmitting(true);
    // Simulate async submit
    setTimeout(() => { setSubmitting(false); setSubmitted(true); }, 1800);
  };

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => { const copy = { ...er }; delete copy[field]; return copy; });
  };

  return (
    <section id="contact" ref={sectionRef} className="bg-stone-950 py-28 px-6">
      <div className="max-w-7xl mx-auto">

        {/* ── Header ── */}
        <div
          className={`text-center mb-20 transition-all duration-700
            ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-gold-400 text-xs tracking-[0.4em] uppercase mb-4">Get In Touch</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-cream-100 leading-tight">
            Let's Create Together
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">

          {/* ── Left — Contact Info ── */}
          <div
            className={`lg:col-span-2 transition-all duration-700 delay-100
              ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >
            <p className="text-stone-400 text-sm leading-relaxed mb-10">
              Whether you're envisioning a full home renovation or a single
              statement room, we'd love to hear about your project. Reach out
              and a member of our design team will respond within 24 hours.
            </p>

            <div className="space-y-6">
              <InfoRow icon={MapPin} label="Studio" value={CONTACT_INFO.address} />
              <InfoRow icon={Mail}   label="Email"  value={CONTACT_INFO.email}   href={`mailto:${CONTACT_INFO.email}`} />
              <InfoRow icon={Phone}  label="Phone"  value={CONTACT_INFO.phone}   href={`tel:${CONTACT_INFO.phone}`} />
            </div>

            {/* Map placeholder */}
            <div className="mt-10 aspect-video bg-stone-900 border border-stone-800 flex items-center justify-center">
              <p className="text-stone-600 text-xs tracking-widest uppercase">Map Embed</p>
            </div>
          </div>

          {/* ── Right — Form ── */}
          <div
            className={`lg:col-span-3 transition-all duration-700 delay-200
              ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
          >
            {submitted ? (
              /* Success state */
              <div className="h-full flex flex-col items-center justify-center text-center py-20 gap-6">
                <CheckCircle2 size={48} className="text-gold-400" />
                <h3 className="font-serif text-2xl text-cream-100">Message Received</h3>
                <p className="text-stone-400 text-sm max-w-sm leading-relaxed">
                  Thank you for reaching out. A member of our team will be in
                  touch within 24 hours to discuss your vision.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <FormField
                    label="Full Name *"
                    value={form.name}
                    onChange={update("name")}
                    error={errors.name}
                  />
                  <FormField
                    label="Email Address *"
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    error={errors.email}
                  />
                </div>

                {/* Project type */}
                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-stone-400 mb-2">
                    Project Type
                  </label>
                  <select
                    value={form.project}
                    onChange={update("project")}
                    className="w-full bg-stone-900 border border-stone-700 text-stone-300 text-sm px-4 py-3
                      focus:outline-none focus:border-gold-400 transition-colors duration-300"
                  >
                    <option value="">Select a project type</option>
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Hospitality">Hospitality</option>
                    <option value="Consultation">Consultation Only</option>
                  </select>
                </div>

                <FormField
                  label="Tell Us About Your Vision *"
                  as="textarea"
                  rows={5}
                  value={form.message}
                  onChange={update("message")}
                  error={errors.message}
                />

                <button
                  type="submit"
                  disabled={submitting}
                  className={`w-full py-4 text-xs tracking-[0.2em] uppercase font-semibold transition-all duration-300
                    ${submitting
                      ? "bg-stone-700 text-stone-500 cursor-not-allowed"
                      : "bg-gold-400 text-stone-950 hover:bg-gold-300"
                    }`}
                >
                  {submitting ? "Sending…" : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Reusable form field (input or textarea). */
function FormField({ label, as = "input", value, onChange, error, type = "text", rows }) {
  const sharedClass = `w-full bg-stone-900 border text-stone-300 text-sm px-4 py-3
    focus:outline-none transition-colors duration-300 resize-none
    ${error ? "border-red-500" : "border-stone-700 focus:border-gold-400"}`;

  return (
    <div>
      <label className="block text-xs tracking-[0.2em] uppercase text-stone-400 mb-2">
        {label}
      </label>
      {as === "textarea" ? (
        <textarea className={sharedClass} value={value} onChange={onChange} rows={rows} />
      ) : (
        <input type={type} className={sharedClass} value={value} onChange={onChange} />
      )}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}

/** Info row with icon. */
function InfoRow({ icon: Icon, label, value, href }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 w-9 h-9 border border-stone-700 flex items-center justify-center">
        <Icon size={15} className="text-gold-400" />
      </div>
      <div>
        <p className="text-stone-500 text-[10px] tracking-[0.3em] uppercase">{label}</p>
        {href ? (
          <a href={href} className="text-stone-300 text-sm hover:text-gold-400 transition-colors duration-300">
            {value}
          </a>
        ) : (
          <p className="text-stone-300 text-sm">{value}</p>
        )}
      </div>
    </div>
  );
}

