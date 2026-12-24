'use client';

import { useEffect, useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { sortProgramsChronologically } from '@/lib/defaults';
import type { ProgramItem } from '@/types/database';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/toast';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const emptyProgram = {
  day_of_week: 'Monday',
  start_time: '06:00 AM',
  end_time: '10:00 AM',
  title: '',
  presenter: '',
  description: '',
  sort_order: 1,
};

export default function AdminSchedulePage() {
  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyProgram);
  const [saving, setSaving] = useState(false);
  const { success, error: toastError } = useToast();

  const loadPrograms = async () => {
    const supabase = createClient();
    if (!supabase) return;
    const { data } = await supabase
      .from('programs')
      .select('*')
      .order('sort_order', { ascending: true });
    if (data) setPrograms(sortProgramsChronologically(data as ProgramItem[]));
  };

  useEffect(() => {
    loadPrograms();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return;
    setSaving(true);
    const { error } = editingId
      ? await supabase.from('programs').update(form).eq('id', editingId)
      : await supabase.from('programs').insert([form]);
    setSaving(false);
    if (error) {
      toastError(error.message);
      return;
    }
    success(editingId ? 'Program updated!' : 'Program added!');
    setForm(emptyProgram);
    setEditingId(null);
    await loadPrograms();
  };

  const handleEdit = (p: ProgramItem) => {
    setEditingId(p.id);
    setForm({
      day_of_week: p.day_of_week,
      start_time: p.start_time,
      end_time: p.end_time,
      title: p.title,
      presenter: p.presenter,
      description: p.description,
      sort_order: p.sort_order,
    });
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from('programs').delete().eq('id', id);
    if (error) {
      toastError(error.message);
      return;
    }
    success('Program deleted.');
    await loadPrograms();
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-radio-dark">Program Schedule</h1>
        <p className="text-sm text-gray-600 mt-1">
          Add, edit, or remove radio shows for each day of the week.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/80 space-y-4">
        <h2 className="font-display text-lg font-bold text-radio-dark">
          {editingId ? 'Edit Program' : 'Add Program'}
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <select
            value={form.day_of_week}
            onChange={(e) => setForm({ ...form, day_of_week: e.target.value })}
            className="flex h-11 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            {days.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <Input
            placeholder="Start Time (e.g. 06:00 AM)"
            value={form.start_time}
            onChange={(e) => setForm({ ...form, start_time: e.target.value })}
            required
          />
          <Input
            placeholder="End Time (e.g. 10:00 AM)"
            value={form.end_time}
            onChange={(e) => setForm({ ...form, end_time: e.target.value })}
            required
          />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input
            placeholder="Show Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <Input
            placeholder="Presenter Name"
            value={form.presenter}
            onChange={(e) => setForm({ ...form, presenter: e.target.value })}
            required
          />
        </div>
        <Input
          placeholder="Short Description (optional)"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <div className="flex gap-3">
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving...' : editingId ? 'Update Show' : 'Add Show'}
          </Button>
          {editingId && (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setEditingId(null);
                setForm(emptyProgram);
              }}
            >
              Cancel
            </Button>
          )}
        </div>
      </form>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 divide-y divide-gray-100">
        {programs.length === 0 ? (
          <p className="p-6 text-sm text-gray-500">No scheduled shows yet. Add a show above.</p>
        ) : (
          programs.map((p) => (
            <div key={p.id} className="p-5 flex items-center justify-between gap-4">
              <div>
                <div className="font-bold text-radio-dark">{p.title}</div>
                <div className="text-xs text-gray-500">
                  {p.day_of_week} • {p.start_time} - {p.end_time} • with {p.presenter}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => handleEdit(p)} className="p-2 text-gray-600 hover:text-radio-dark">
                  <Pencil size={16} />
                </button>
                <button type="button" onClick={() => handleDelete(p.id)} className="p-2 text-red-600 hover:text-red-800">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
