import Link from 'next/link';
import { Clock } from 'lucide-react';
import type { ProgramItem } from '@/types/database';

export function SchedulePreview({ programs }: { programs: ProgramItem[] }) {
  const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const todaysPrograms = programs.filter((p) => p.day_of_week === todayName);
  const displayPrograms = (todaysPrograms.length > 0 ? todaysPrograms : programs).slice(0, 5);

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-12">
          <h2 className="section-title">
            {todaysPrograms.length > 0 ? `${todayName}'s Schedule` : 'Program Schedule'}
          </h2>
          <Link href="/schedule" className="text-radio-red font-semibold hover:underline">
            View Full Schedule →
          </Link>
        </div>
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          {displayPrograms.map((show, i) => (
            <div
              key={show.id}
              className={`flex items-center justify-between p-6 ${
                i !== displayPrograms.length - 1 ? 'border-b border-gray-100' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-radio-red/10 rounded-lg flex items-center justify-center text-radio-red shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <div className="font-bold text-radio-dark">{show.title}</div>
                  <div className="text-sm text-gray-500">
                    with {show.presenter} • {show.day_of_week}
                  </div>
                </div>
              </div>
              <div className="font-semibold text-radio-red text-sm md:text-base">
                {show.start_time} - {show.end_time}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
