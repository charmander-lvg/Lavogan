import { Award, Download, Share2, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export function Certificate() {
  const [isDownloading, setIsDownloading] = useState(false);

  const certificateData = {
    status: 'available',
    name: 'John Doe',
    course: 'Full Stack Web Development',
    number: 'CERT-2026-FSWEB-001234',
    issueDate: '15 Mei 2026',
    completionDate: '10 Mei 2026',
    score: '100%',
    modules: 12,
  };

  const handleDownloadCertificate = async () => {
    setIsDownloading(true);
    try {
      // Simulate download process
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Create a simple text file as placeholder
      const content = `
SERTIFIKAT PELATIHAN
Lavogan - Platform E-Learning

Diberikan kepada:
${certificateData.name}

Telah berhasil menyelesaikan program pelatihan:
${certificateData.course}

Nomor Sertifikat: ${certificateData.number}
Tanggal Penyelesaian: ${certificateData.completionDate}
Tanggal Terbit: ${certificateData.issueDate}
Nilai Akhir: ${certificateData.score}

---
Lavogan Official Certificate
      `.trim();

      const blob = new Blob([content], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Certificate_${certificateData.number}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast.success('Sertifikat berhasil diunduh!');
    } catch (error) {
      toast.error('Gagal mengunduh sertifikat');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShareCertificate = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Sertifikat Pelatihan',
        text: `Saya telah menyelesaikan ${certificateData.course} di Lavogan!`,
        url: window.location.href,
      }).catch(() => {
        // User cancelled share
      });
    } else {
      // Fallback: copy link to clipboard
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link sertifikat disalin ke clipboard!');
    }
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="mb-2" style={{ color: 'var(--text-primary)' }}>Sertifikat Pelatihan</h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Sertifikat resmi untuk pelatihan yang telah Anda selesaikan
        </p>
      </div>

      {/* Status Card */}
      <div className="bg-card p-6 rounded-xl border border-border">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--success-light)' }}>
            <CheckCircle2 className="w-8 h-8" style={{ color: 'var(--success)' }} />
          </div>
          <div className="flex-1">
            <h3 className="mb-1" style={{ color: 'var(--text-primary)' }}>Status Kelulusan</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Selamat! Anda telah menyelesaikan pelatihan dan berhak mendapatkan sertifikat
            </p>
          </div>
          <div className="px-4 py-2 rounded-xl" style={{ backgroundColor: 'var(--success-light)', color: 'var(--success)' }}>
            <span className="font-semibold">Lulus</span>
          </div>
        </div>
      </div>

      {/* Certificate Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card p-6 rounded-xl border border-border">
          <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Nomor Sertifikat</p>
          <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>{certificateData.number}</p>
        </div>
        <div className="bg-card p-6 rounded-xl border border-border">
          <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Tanggal Terbit</p>
          <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>{certificateData.issueDate}</p>
        </div>
        <div className="bg-card p-6 rounded-xl border border-border">
          <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Nilai Akhir</p>
          <p className="font-semibold" style={{ color: 'var(--success)' }}>{certificateData.score}</p>
        </div>
      </div>

      {/* Certificate Preview */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 style={{ color: 'var(--text-primary)' }}>Preview Sertifikat</h3>
        </div>

        {/* Certificate Design */}
        <div className="p-8">
          <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-xl border-4 p-12 relative" style={{ borderColor: 'var(--primary)' }}>
            {/* Decorative corners */}
            <div className="absolute top-4 left-4 w-16 h-16 border-t-4 border-l-4 rounded-tl-xl" style={{ borderColor: 'var(--primary)' }}></div>
            <div className="absolute top-4 right-4 w-16 h-16 border-t-4 border-r-4 rounded-tr-xl" style={{ borderColor: 'var(--primary)' }}></div>
            <div className="absolute bottom-4 left-4 w-16 h-16 border-b-4 border-l-4 rounded-bl-xl" style={{ borderColor: 'var(--primary)' }}></div>
            <div className="absolute bottom-4 right-4 w-16 h-16 border-b-4 border-r-4 rounded-br-xl" style={{ borderColor: 'var(--primary)' }}></div>

            <div className="text-center space-y-6">
              {/* Icon */}
              <div className="flex justify-center">
                <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--primary)' }}>
                  <Award className="w-12 h-12 text-white" />
                </div>
              </div>

              {/* Title */}
              <div>
                <h2 className="mb-2" style={{ color: 'var(--text-primary)' }}>Sertifikat Pelatihan</h2>
                <p style={{ color: 'var(--text-secondary)' }}>Lavogan - Platform E-Learning</p>
              </div>

              {/* Awarded to */}
              <div className="py-6">
                <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Diberikan kepada</p>
                <h1 className="mb-6" style={{ color: 'var(--primary)', fontSize: '2.5rem' }}>{certificateData.name}</h1>
                <p className="max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                  Telah berhasil menyelesaikan program pelatihan
                </p>
                <h3 className="mt-4" style={{ color: 'var(--text-primary)' }}>{certificateData.course}</h3>
              </div>

              {/* Details */}
              <div className="pt-6 border-t-2" style={{ borderColor: 'var(--border)' }}>
                <div className="flex justify-center gap-12 text-sm">
                  <div>
                    <p style={{ color: 'var(--text-secondary)' }}>Nomor Sertifikat</p>
                    <p className="font-semibold mt-1" style={{ color: 'var(--text-primary)' }}>{certificateData.number}</p>
                  </div>
                  <div>
                    <p style={{ color: 'var(--text-secondary)' }}>Tanggal Penyelesaian</p>
                    <p className="font-semibold mt-1" style={{ color: 'var(--text-primary)' }}>{certificateData.completionDate}</p>
                  </div>
                  <div>
                    <p style={{ color: 'var(--text-secondary)' }}>Tanggal Terbit</p>
                    <p className="font-semibold mt-1" style={{ color: 'var(--text-primary)' }}>{certificateData.issueDate}</p>
                  </div>
                </div>
              </div>

              {/* Signature placeholders */}
              <div className="flex justify-around pt-8">
                <div className="text-center">
                  <div className="w-32 h-px mb-2" style={{ backgroundColor: 'var(--text-primary)' }}></div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Kepala Program</p>
                </div>
                <div className="text-center">
                  <div className="w-32 h-px mb-2" style={{ backgroundColor: 'var(--text-primary)' }}></div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Direktur Lavogan</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <button
          onClick={handleDownloadCertificate}
          disabled={isDownloading}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
        >
          <Download className="w-5 h-5" />
          {isDownloading ? 'Mengunduh...' : 'Download Sertifikat'}
        </button>
        <button
          onClick={handleShareCertificate}
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium border border-border hover:bg-muted transition-colors"
          style={{ color: 'var(--text-primary)' }}
        >
          <Share2 className="w-5 h-5" />
          Bagikan
        </button>
      </div>

      {/* Achievement Summary */}
      <div className="bg-card p-6 rounded-xl border border-border">
        <h3 className="mb-4" style={{ color: 'var(--text-primary)' }}>Pencapaian</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <p className="font-bold mb-1" style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>{certificateData.modules}</p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Modul Selesai</p>
          </div>
          <div className="text-center">
            <p className="font-bold mb-1" style={{ fontSize: '1.5rem', color: 'var(--success)' }}>{certificateData.modules}</p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Quiz Lulus</p>
          </div>
          <div className="text-center">
            <p className="font-bold mb-1" style={{ fontSize: '1.5rem', color: 'var(--warning)' }}>100%</p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Tingkat Kelulusan</p>
          </div>
          <div className="text-center">
            <p className="font-bold mb-1" style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>36</p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Jam Belajar</p>
          </div>
        </div>
      </div>
    </div>
  );
}
