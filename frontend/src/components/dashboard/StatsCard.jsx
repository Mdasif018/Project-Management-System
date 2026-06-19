'use client';

export default function StatsCard({ title, value, icon: Icon, trend, colorClass = 'text-violet-500' }) {
  return (
    <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
      {/* Decorative gradient blob */}
      <div className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity ${
        colorClass.includes('violet') ? 'bg-violet-500' :
        colorClass.includes('emerald') ? 'bg-emerald-500' :
        colorClass.includes('amber') ? 'bg-amber-500' :
        colorClass.includes('blue') ? 'bg-blue-500' : 'bg-gray-500'
      }`} />

      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-400">{title}</p>
          <p className="mt-2 text-3xl font-bold text-white tracking-tight">{value}</p>
        </div>
        <div className={`p-3 rounded-xl bg-white/5 ${colorClass}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
      
      {trend && (
        <div className="mt-4 flex items-center text-sm">
          <span className={trend.isPositive ? 'text-emerald-400' : 'text-red-400'}>
            {trend.value}
          </span>
          <span className="ml-2 text-gray-500">{trend.label}</span>
        </div>
      )}
    </div>
  );
}
