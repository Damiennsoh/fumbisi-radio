import { MapPin, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function ContactPage() {
  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">Contact Us</h1>
          <p className="text-lg text-gray-700">We'd love to hear from our listeners and partners.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-2xl font-bold text-radio-dark mb-6">Get in Touch</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-radio-red/10 rounded-lg flex items-center justify-center text-radio-red shrink-0"><MapPin size={24} /></div>
                <div><div className="font-semibold">Address</div><div className="text-gray-600">Fumbisi, Builsa South, Upper East Region, Ghana</div></div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-radio-red/10 rounded-lg flex items-center justify-center text-radio-red shrink-0"><Phone size={24} /></div>
                <div><div className="font-semibold">Phone</div><div className="text-gray-600">020 000 0000</div></div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-radio-red/10 rounded-lg flex items-center justify-center text-radio-red shrink-0"><Mail size={24} /></div>
                <div><div className="font-semibold">Email</div><div className="text-gray-600">info@fumbisiradio.com</div></div>
              </div>
            </div>
          </div>
          <form className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <Input placeholder="Your Name" />
            <Input type="email" placeholder="Email Address" />
            <Input placeholder="Subject" />
            <Textarea placeholder="Your message..." rows={5} />
            <Button type="button" className="w-full">Send Message</Button>
          </form>
        </div>
      </section>
    </>
  );
}
