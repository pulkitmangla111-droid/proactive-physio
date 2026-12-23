import { Link } from 'react-router-dom';
import { ArrowRight, Clock3, MapPin } from 'lucide-react';
import {
  formatINR,
  pricedServices,
  pricingCities,
  type PricingCategory,
  type PricingCity,
} from '@/data/pricing';

interface PricingTableProps {
  city?: PricingCity;
  serviceSlug?: string;
  category?: PricingCategory;
  title?: string;
}

export default function PricingTable({
  city,
  serviceSlug,
  category,
  title = 'Clear, upfront service pricing',
}: PricingTableProps) {
  const rows = pricedServices.filter((service) => {
    if (serviceSlug) return service.serviceSlug === serviceSlug;
    if (category) return service.category === category;
    return true;
  });
  const visibleCities = city
    ? pricingCities.filter((item) => item.slug === city)
    : pricingCities;

  if (rows.length === 0) return null;

  return (
    <section className="rounded-2xl border border-surface-300 bg-white p-4 shadow-sm sm:p-6 lg:rounded-3xl lg:p-7">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <span className="section-label">Transparent pricing</span>
          <h2 className="mt-3 font-display text-xl font-bold leading-tight text-navy-700 sm:text-2xl">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-light">
            Prices are shown in INR and vary only by the selected city and listed service.
          </p>
        </div>
        <Link to="/pricing" className="inline-flex min-h-10 shrink-0 items-center gap-1 self-start text-sm font-semibold text-teal-600 transition-colors hover:text-teal-700 sm:self-auto">
          View all prices <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Compact cards are easier to scan on phones than a wide table. */}
      <div className="grid gap-3 md:hidden">
        {rows.map((service) => (
          <article key={service.id} className="rounded-xl border border-surface-200 bg-surface-50 p-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-start justify-between gap-3">
                <h3 className="min-w-0 text-sm font-bold leading-5 text-navy-700">{service.name}</h3>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-ink-light">
                  <Clock3 className="h-3 w-3" /> {service.duration} min
                </span>
              </div>
              <div className={visibleCities.length > 1 ? 'grid grid-cols-1 gap-2 pt-1 min-[360px]:grid-cols-2' : 'grid grid-cols-1 gap-2 pt-1'}>
                {visibleCities.map((item) => (
                  <div key={item.slug} className="flex items-center justify-between gap-3 rounded-lg bg-white px-3 py-2.5">
                    <span className="inline-flex min-w-0 items-center gap-1.5 text-xs font-medium text-ink-light">
                      <MapPin className="h-3 w-3 shrink-0 text-teal-600" />{item.name}
                    </span>
                    <span className="shrink-0 text-sm font-bold text-navy-700">{formatINR(service.prices[item.slug])}</span>
                  </div>
                ))}
              </div>
              <Link
                to={city ? `/book?service=${encodeURIComponent(service.serviceSlug || service.id)}&serviceName=${encodeURIComponent(service.name)}&location=${city}&price=${service.prices[city]}&duration=${service.duration}` : `/book?service=${encodeURIComponent(service.serviceSlug || service.id)}&serviceName=${encodeURIComponent(service.name)}`}
                className="mt-1 inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-teal-50 px-3 py-2 text-sm font-semibold text-teal-700 transition-colors hover:bg-teal-100"
              >
                Request booking <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-surface-300 text-xs uppercase tracking-wide text-ink-light">
              <th className="py-3 pr-4 font-semibold">Service</th>
              <th className="py-3 pr-4 font-semibold">Duration</th>
              {visibleCities.map((item) => (
                <th key={item.slug} className="px-3 py-3 text-right font-semibold">{item.name}</th>
              ))}
              <th className="py-3 pl-3 text-right font-semibold">Booking</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((service) => (
              <tr key={service.id} className="border-b border-surface-100 last:border-0">
                <td className="py-3 pr-4 font-semibold text-navy-700">{service.name}</td>
                <td className="whitespace-nowrap py-3 pr-4 text-ink-light">
                  <span className="inline-flex items-center gap-1"><Clock3 className="h-3.5 w-3.5" />{service.duration} min</span>
                </td>
                {visibleCities.map((item) => (
                  <td key={item.slug} className="whitespace-nowrap px-3 py-3 text-right font-bold text-navy-700">
                    {formatINR(service.prices[item.slug])}
                  </td>
                ))}
                <td className="py-3 pl-3 text-right">
                  <Link
                    to={city ? `/book?service=${encodeURIComponent(service.serviceSlug || service.id)}&serviceName=${encodeURIComponent(service.name)}&location=${city}&price=${service.prices[city]}&duration=${service.duration}` : `/book?service=${encodeURIComponent(service.serviceSlug || service.id)}&serviceName=${encodeURIComponent(service.name)}`}
                    className="whitespace-nowrap text-xs font-semibold text-teal-600 hover:text-teal-700"
                  >
                    Request <ArrowRight className="inline h-3 w-3" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 border-t border-surface-100 pt-4 text-xs leading-5 text-ink-light">
        Home-visit travel within the normal service area is included. Any exceptional out-of-area charge is disclosed before confirmation. A booking is confirmed only after the team checks availability.
      </p>
    </section>
  );
}
