import { Calendar, Tag, User } from 'lucide-react';

export default function NewsDetailPage() {
  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom max-w-4xl">
          <div className="flex items-center gap-2 text-xs text-radio-red font-semibold mb-4 uppercase tracking-wide">
            <Tag size={12} /> AGRICULTURE
          </div>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-radio-dark mb-6">Community Farmers Receive New Drought-Resistant Seeds</h1>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2"><Calendar size={16} /> December 18, 2026</div>
            <div className="flex items-center gap-2"><User size={16} /> By Admin</div>
          </div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <div className="h-96 rounded-2xl overflow-hidden mb-12 bg-gray-200">
            <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200&q=80" alt="Cover" className="w-full h-full object-cover" />
          </div>
          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p className="text-xl leading-relaxed">This is a mock article body. In the final version, this content will be pulled dynamically from the Supabase database, allowing the station admin to publish rich text news updates.</p>
            <p>The Fumbisi Community Radio station serves as the primary information hub for the Builsa South District. Through this digital portal, we archive our broadcasts, share critical community updates, and provide a platform for local voices.</p>
            <h2 className="font-display text-2xl font-bold text-radio-dark mt-8">Impact on Local Farming</h2>
            <p>The distribution of these seeds is expected to increase yield by 30% in the upcoming harvest season, directly supporting the livelihoods of over 500 smallholder families in the region.</p>
          </div>
        </div>
      </section>
    </>
  );
}
