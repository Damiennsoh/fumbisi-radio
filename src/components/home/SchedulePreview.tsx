import Link from 'next/link';
import { Clock } from 'lucide-react';

const todayShows = [
  { time: '06:00 AM', title: 'Morning Drive & News', presenter: 'DJ Kwame' },
  { time: '10:00 AM', title: 'Women in Agriculture', presenter: 'Mama Ama' },
  { time: '02:00 PM', title: 'Youth Connect', presenter: 'DJ Blaze' },
  { time: '06:00 PM', title: 'Evening Gospel', presenter: 'Pastor John' },
];

export function SchedulePreview() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-12">
          <h2 className="section-title">Today's Schedule</h2>
          <Link href="/schedule" className="text-radio-red font-semibold hover:underline">View Full Schedule →</Link>
        </div>
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          {todayShows.map((show, i) => (
            <div key={show.title} className={`flex items-center justify-between p-6 ${i !== todayShows.length - 1 ? 'border-b border-gray-100' : ''}`}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-radio-red/10 rounded-lg flex items-center justify-center text-radio-red">
                  <Clock size={20} />
                </div>
                <div>
                  <div className="font-bold text-radio-dark">{show.title}</div>
                  <div className="text-sm text-gray-500">with {show.presenter}</div>
                </div>
              </div>
              <div className="font-semibold text-radio-red">{show.time}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
