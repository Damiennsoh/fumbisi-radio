import { Clock, Radio } from 'lucide-react';
import { getPrograms, getSiteSettings } from '@/lib/data';

export const dynamic = 'force-dynamic';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default async function SchedulePage() {
  const [programs, settings] = await Promise.all([getPrograms(), getSiteSettings()]);

  return (
    <>
      <section className="bg-radio-light py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-radio-dark mb-4">
            Program Schedule
          </h1>
          <p className="text-lg text-gray-700">
            Tune in at {settings.station_frequency}. Here is what&apos;s playing this week.
          </p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom space-y-12">
          {days.map((day) => {
            const dayShows = programs.filter((p) => p.day_of_week === day);
            return (
              <div key={day}>
                <h2 className="font-display text-2xl font-bold text-radio-dark mb-6 flex items-center gap-2">
                  <Radio size={24} className="text-radio-red" /> {day}
                </h2>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  {dayShows.length > 0 ? (
                    dayShows.map((show, i) => (
                      <div
                        key={show.id}
                        className={`flex flex-col md:flex-row md:items-center justify-between p-6 ${
                          i !== dayShows.length - 1 ? 'border-b border-gray-100' : ''
                        }`}
                      >
                        <div className="flex items-center gap-4 mb-2 md:mb-0">
                          <div className="w-12 h-12 bg-radio-red/10 rounded-lg flex items-center justify-center text-radio-red shrink-0">
                            <Clock size={20} />
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <div className="font-bold text-radio-dark text-lg">{show.title}</div>
                              {show.is_placeholder && (
                                <span className="rounded-full bg-radio-red/10 px-2 py-0.5 text-xs font-semibold text-radio-red">
                                  Sample
                                </span>
                              )}
                            </div>
                            <div className="text-sm text-gray-500">with {show.presenter}</div>
                            {show.description && (
                              <div className="text-xs text-gray-500 mt-1">{show.description}</div>
                            )}
                          </div>
                        </div>
                        <div className="font-semibold text-radio-red bg-radio-red/10 px-4 py-2 rounded-lg w-fit">
                          {show.start_time} - {show.end_time}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-6 text-sm text-gray-500">
                      Music &amp; Community Updates (Auto-DJ)
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
