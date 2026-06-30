import { useState } from 'react';
import { Search, Filter, MoreVertical, Eye, RotateCcw, Mail } from 'lucide-react';

export function Participants() {
  const [selectedTab, setSelectedTab] = useState('all');

  const participants = [
    { id: 1, name: 'John Doe', email: 'john@example.com', scheme: 'Full Stack Web Development', progress: 75, modules: 9, quizzes: 9, status: 'active', joinDate: '2026-03-15' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', scheme: 'Data Science & ML', progress: 60, modules: 10, quizzes: 8, status: 'active', joinDate: '2026-03-12' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', scheme: 'Full Stack Web Development', progress: 100, modules: 12, quizzes: 12, status: 'completed', joinDate: '2026-02-20' },
    { id: 4, name: 'Alice Williams', email: 'alice@example.com', scheme: 'Mobile App Development', progress: 45, modules: 4, quizzes: 4, status: 'active', joinDate: '2026-04-01' },
    { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', scheme: 'Cloud Computing', progress: 90, modules: 7, quizzes: 7, status: 'active', joinDate: '2026-03-08' },
  ];

  const tabs = [
    { id: 'all', label: 'Semua Peserta', count: 1234 },
    { id: 'active', label: 'Aktif', count: 1020 },
    { id: 'completed', label: 'Selesai', count: 214 },
  ];

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2" style={{ color: 'var(--text-primary)' }}>Management Peserta</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Kelola data dan progress peserta</p>
        </div>
        <button
          className="px-6 py-3 rounded-xl font-medium transition-colors"
          style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
        >
          + Tambah Peserta
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedTab(tab.id)}
            className={`px-4 py-3 font-medium transition-colors relative ${
              selectedTab === tab.id ? '' : 'opacity-60'
            }`}
            style={{ color: 'var(--text-primary)' }}
          >
            {tab.label}
            <span
              className="ml-2 px-2 py-0.5 rounded-lg text-xs"
              style={{
                backgroundColor: selectedTab === tab.id ? 'var(--primary-light)' : 'var(--muted)',
                color: selectedTab === tab.id ? 'var(--primary)' : 'var(--text-secondary)',
              }}
            >
              {tab.count}
            </span>
            {selectedTab === tab.id && (
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5"
                style={{ backgroundColor: 'var(--primary)' }}
              ></div>
            )}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: 'var(--text-tertiary)' }} />
          <input
            type="text"
            placeholder="Cari peserta berdasarkan nama atau email..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2"
            style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
          />
        </div>
        <button
          className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium border border-border hover:bg-muted transition-colors"
          style={{ color: 'var(--text-primary)' }}
        >
          <Filter className="w-5 h-5" />
          Filter
        </button>
      </div>

      {/* Table */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--muted)' }}>
                <th className="text-left p-4 font-medium" style={{ color: 'var(--text-primary)' }}>Peserta</th>
                <th className="text-left p-4 font-medium" style={{ color: 'var(--text-primary)' }}>Skema</th>
                <th className="text-left p-4 font-medium" style={{ color: 'var(--text-primary)' }}>Progress</th>
                <th className="text-left p-4 font-medium" style={{ color: 'var(--text-primary)' }}>Modul</th>
                <th className="text-left p-4 font-medium" style={{ color: 'var(--text-primary)' }}>Quiz</th>
                <th className="text-left p-4 font-medium" style={{ color: 'var(--text-primary)' }}>Status</th>
                <th className="text-left p-4 font-medium" style={{ color: 'var(--text-primary)' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {participants.map((participant) => (
                <tr key={participant.id} className="border-b hover:bg-muted/50 transition-colors" style={{ borderColor: 'var(--border)' }}>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--primary-light)' }}>
                        <span className="font-semibold text-sm" style={{ color: 'var(--primary)' }}>
                          {participant.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{participant.name}</p>
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{participant.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{participant.scheme}</p>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${participant.progress}%`, backgroundColor: 'var(--primary)' }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{participant.progress}%</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{participant.modules}/12</span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{participant.quizzes}/12</span>
                  </td>
                  <td className="p-4">
                    <span
                      className="px-3 py-1 rounded-lg text-sm font-medium"
                      style={{
                        backgroundColor: participant.status === 'completed' ? 'var(--success-light)' : 'var(--primary-light)',
                        color: participant.status === 'completed' ? 'var(--success)' : 'var(--primary)',
                      }}
                    >
                      {participant.status === 'completed' ? 'Selesai' : 'Aktif'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button
                        className="p-2 rounded-lg hover:bg-muted transition-colors"
                        style={{ color: 'var(--text-secondary)' }}
                        title="Lihat Detail"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        className="p-2 rounded-lg hover:bg-muted transition-colors"
                        style={{ color: 'var(--text-secondary)' }}
                        title="Reset Skema"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                      <button
                        className="p-2 rounded-lg hover:bg-muted transition-colors"
                        style={{ color: 'var(--text-secondary)' }}
                        title="More Actions"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t border-border">
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Menampilkan 1-5 dari 1,234 peserta
          </p>
          <div className="flex gap-2">
            <button
              className="px-4 py-2 rounded-xl border border-border hover:bg-muted transition-colors text-sm font-medium"
              style={{ color: 'var(--text-primary)' }}
            >
              Previous
            </button>
            <button
              className="px-4 py-2 rounded-xl text-sm font-medium transition-colors"
              style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
            >
              1
            </button>
            <button
              className="px-4 py-2 rounded-xl border border-border hover:bg-muted transition-colors text-sm font-medium"
              style={{ color: 'var(--text-primary)' }}
            >
              2
            </button>
            <button
              className="px-4 py-2 rounded-xl border border-border hover:bg-muted transition-colors text-sm font-medium"
              style={{ color: 'var(--text-primary)' }}
            >
              3
            </button>
            <button
              className="px-4 py-2 rounded-xl border border-border hover:bg-muted transition-colors text-sm font-medium"
              style={{ color: 'var(--text-primary)' }}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
