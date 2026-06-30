import { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, Award, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router'; // Tambahkan import Link

export function Dashboard() {
  const stats = [
    {
      icon: BookOpen,
      label: 'Skema Aktif',
      value: '1',
      bgColor: 'var(--primary-light)',
      iconColor: 'var(--primary)',
    },
    {
      icon: CheckCircle2,
      label: 'Modul Selesai',
      value: '8/12',
      bgColor: 'var(--success-light)',
      iconColor: 'var(--success)',
    },
    {
      icon: Award,
      label: 'Quiz Lulus',
      value: '8',
      bgColor: 'var(--warning-light)',
      iconColor: 'var(--warning)',
    },
    {
      icon: Clock,
      label: 'Waktu Belajar',
      value: '24 Jam',
      bgColor: '#EDE9FE',
      iconColor: '#8B5CF6',
    },
  ];

  const recentActivities = [
    { title: 'Menyelesaikan Modul: Dasar-dasar React', time: '2 jam yang lalu', status: 'completed' },
    { title: 'Mengikuti Quiz: JavaScript ES6', time: '5 jam yang lalu', status: 'completed' },
    { title: 'Membaca Materi: TypeScript Fundamentals', time: '1 hari yang lalu', status: 'in-progress' },
    { title: 'Menyelesaikan Modul: CSS Grid Layout', time: '2 hari yang lalu', status: 'completed' },
  ];
  
  const [showSchemeInfo, setShowSchemeInfo] = useState(false);

  useEffect(() => {
    setShowSchemeInfo(true);
  }, []);

  return (
    <div className="p-8 space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="mb-2" style={{ color: 'var(--text-primary)' }}>Selamat Datang Kembali! 👋</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Lanjutkan perjalanan belajar Anda hari ini</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-card p-6 rounded-xl border border-border"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>{stat.label}</p>
                  <p className="font-bold" style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>{stat.value}</p>
                </div>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: stat.bgColor }}
                >
                  <Icon className="w-6 h-6" style={{ color: stat.iconColor }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Scheme & Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Scheme */}
        <div className="lg:col-span-2 bg-card p-6 rounded-xl border border-border">
          <h3 className="mb-4" style={{ color: 'var(--text-primary)' }}>Skema Aktif</h3>
          <div className="rounded-xl p-6" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)' }}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h4 className="mb-2" style={{ color: 'var(--primary-foreground)' }}>Full Stack Web Development</h4>
                <p className="text-sm opacity-90" style={{ color: 'var(--primary-foreground)' }}>
                  Pelatihan pengembangan web lengkap dari frontend hingga backend
                </p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-lg">
                <span className="text-sm font-medium" style={{ color: 'var(--primary-foreground)' }}>Aktif</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm" style={{ color: 'var(--primary-foreground)' }}>
                <span>Progress Pembelajaran</span>
                <span className="font-semibold">67%</span>
              </div>
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full" style={{ width: '67%' }}></div>
              </div>
              <p className="text-sm opacity-75" style={{ color: 'var(--primary-foreground)' }}>
                8 dari 12 modul selesai
              </p>
            </div>
          </div>
        </div>

        {/* Certificate Status */}
        <div className="bg-card p-6 rounded-xl border border-border">
          <h3 className="mb-4" style={{ color: 'var(--text-primary)' }}>Status Sertifikat</h3>
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--warning-light)' }}>
              <Award className="w-8 h-8" style={{ color: 'var(--warning)' }} />
            </div>
            <p className="font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Dalam Progress</p>
            <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
              Selesaikan 4 modul lagi untuk mendapatkan sertifikat
            </p>
            <div className="text-sm font-medium" style={{ color: 'var(--primary)' }}>67% Complete</div>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-card p-6 rounded-xl border border-border">
        <h3 className="mb-4" style={{ color: 'var(--text-primary)' }}>Aktivitas Terakhir</h3>
        <div className="space-y-3">
          {recentActivities.map((activity, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-4 rounded-xl border border-border hover:bg-muted transition-colors"
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: activity.status === 'completed' ? 'var(--success)' : 'var(--warning)',
                }}
              ></div>
              <div className="flex-1">
                <p className="font-medium mb-1" style={{ color: 'var(--text-primary)' }}>{activity.title}</p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{activity.time}</p>
              </div>
              {activity.status === 'completed' && (
                <CheckCircle2 className="w-5 h-5" style={{ color: 'var(--success)' }} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* POPUP CTA: Ajakan Memilih Skema */}
      {showSchemeInfo && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-card rounded-2xl border border-border max-w-sm w-full shadow-2xl text-center overflow-hidden">
            <div className="p-8">
              {/* Icon Visual */}
              <div 
                className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-6"
                style={{ backgroundColor: 'var(--primary-light)' }}
              >
                <BookOpen className="w-8 h-8" style={{ color: 'var(--primary)' }} />
              </div>
              
              {/* Teks Ajakan */}
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
                Mulai Perjalanan Anda!
              </h3>
              <p className="text-sm mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Jelajahi berbagai skema pelatihan yang tersedia dan pilih yang paling sesuai dengan minat Anda.
              </p>
              
              {/* Tombol Aksi */}
              <div className="space-y-3">
                <Link
                  to="/schemes"
                  className="inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-xl font-medium transition-all hover:opacity-90 shadow-md"
                  style={{
                    backgroundColor: 'var(--primary)',
                    color: 'var(--primary-foreground)',
                  }}
                >
                  Lihat Daftar Skema
                  <ArrowRight className="w-4 h-4" />
                </Link>
                
                {/* Tombol Tutup (Opsional) */}
                <button
                  onClick={() => setShowSchemeInfo(false)}
                  className="w-full px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-muted transition-colors"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Nanti Saja
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}