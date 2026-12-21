import { MapPin, Phone, Mail } from 'lucide-react';
import { getSiteSettings } from '@/lib/data';
import { ContactForm } from '@/components/contact/ContactForm';

export const dynamic = 'force-dynamic';

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-gray-700">
            We&apos;d love to hear from our listeners and partners.
          </p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-2xl font-bold text-radio-dark mb-6">Get in Touch</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-radio-red/10 rounded-lg flex items-center justify-center text-radio-red shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="font-semibold">Location</div>
                  <div className="text-gray-600">{settings.address}</div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-radio-red/10 rounded-lg flex items-center justify-center text-radio-red shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="font-semibold">Contact Number</div>
                  <a
                    href={`tel:${settings.contact_phone.replace(/\s+/g, '')}`}
                    className="text-gray-600 hover:text-radio-red transition"
                  >
                    {settings.contact_phone}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-radio-red/10 rounded-lg flex items-center justify-center text-radio-red shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="font-semibold">Email</div>
                  <a
                    href={`mailto:${settings.contact_email}`}
                    className="text-gray-600 hover:text-radio-red transition"
                  >
                    {settings.contact_email}
                  </a>
                </div>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
