export default function DashboardPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-radio-dark mb-8">Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {['Total News', 'Scheduled Shows', 'Ad Inquiries'].map((label, i) => (
          <div key={label} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="text-3xl font-bold text-radio-red">{[12, 24, 5][i]}</div>
            <div className="text-sm text-gray-600">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
