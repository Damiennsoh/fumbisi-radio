import { Clock, Radio } from 'lucide-react';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const mockSchedule: Record<string, { time: string; title: string; presenter: string }[]> = {
  Monday: [
    { time: '06:00 - 10:00', title: 'Morning Drive & News', presenter: 'DJ Kwame' },
    { time: '10:00 - 12:00', title: 'Women in Agriculture', presenter: 'Mama Ama' },
    { time: '14:00 - 16:00', title: 'Youth Connect', presenter: 'DJ Blaze' },
  ],
};

export default function SchedulePage() {
  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">Program Schedule</h1>
          <p className="text-lg text-gray-700">Tune in at 95.5 FM. Here is what's playing this week.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom space-y-12">
          {days.map((day) => (
            <div key={day}>
              <h2 className="font-display text-2xl font-bold text-radio-dark mb-6 flex items-center gap-2">
                <Radio size={24} className="text-radio-red" /> {day}
              </h2>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {(mockSchedule[day] || [{ time: '06:00 - 22:00', title: 'Music & Community Updates', presenter: 'Auto-DJ' }]).map((show, i, arr) => (
                  <div key={show.title} className={`flex flex-col md:flex-row md:items-center justify-between p-6 ${i !== arr.length - 1 ? 'border-b border-gray-100' : ''}`}>
                    <div className="flex items-center gap-4 mb-2 md:mb-0">
                      <div className="w-12 h-12 bg-radio-red/10 rounded-lg flex items-center justify-center text-radio-red shrink-0">
                        <Clock size={20} />
                      </div>
                      <div>
                        <div className="font-bold text-radio-dark text-lg">{show.title}</div>
                        <div className="text-sm text-gray-500">with {show.presenter}</div>
                      </div>
                    </div>
                    <div className="font-semibold text-radio-red bg-radio-red/10 px-4 py-2 rounded-lg">{show.time}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
