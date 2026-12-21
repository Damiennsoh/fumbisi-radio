import { Mic } from 'lucide-react';
import { getPresenters } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function PresentersPage() {
  const presenters = await getPresenters();

  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">
            Meet Our Presenters
          </h1>
          <p className="text-lg text-gray-700">
            The voices that bring Fumbisi Community Radio to life every day.
          </p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {presenters.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden text-center group"
            >
              <div className="h-64 overflow-hidden bg-gray-200">
                {p.image_url ? (
                  <img
                    src={p.image_url}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    No Photo
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="w-12 h-12 bg-radio-red/10 rounded-full flex items-center justify-center mx-auto mb-4 text-radio-red">
                  <Mic size={24} />
                </div>
                <h3 className="font-display text-xl font-bold text-radio-dark mb-1">{p.name}</h3>
                <p className="text-radio-red font-semibold text-sm mb-2">{p.show_name}</p>
                {p.is_placeholder && (
                  <span className="mb-3 inline-flex rounded-full bg-radio-red/10 px-3 py-1 text-xs font-semibold text-radio-red">
                    Sample profile
                  </span>
                )}
                {p.bio && <p className="text-sm text-gray-600">{p.bio}</p>}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
