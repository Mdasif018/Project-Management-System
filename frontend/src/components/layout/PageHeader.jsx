'use client';

export default function PageHeader({ title, description, children }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">{title}</h1>
        {description && (
          <p className="mt-2 text-sm text-gray-400">{description}</p>
        )}
      </div>
      {(children) && (
        <div className="flex items-center gap-3">
          {children}
        </div>
      )}
    </div>
  );
}
