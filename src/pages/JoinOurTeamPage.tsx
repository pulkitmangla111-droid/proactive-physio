import { useState } from 'react';
import { CheckCircle2, Send, BriefcaseBusiness, MapPin, Mail, Phone } from 'lucide-react';
import SEO from '@/components/SEO';
import PageHeader from '@/components/PageHeader';
import { submitEnquiry } from '@/lib/enquiry';

const cities = ['Delhi', 'Gurugram', 'Chandigarh', 'Other'];
const experienceOptions = ['0–1 years', '1–3 years', '3–5 years', '5–10 years', '10+ years'];

export default function JoinOurTeamPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [qualification, setQualification] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [experience, setExperience] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setError('');
    setSubmitting(true);

    const form = event.currentTarget;
    const honeypot = (form.elements.namedItem('website') as HTMLInputElement)?.value || '';

    try {
      await submitEnquiry({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        city,
        service: 'Join Our Team Application',
        role: `Physiotherapist | Qualification: ${qualification.trim()} | Specialization: ${specialization.trim()} | Experience: ${experience}`,
        message: message.trim() || 'No additional message provided.',
        type: 'physiotherapist',
        website: honeypot,
        sourcePage: window.location.href,
      });
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err instanceof Error ? err.message : "We couldn't submit your application. Please try again or contact us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEO
        title="Join Our Team | Physiotherapist Opportunities | ProActive Physio"
        description="Are you a qualified physiotherapist interested in working with ProActive Physio? Share your details to connect with our team in Delhi, Gurugram and Chandigarh."
      />
      <PageHeader
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Join Our Team' }]}
        label="Careers at ProActive Physio"
        title="Join Our Team"
        subtitle="Are you a qualified physiotherapist interested in working with us? We would love to connect with you. Share your details and our team will get in touch."
      />

      <section className="py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-3 lg:gap-10">
            <aside className="space-y-5">
              <div className="card">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50">
                  <BriefcaseBusiness className="h-6 w-6 text-teal-600" />
                </div>
                <h2 className="mt-4 font-display text-lg font-bold text-navy-700">Work with ProActive Physio</h2>
                <p className="mt-2 text-sm leading-6 text-ink-light">
                  We welcome qualified physiotherapists who are interested in supporting athletes, teams and clients across our service locations.
                </p>
              </div>
              <div className="card space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                  <div><h3 className="text-sm font-semibold text-navy-700">Service locations</h3><p className="mt-1 text-sm text-ink-light">Delhi · Gurugram · Chandigarh</p></div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                  <div><h3 className="text-sm font-semibold text-navy-700">Email</h3><a className="break-all text-sm text-ink-light hover:text-teal-600" href="mailto:proactivephysioteam@gmail.com">proactivephysioteam@gmail.com</a></div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                  <div><h3 className="text-sm font-semibold text-navy-700">Phone</h3><a className="text-sm text-ink-light hover:text-teal-600" href="tel:+918360867991">+91 83608 67991</a></div>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-2">
              {submitted ? (
                <div className="card flex flex-col items-center py-14 text-center" role="status" aria-live="polite">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-50"><CheckCircle2 className="h-8 w-8 text-teal-600" /></div>
                  <h2 className="mt-5 font-display text-2xl font-bold text-navy-700">Application submitted</h2>
                  <p className="mt-3 max-w-md text-sm leading-6 text-ink-light">Thank you for your interest in joining ProActive Physio. Your details have been submitted to our team. We will contact you if there is a suitable opportunity.</p>
                  <button type="button" onClick={() => setSubmitted(false)} className="btn-outline mt-6">Submit another application</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="card">
                  <h2 className="font-display text-xl font-bold text-navy-700">Physiotherapist application</h2>
                  <p className="mt-2 text-sm text-ink-light">Please share your professional details. All fields are required except the message.</p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="join-name" className="mb-1.5 block text-xs font-semibold text-navy-600">Full Name</label>
                      <input id="join-name" name="name" type="text" autoComplete="name" required maxLength={120} value={name} onChange={(e) => setName(e.target.value)} className="input-field" placeholder="Your full name" />
                    </div>
                    <div>
                      <label htmlFor="join-phone" className="mb-1.5 block text-xs font-semibold text-navy-600">Mobile Number</label>
                      <input id="join-phone" name="phone" type="tel" autoComplete="tel" required pattern="[+()0-9 .-]{10,20}" title="Enter a valid phone number" value={phone} onChange={(e) => setPhone(e.target.value)} className="input-field" placeholder="+91 98765 43210" />
                    </div>
                    <div>
                      <label htmlFor="join-email" className="mb-1.5 block text-xs font-semibold text-navy-600">Email Address</label>
                      <input id="join-email" name="email" type="email" autoComplete="email" required maxLength={160} value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" placeholder="you@example.com" />
                    </div>
                    <div>
                      <label htmlFor="join-city" className="mb-1.5 block text-xs font-semibold text-navy-600">City</label>
                      <select id="join-city" name="city" required value={city} onChange={(e) => setCity(e.target.value)} className="select-field">
                        <option value="">Select your city</option>
                        {cities.map((item) => <option key={item} value={item}>{item}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="join-qualification" className="mb-1.5 block text-xs font-semibold text-navy-600">Qualification</label>
                      <input id="join-qualification" name="qualification" type="text" required maxLength={160} value={qualification} onChange={(e) => setQualification(e.target.value)} className="input-field" placeholder="e.g. BPT, MPT" />
                    </div>
                    <div>
                      <label htmlFor="join-specialization" className="mb-1.5 block text-xs font-semibold text-navy-600">Specialization</label>
                      <input id="join-specialization" name="specialization" type="text" required maxLength={160} value={specialization} onChange={(e) => setSpecialization(e.target.value)} className="input-field" placeholder="e.g. Sports Physiotherapy" />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="join-experience" className="mb-1.5 block text-xs font-semibold text-navy-600">Years of Experience</label>
                      <select id="join-experience" name="experience" required value={experience} onChange={(e) => setExperience(e.target.value)} className="select-field">
                        <option value="">Select experience</option>
                        {experienceOptions.map((item) => <option key={item} value={item}>{item}</option>)}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="join-message" className="mb-1.5 block text-xs font-semibold text-navy-600">Message <span className="font-normal text-ink-light">(Optional)</span></label>
                      <textarea id="join-message" name="message" rows={4} maxLength={2000} value={message} onChange={(e) => setMessage(e.target.value)} className="input-field resize-y" placeholder="Tell us a little about your experience or availability..." />
                    </div>
                  </div>

                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                  {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
                  <button type="submit" disabled={submitting} className="btn-primary mt-6 w-full justify-center disabled:cursor-not-allowed disabled:opacity-60">
                    <Send className="h-4 w-4" />{submitting ? 'Submitting...' : 'Submit Application'}
                  </button>
                  <p className="mt-3 text-xs leading-5 text-ink-light">Your information will be sent securely through our existing enquiry system and used to contact you about potential opportunities.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
