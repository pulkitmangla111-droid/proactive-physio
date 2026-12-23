import { Link } from 'react-router-dom';
import { ArrowRight, Clock3 } from 'lucide-react';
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
  // Always show all published city prices so visitors can compare locations
  // without needing to change the selected city first.
  const visibleCities = pricingCities;

  if (rows.length === 0) return null;

  return (
    <section className="rounded-2xl border border-surface-300 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="section-label">Transparent pricing</span>
          <h2 className="mt-2 font-display text-xl font-bold text-navy-700">{title}</h2>
          <p className="mt-1 text-sm text-ink-light">
            Compare transparent prices in Delhi, Gurugram and Chandigarh.
          </p>
        </div>
        <Link to="/pricing" className="inline-flex items-center gap-1 text-sm font-semibold text-teal-600 hover:text-teal-700">
          View all prices <ArrowRight className="h-4 w-4" />
        </Link>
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
      <div className="grid gap-3 md:hidden">
        {rows.map((service) => (
          <article key={service.id} className="rounded-xl border border-surface-200 bg-white p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-navy-700">{service.name}</h3>
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-ink-light"><Clock3 className="h-3.5 w-3.5" />{service.duration} min</p>
              </div>
              <Link
                to={city ? `/book?service=${encodeURIComponent(service.serviceSlug || service.id)}&serviceName=${encodeURIComponent(service.name)}&location=${city}&price=${service.prices[city]}&duration=${service.duration}` : `/book?service=${encodeURIComponent(service.serviceSlug || service.id)}&serviceName=${encodeURIComponent(service.name)}`}
                className="whitespace-nowrap text-xs font-semibold text-teal-600 hover:text-teal-700"
              >
                Request <ArrowRight className="inline h-3 w-3" />
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {pricingCities.map((item) => (
                <div key={item.slug} className="rounded-lg bg-surface-100 px-2 py-3 text-center">
                  <p className="text-[11px] font-medium text-ink-light">{item.name}</p>
                  <p className="mt-1 text-sm font-bold text-navy-700">{formatINR(service.prices[item.slug])}</p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
      <p className="mt-4 text-xs leading-5 text-ink-light">
        Home-visit travel within the normal service area is included. Any exceptional out-of-area charge is disclosed before confirmation. A booking is confirmed only after the team checks availability.
      </p>
    </section>
  );
}
