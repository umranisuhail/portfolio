import { useState } from 'react';
import { contact, contactSection, socialLinks, profile } from '../data';
import { Icon } from '../utils/icons';
import SectionHeading from './common/SectionHeading';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const body = () =>
    `${contactSection.messageTemplate(form.name, form.message)}${form.email ? `\n\nMy email: ${form.email}` : ''}`;

  const sendEmail = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${form.name}`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${encodeURIComponent(body())}`;
  };

  const sendWhatsApp = () => {
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(body())}`, '_blank');
  };

  const rows = [
    { icon: 'location', label: 'Location', value: profile.location },
    { icon: 'mail', label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { icon: 'phone', label: 'Mobile', value: contact.phoneDisplay, href: `tel:${contact.phone}` },
    { icon: 'whatsapp', label: 'WhatsApp', value: contact.phoneDisplay, href: `https://wa.me/${contact.whatsapp}` },
  ];

  const field =
    'w-full rounded-sm border border-white/15 bg-white/10 px-4 py-3 text-white placeholder-white/40 outline-none focus:border-gold';

  return (
    <section id="contact" className="bg-navy-dark py-20">
      <div className="container-x">
        <SectionHeading title={contactSection.title} subtitle={contactSection.subtitle} light />

        <div className="grid gap-12 md:grid-cols-[1fr_1.2fr]">
          <div>
            {rows.map((r) => (
              <a
                key={r.label}
                href={r.href}
                onClick={r.href ? undefined : (e) => e.preventDefault()}
                target={r.label === 'WhatsApp' ? '_blank' : undefined}
                rel="noreferrer"
                className={`flex items-center gap-4 border-b border-white/10 py-4 text-white transition ${r.href ? 'hover:text-gold' : 'cursor-default'}`}
              >
                <Icon name={r.icon} size={22} className="text-gold" />
                <span>
                  <span className="block text-xs uppercase tracking-wider text-white/50">{r.label}</span>
                  {r.value}
                </span>
              </a>
            ))}

            <div className="mt-6 flex flex-wrap gap-2">
              {socialLinks
                .filter((s) => s.url)
                .map((s) => (
                  <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-4 py-1.5 text-xs text-white/80 hover:border-gold hover:text-gold">
                    {s.label}
                  </a>
                ))}
            </div>
          </div>

          <form onSubmit={sendEmail} className="grid gap-4">
            <input required className={field} placeholder="Your Name" value={form.name} onChange={set('name')} />
            <input type="email" className={field} placeholder="Your Email (optional)" value={form.email} onChange={set('email')} />
            <textarea required rows={5} className={field} placeholder="Tell me about your project" value={form.message} onChange={set('message')} />
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="btn-gold">
                <Icon name="mail" size={16} /> Send by Email
              </button>
              <button
                type="button"
                className="btn-ghost"
                disabled={!form.name || !form.message}
                onClick={sendWhatsApp}
              >
                <Icon name="whatsapp" size={16} /> Send on WhatsApp
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
