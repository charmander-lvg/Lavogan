import { Save, Upload } from 'lucide-react';

export function Settings() {
  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="mb-2" style={{ color: 'var(--text-primary)' }}>Settings</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Kelola pengaturan platform dan informasi kontak</p>
      </div>

      {/* Platform Information */}
      <div className="bg-card p-6 rounded-xl border border-border">
        <h3 className="mb-4" style={{ color: 'var(--text-primary)' }}>Informasi Platform</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
              Nama Platform
            </label>
            <input
              type="text"
              defaultValue="LearnHub"
              className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2"
              style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
            />
          </div>

          <div>
            <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
              Tagline
            </label>
            <input
              type="text"
              defaultValue="Platform E-Learning dan Sertifikasi Kompetensi"
              className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2"
              style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
              Deskripsi Platform
            </label>
            <textarea
              rows={4}
              defaultValue="LearnHub adalah platform e-learning modern yang menyediakan berbagai skema pelatihan dan sertifikasi kompetensi profesional."
              className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2 resize-none"
              style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
            />
          </div>
        </div>
      </div>

      {/* Branding */}
      <div className="bg-card p-6 rounded-xl border border-border">
        <h3 className="mb-4" style={{ color: 'var(--text-primary)' }}>Branding</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Logo */}
          <div>
            <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
              Logo Platform
            </label>
            <div className="border-2 border-dashed rounded-xl p-6" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl flex items-center justify-center font-bold" style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)', fontSize: '1.5rem' }}>
                  LH
                </div>
                <div className="flex-1">
                  <p className="text-sm mb-1 font-medium" style={{ color: 'var(--text-primary)' }}>Logo Saat Ini</p>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Recommended: 512x512px PNG</p>
                </div>
                <button
                  className="px-4 py-2 rounded-xl border border-border hover:bg-muted transition-colors flex items-center gap-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Upload className="w-4 h-4" />
                  Upload
                </button>
              </div>
            </div>
          </div>

          {/* Favicon */}
          <div>
            <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
              Favicon
            </label>
            <div className="border-2 border-dashed rounded-xl p-6" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg flex items-center justify-center font-bold text-sm" style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}>
                  LH
                </div>
                <div className="flex-1">
                  <p className="text-sm mb-1 font-medium" style={{ color: 'var(--text-primary)' }}>Favicon Saat Ini</p>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Recommended: 32x32px PNG/ICO</p>
                </div>
                <button
                  className="px-4 py-2 rounded-xl border border-border hover:bg-muted transition-colors flex items-center gap-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Upload className="w-4 h-4" />
                  Upload
                </button>
              </div>
            </div>
          </div>

          {/* Primary Color */}
          <div>
            <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
              Warna Utama (Primary)
            </label>
            <div className="flex gap-3">
              <input
                type="color"
                defaultValue="#0EA5A4"
                className="w-16 h-12 rounded-xl border border-input-border"
              />
              <input
                type="text"
                defaultValue="#0EA5A4"
                className="flex-1 px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2 font-mono"
                style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
              />
            </div>
          </div>

          {/* Font */}
          <div>
            <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
              Font Family
            </label>
            <select
              defaultValue="plus-jakarta-sans"
              className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2"
              style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
            >
              <option value="plus-jakarta-sans">Plus Jakarta Sans</option>
              <option value="inter">Inter</option>
              <option value="poppins">Poppins</option>
              <option value="roboto">Roboto</option>
            </select>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-card p-6 rounded-xl border border-border">
        <h3 className="mb-4" style={{ color: 'var(--text-primary)' }}>Informasi Kontak</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
              Email Kontak
            </label>
            <input
              type="email"
              defaultValue="info@learnhub.com"
              className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2"
              style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
            />
          </div>

          <div>
            <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
              Nomor Telepon
            </label>
            <input
              type="tel"
              defaultValue="+62 21 1234 5678"
              className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2"
              style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
              Alamat Kantor
            </label>
            <textarea
              rows={3}
              defaultValue="Jl. Sudirman No. 123, Jakarta Selatan 12190, Indonesia"
              className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2 resize-none"
              style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
            />
          </div>

          <div>
            <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
              Website
            </label>
            <input
              type="url"
              defaultValue="https://learnhub.com"
              className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2"
              style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
            />
          </div>

          <div>
            <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
              Email Support
            </label>
            <input
              type="email"
              defaultValue="support@learnhub.com"
              className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2"
              style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
            />
          </div>
        </div>
      </div>

      {/* Social Media */}
      <div className="bg-card p-6 rounded-xl border border-border">
        <h3 className="mb-4" style={{ color: 'var(--text-primary)' }}>Media Sosial</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
              Instagram
            </label>
            <input
              type="text"
              placeholder="@learnhub"
              className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2"
              style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
            />
          </div>

          <div>
            <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
              Twitter / X
            </label>
            <input
              type="text"
              placeholder="@learnhub"
              className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2"
              style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
            />
          </div>

          <div>
            <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
              LinkedIn
            </label>
            <input
              type="text"
              placeholder="company/learnhub"
              className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2"
              style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
            />
          </div>

          <div>
            <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
              YouTube
            </label>
            <input
              type="text"
              placeholder="@learnhub"
              className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2"
              style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
            />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end gap-3">
        <button
          className="px-6 py-3 rounded-xl font-medium border border-border hover:bg-muted transition-colors"
          style={{ color: 'var(--text-primary)' }}
        >
          Reset ke Default
        </button>
        <button
          className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors"
          style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
        >
          <Save className="w-5 h-5" />
          Simpan Pengaturan
        </button>
      </div>
    </div>
  );
}
