import { Check, Megaphone } from 'lucide-react';
import Link from 'next/link';

const packages = [
  { name: 'Standard Jingle', price: 'GHS 150', features: ['30-second audio spot', 'Aired 3x daily for 1 week', 'Professional voiceover included'] },
  { name: 'Live Read', price: 'GHS 250', features: ['60-second presenter mention', 'Aired during peak hours', 'Includes social media shoutout'] },
  { name: 'Show Sponsorship', price: 'GHS 1,500', features: ['Exclusive branding for 1 month', 'Presenter mentions every episode', 'Logo on website & socials'] },
];

export default function AdvertisePage() {
  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom text-center max-w-3xl">
          <div className="w-16 h-16 bg-radio-red rounded-2xl flex items-center justify-center mx-auto mb-6 text-white">
            <Megaphone size={32} />
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">Advertise With Us</h1>
          <p className="text-lg text-gray-700">Reach thousands of listeners across the Builsa South District and beyond.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-3 gap-8 mb-16">
          {packages.map((pkg) => (
            <div key={pkg.name} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col">
              <h3 className="font-display text-2xl font-bold text-radio-dark mb-2">{pkg.name}</h3>
              <div className="text-3xl font-bold text-radio-red mb-6">{pkg.price}<span className="text-sm text-gray-500 font-normal">/week</span></div>
              <ul className="space-y-3 mb-8 flex-1">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-gray-600">
                    <Check size={20} className="text-radio-red shrink-0 mt-0.5" /> {f}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn-outline text-center w-full">Inquire Now</Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
