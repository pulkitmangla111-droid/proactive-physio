import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Send, Users } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/PageHeader';
import { submitEnquiry } from '@/lib/enquiry';

const fieldClass = 'input-field';

export default function JoinOurTeamPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [city, setCity] = useState('');
  const [otherCity, setOtherCity] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setError('');

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const qualification = String(formData.get('qualification') || '').trim();
    const specialization = String(formData.get('specialization') || '').trim();
    const experience = String(formData.get('experience') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const website = String(formData.get('website') || '');
    const selectedCity = city === 'Other' ? otherCity.trim() : city;

    if (!name || !phone || !email || !selectedCity || !qualification || !specialization || !experience) {
      setError('Please complete all required fields before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      await submitEnquiry({
        name,
        phone,
        email,
        city: selectedCity,
        location: selectedCity,
        service: 'Join Our Team - Physiotherapist Application',
        role: `Qualification: ${qualification}`,
        message: [
          'APPLICATION: Join Our Team',
          `Specialization: ${specialization}`,
          `Years of Experience: ${experience}`,
          message ? `Additional Message: ${message}` : '',
        ].filter(Boolean).join('\n'),
        type: 'physiotherapist',
        website,
        sourcePage: window.location.href,
      });
      setSubmitted(true);
      form.reset();
      setCity('');
      setOtherCity('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'We could not submit your application. Please try again or email our team.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEO
        title="Join Our Team | Physiotherapist Opportunities | ProActive Physio"
        description="Are you a qualified physiotherapist interested in working with ProActive Physio? Share your qualifications, specialization and experience to connect with our team."
        structuredData={[{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Join Our Team - ProActive Physio',
          url: 'https://proactivephysio.in/join-our-team/',
          about: { '@type': 'Organization', name: 'ProActive Physio' },
        }]}
      />

      <PageHeader
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Join Our Team' }]}
        label="Career Opportunities"
        title="Grow Your Career with ProActive Physio"
        subtitle="Are you a qualified physiotherapist interested in working with us? We would love to connect with you. Share your details and our team will get in touch."
      />

      <section className="py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
            <aside className="space-y-6">
              <div className="rounded-2xl bg-navy-700 p-6 text-white sm:p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                  <Users className="h-6 w-6" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold">Work with our team</h2>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  We welcome interest from qualified physiotherapists who would like to explore professional opportunities with ProActive Physio.
                </p>
                <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
                  <div className="flex items-start gap-3 text-sm text-white/75">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
                    <span>Delhi · Gurugram · Chandigarh · Other locations</span>
                  </div>
                  <a href="mailto:proactivephysioteam@gmail.com" className="flex min-w-0 items-start gap-3 text-sm text-white/75 transition-colors hover:text-teal-300">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
                    <span className="break-anywhere">proactivephysioteam@gmail.com</span>
                  </a>
                </div>
              </div>
              <p className="text-xs leading-5 text-ink-light">
                Submitting this form is an expression of interest, not a guarantee of employment. Our team will contact you if there is a suitable opportunity.
              </p>
            </aside>

            <div>
              {submitted ? (
                <div className="card flex min-h-80 flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-50">
                    <CheckCircle2 className="h-8 w-8 text-teal-600" />
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-bold text-navy-700">Application submitted</h2>
                  <p className="mt-2 max-w-md text-sm leading-6 text-ink-light">
                    Thank you for your interest in joining ProActive Physio. Your details have been submitted to our team. We will get in touch if there is a suitable opportunity.
                  </p>
                  <button type="button" onClick={() => setSubmitted(false)} className="btn-outline mt-6">Submit another application</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="card" noValidate>
                  <div>
                    <span className="section-label">Physiotherapist application</span>
                    <h2 className="mt-3 font-display text-2xl font-bold text-navy-700">Tell us about yourself</h2>
                    <p className="mt-2 text-sm leading-6 text-ink-light">Fields marked with * are required.</p>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="applicant-name" className="mb-1.5 block text-xs font-semibold text-navy-600">Full Name *</label>
                      <input id="applicant-name" name="name" required maxLength={120} autoComplete="name" className={fieldClass} placeholder="Your full name" />
                    </div>
                    <div>
                      <label htmlFor="applicant-phone" className="mb-1.5 block text-xs font-semibold text-navy-600">Mobile Number *</label>
                      <input id="applicant-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" pattern="[+()0-9 .-]{7,25}" maxLength={25} className={fieldClass} placeholder="+91 98765 43210" />
                    </div>
                    <div>
                      <label htmlFor="applicant-email" className="mb-1.5 block text-xs font-semibold text-navy-600">Email Address *</label>
                      <input id="applicant-email" name="email" type="email" required maxLength={160} autoComplete="email" className={fieldClass} placeholder="you@example.com" />
                    </div>
                    <div>
                      <label htmlFor="applicant-city" className="mb-1.5 block text-xs font-semibold text-navy-600">City *</label>
                      <select id="applicant-city" required value={city} onChange={(event) => setCity(event.target.value)} className="select-field">
                        <option value="">Select your city</option>
                        <option>Delhi</option>
                        <option>Gurugram</option>
                        <option>Chandigarh</option>
                        <option>Other</option>
                      </select>
                    </div>
                    {city === 'Other' && (
                      <div className="sm:col-span-2">
                        <label htmlFor="applicant-other-city" className="mb-1.5 block text-xs font-semibold text-navy-600">Enter Your City *</label>
                        <input id="applicant-other-city" required value={otherCity} onChange={(event) => setOtherCity(event.target.value)} maxLength={120} className={fieldClass} placeholder="Your city" />
                      </div>
                    )}
                    <div>
                      <label htmlFor="applicant-qualification" className="mb-1.5 block text-xs font-semibold text-navy-600">Qualification *</label>
                      <input id="applicant-qualification" name="qualification" required maxLength={160} className={fieldClass} placeholder="e.g. BPT, MPT" />
                    </div>
                    <div>
                      <label htmlFor="applicant-specialization" className="mb-1.5 block text-xs font-semibold text-navy-600">Specialization *</label>
                      <input id="applicant-specialization" name="specialization" required maxLength={160} className={fieldClass} placeholder="e.g. Sports, Orthopaedics" />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="applicant-experience" className="mb-1.5 block text-xs font-semibold text-navy-600">Years of Experience *</label>
                      <select id="applicant-experience" name="experience" required defaultValue="" className="select-field">
                        <option value="" disabled>Select experience</option>
                        <option>Fresher</option>
                        <option>Less than 1 year</option>
                        <option>1–3 years</option>
                        <option>3–5 years</option>
                        <option>5–10 years</option>
                        <option>10+ years</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="applicant-message" className="mb-1.5 block text-xs font-semibold text-navy-600">Message <span className="font-normal text-ink-light">(Optional)</span></label>
                      <textarea id="applicant-message" name="message" rows={4} maxLength={2000} className={fieldClass + ' resize-y'} placeholder="Tell us a little more about your experience or the opportunity you are looking for." />
                    </div>
                  </div>

                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="applicant-website">Website</label>
                    <input id="applicant-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                  </div>

                  {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
                  <button type="submit" disabled={submitting} className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60">
                    <Send className="h-4 w-4" />
                    {submitting ? 'Submitting...' : 'Submit Application'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
