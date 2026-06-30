import { useState } from 'react';
import { User, GraduationCap, Award, Briefcase, Star, Languages, Trophy } from 'lucide-react';

export function Profile() {
  const [activeTab, setActiveTab] = useState('biodata');

  const tabs = [
    { id: 'biodata', label: 'Biodata', icon: User },
    { id: 'education', label: 'Pendidikan', icon: GraduationCap },
    { id: 'training', label: 'Pelatihan', icon: Award },
    { id: 'certification', label: 'Sertifikasi', icon: Award },
    { id: 'experience', label: 'Pengalaman', icon: Briefcase },
    { id: 'skills', label: 'Keterampilan', icon: Star },
    { id: 'achievement', label: 'Pencapaian', icon: Trophy },
    { id: 'languages', label: 'Bahasa', icon: Languages },
  ];

  return (
    <div className="p-8 space-y-6">
      {/* Header with Avatar */}
      <div className="bg-card p-8 rounded-xl border border-border">
        <div className="flex items-start gap-6">
          <div className="w-24 h-24 rounded-full flex items-center justify-center text-3xl" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
            JD
          </div>
          <div className="flex-1">
            <h1 className="mb-2" style={{ color: 'var(--text-primary)' }}>John Doe</h1>
            <p className="mb-1" style={{ color: 'var(--text-secondary)' }}>john.doe@email.com</p>
            <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Peserta Pelatihan</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap transition-colors ${
                activeTab === tab.id ? '' : 'border border-border hover:bg-muted'
              }`}
              style={
                activeTab === tab.id
                  ? { backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }
                  : { color: 'var(--text-secondary)' }
              }
            >
              <Icon className="w-4 h-4" />
              <span className="font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === 'biodata' && (
        <div className="bg-card p-6 rounded-xl border border-border space-y-6">
          <h3 style={{ color: 'var(--text-primary)' }}>Informasi Pribadi</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Nama Lengkap</label>
              <input
                type="text"
                defaultValue="John Doe"
                disabled
                className="w-full px-4 py-3 rounded-xl border border-input-border"
                style={{ backgroundColor: 'var(--muted)', color: 'var(--text-primary)' }}
              />
            </div>
            <div>
              <label className="block text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Jenis Kelamin</label>
              <input
                type="text"
                defaultValue="Laki-laki"
                disabled
                className="w-full px-4 py-3 rounded-xl border border-input-border"
                style={{ backgroundColor: 'var(--muted)', color: 'var(--text-primary)' }}
              />
            </div>
            <div>
              <label className="block text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Email</label>
              <input
                type="email"
                defaultValue="john.doe@email.com"
                disabled
                className="w-full px-4 py-3 rounded-xl border border-input-border"
                style={{ backgroundColor: 'var(--muted)', color: 'var(--text-primary)' }}
              />
            </div>
            <div>
              <label className="block text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Telepon</label>
              <input
                type="tel"
                defaultValue="+62 812-3456-7890"
                disabled
                className="w-full px-4 py-3 rounded-xl border border-input-border"
                style={{ backgroundColor: 'var(--muted)', color: 'var(--text-primary)' }}
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Alamat</label>
              <textarea
                rows={3}
                defaultValue="Jl. Contoh No. 123, Jakarta Selatan"
                disabled
                className="w-full px-4 py-3 rounded-xl border border-input-border resize-none"
                style={{ backgroundColor: 'var(--muted)', color: 'var(--text-primary)' }}
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Alamat Domisili</label>
              <textarea
                rows={3}
                defaultValue="Jl. Contoh No. 123, Jakarta Selatan"
                disabled
                className="w-full px-4 py-3 rounded-xl border border-input-border resize-none"
                style={{ backgroundColor: 'var(--muted)', color: 'var(--text-primary)' }}
              />
            </div>
          </div>
        </div>
      )}

      {activeTab === 'education' && (
        <div className="bg-card p-6 rounded-xl border border-border">
          <h3 className="mb-6" style={{ color: 'var(--text-primary)' }}>Riwayat Pendidikan</h3>
          <div className="space-y-4">
            {[
              { level: 'S1', institution: 'Universitas Indonesia', nim: '1234567890', graduation: '2017-08' },
              { level: 'SMA', institution: 'SMA Negeri 1 Jakarta', nim: '-', graduation: '2013-06' },
            ].map((edu, index) => (
              <div key={index} className="p-4 rounded-xl border border-border">
                <h4 className="mb-1" style={{ color: 'var(--text-primary)' }}>{edu.level}</h4>
                <p className="text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>{edu.institution}</p>
                <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>NIM/NIK: {edu.nim}</p>
                <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Lulus: {edu.graduation}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'training' && (
        <div className="bg-card p-6 rounded-xl border border-border">
          <h3 className="mb-6" style={{ color: 'var(--text-primary)' }}>Riwayat Pelatihan</h3>
          <div className="space-y-4">
            {[
              { institution: 'Dicoding Indonesia', program: 'Web Development', major: 'Frontend Development', year: '2023' },
              { institution: 'Google', program: 'Digital Marketing', major: 'SEO & Analytics', year: '2022' },
            ].map((training, index) => (
              <div key={index} className="p-4 rounded-xl border border-border">
                <h4 className="mb-1" style={{ color: 'var(--text-primary)' }}>{training.program}</h4>
                <p className="text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>{training.institution}</p>
                <p className="text-sm mb-1" style={{ color: 'var(--text-tertiary)' }}>Kejuruan: {training.major}</p>
                <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Tahun: {training.year}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'certification' && (
        <div className="bg-card p-6 rounded-xl border border-border">
          <h3 className="mb-6" style={{ color: 'var(--text-primary)' }}>Riwayat Sertifikasi</h3>
          <div className="space-y-4">
            {[
              { institution: 'AWS', program: 'AWS Certified Solutions Architect', major: 'Cloud Architecture', year: '2024' },
              { institution: 'Microsoft', program: 'Azure Fundamentals', major: 'Cloud Computing', year: '2023' },
            ].map((cert, index) => (
              <div key={index} className="p-4 rounded-xl border border-border">
                <h4 className="mb-1" style={{ color: 'var(--text-primary)' }}>{cert.program}</h4>
                <p className="text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>{cert.institution}</p>
                <p className="text-sm mb-1" style={{ color: 'var(--text-tertiary)' }}>Kejuruan: {cert.major}</p>
                <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Tahun: {cert.year}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'experience' && (
        <div className="bg-card p-6 rounded-xl border border-border">
          <h3 className="mb-6" style={{ color: 'var(--text-primary)' }}>Pengalaman Kerja</h3>
          <div className="space-y-4">
            {[
              { year: '2020 - Sekarang', company: 'Tech Company Indonesia', position: 'Senior Frontend Developer' },
              { year: '2017 - 2020', company: 'Digital Agency', position: 'Frontend Developer' },
            ].map((exp, index) => (
              <div key={index} className="p-4 rounded-xl border border-border">
                <h4 className="mb-1" style={{ color: 'var(--text-primary)' }}>{exp.position}</h4>
                <p className="text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>{exp.company}</p>
                <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Tahun: {exp.year}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'skills' && (
        <div className="bg-card p-6 rounded-xl border border-border">
          <h3 className="mb-6" style={{ color: 'var(--text-primary)' }}>Keterampilan</h3>
          <div className="flex flex-wrap gap-2">
            {['JavaScript', 'React', 'TypeScript', 'Node.js', 'Python', 'SQL', 'Git', 'Docker', 'AWS', 'Tailwind CSS'].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-xl font-medium"
                style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'achievement' && (
        <div className="bg-card p-6 rounded-xl border border-border">
          <h3 className="mb-6" style={{ color: 'var(--text-primary)' }}>Pencapaian</h3>
          <div className="space-y-4">
            {[
              { year: '2024', name: 'Best Employee of the Year', organizer: 'Tech Company Indonesia', date: 'Januari 2024' },
              { year: '2023', name: 'Hackathon Winner', organizer: 'Google Developer Group', date: 'Agustus 2023' },
            ].map((achievement, index) => (
              <div key={index} className="p-4 rounded-xl border border-border">
                <h4 className="mb-1" style={{ color: 'var(--text-primary)' }}>{achievement.name}</h4>
                <p className="text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>Penyelenggara: {achievement.organizer}</p>
                <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>{achievement.date}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'languages' && (
        <div className="bg-card p-6 rounded-xl border border-border">
          <h3 className="mb-6" style={{ color: 'var(--text-primary)' }}>Kemampuan Bahasa</h3>
          <div className="space-y-4">
            {[
              { language: 'Bahasa Indonesia', level: 'Native' },
              { language: 'English', level: 'Professional' },
              { language: 'Mandarin', level: 'Beginner' },
            ].map((lang, index) => (
              <div key={index} className="p-4 rounded-xl border border-border">
                <h4 className="mb-1" style={{ color: 'var(--text-primary)' }}>{lang.language}</h4>
                <span
                  className="px-3 py-1 rounded-lg text-sm font-medium"
                  style={{ backgroundColor: 'var(--success-light)', color: 'var(--success)' }}
                >
                  {lang.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
