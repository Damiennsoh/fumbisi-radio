import Link from 'next/link';
import { Mail, Phone, MapPin, Radio } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-radio-dark text-white">
      <div className="container-custom py-16 grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Radio size={24} className="text-radio-red" />
            <div className="font-display font-bold text-xl">Fumbisi Radio</div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">The Voice of Builsa South. Broadcasting news, culture, and community updates to the Upper East Region.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="/news" className="hover:text-white">Latest News</Link></li>
            <li><Link href="/schedule" className="hover:text-white">Program Schedule</Link></li>
            <li><Link href="/videos" className="hover:text-white">Video Gallery</Link></li>
            <li><Link href="/advertise" className="hover:text-white">Advertise With Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex gap-2"><MapPin size={16} className="shrink-0 mt-0.5" /> Fumbisi, Builsa South, Upper East, Ghana</li>
            <li className="flex gap-2"><Phone size={16} className="shrink-0 mt-0.5" /> 020 000 0000</li>
            <li className="flex gap-2"><Mail size={16} className="shrink-0 mt-0.5" /> info@fumbisiradio.com</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Tune In</h4>
          <p className="text-sm text-gray-400 mb-4">Catch us on <span className="text-radio-red font-bold">95.5 FM</span> across the Builsa South District.</p>
          <div className="flex gap-4">
            {/* Social placeholders */}
            <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-radio-red transition cursor-pointer">FB</div>
            <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-radio-red transition cursor-pointer">X</div>
            <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-radio-red transition cursor-pointer">YT</div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Fumbisi Community Radio. All rights reserved.
      </div>
    </footer>
  );
}
