import Link from 'next/link';
import { Clock } from 'lucide-react';
import type { ProgramItem } from '@/types/database';

export function SchedulePreview({ programs }: { programs: ProgramItem[] }) {
  const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const todaysPrograms = programs.filter((p) => p.day_of_week === todayName);
  const otherPrograms = programs.filter((p) => p.day_of_week !== todayName);
  const displayPrograms = [...todaysPrograms, ...otherPrograms].slice(0, 5);
  const hasMore = programs.length > displayPrograms.length;

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="mb-8 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="section-title mb-0">Program Schedule</h2>
          <Link href="/schedule" className="whitespace-nowrap text-radio-red font-semibold hover:underline">
            View Full Schedule →
          </Link>
        </div>
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          {displayPrograms.length === 0 ? (
            <div className="p-8 text-center">
              <p className="font-semibold text-radio-dark">Program schedule updating</p>
              <p className="mt-1 text-sm text-gray-600">
                Tune in to 99.7 FM for daily news, community shows, and music.
              </p>
            </div>
          ) : (
            displayPrograms.map((show, i) => (
              <div
                key={show.id}
                className={`flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6 ${
                  i !== displayPrograms.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-radio-red/10 rounded-lg flex items-center justify-center text-radio-red shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="font-bold text-radio-dark">{show.title}</div>
                      {show.is_placeholder && (
                        <span className="rounded-full bg-radio-red/10 px-2 py-0.5 text-xs font-semibold text-radio-red">
                          Sample
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-gray-500">
                      with {show.presenter} • {show.day_of_week}
                    </div>
                    {show.is_placeholder && (
                      <div className="text-xs text-gray-500">Confirm this starter entry before broadcast.</div>
                    )}
                  </div>
                </div>
                <div className="whitespace-nowrap pl-16 text-sm font-semibold text-radio-red sm:pl-0 md:text-base">
                  {show.start_time} - {show.end_time}
                </div>
              </div>
            ))
          )}
          {hasMore && (
            <div className="p-4 sm:p-5 bg-gray-50/70 border-t border-gray-100 text-center">
              <Link
                href="/schedule"
                className="inline-flex items-center justify-center rounded-lg bg-radio-red hover:bg-radio-red-dark text-white font-semibold text-sm px-5 py-2.5 transition"
              >
                View More Schedule →
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
