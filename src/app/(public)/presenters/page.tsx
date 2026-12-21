import { Mic } from 'lucide-react';

const mockPresenters = Array.from({ length: 6 }).map((_, i) => ({
  name: ['DJ Kwame', 'Mama Ama', 'DJ Blaze', 'Pastor John', 'Auntie Sarah', 'Brother Mike'][i],
  show: ['Morning Drive', 'Women in Ag', 'Youth Connect', 'Evening Gospel', 'Market News', 'Sports Wrap'][i],
  image: `https://i.pravatar.cc/400?img=${i + 10}`,
}));

export default function PresentersPage() {
  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">Meet Our Presenters</h1>
          <p className="text-lg text-gray-700">The voices that bring Fumbisi Community Radio to life every day.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockPresenters.map((p) => (
            <div key={p.name} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden text-center group">
              <div className="h-64 overflow-hidden bg-gray-200">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="w-12 h-12 bg-radio-red/10 rounded-full flex items-center justify-center mx-auto mb-4 text-radio-red">
                  <Mic size={24} />
                </div>
                <h3 className="font-display text-xl font-bold text-radio-dark mb-1">{p.name}</h3>
                <p className="text-radio-red font-semibold text-sm">{p.show}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
