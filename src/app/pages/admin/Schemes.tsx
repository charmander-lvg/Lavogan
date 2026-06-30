import { useState } from 'react';
import { Plus, Edit, Trash2, Eye, X } from 'lucide-react';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { trainingsData } from '../TrainingData'; // Import data dummy

// Sesuaikan interface dengan struktur baru
interface Scheme {
  id: string | number; // Ubah menjadi string | number karena ID di dummy adalah string
  name: string;
  thumbnail: string;
  description: string;
  competencies: string[];
  duration: string;
  participants: number;
  status: string;
}

export function AdminSchemes() {
  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);

  // Inisialisasi state dengan mapping dari data dummy
  const [schemes, setSchemes] = useState<Scheme[]>(() => {
    return trainingsData.map((training) => ({
      id: training.id,
      name: training.title, // Mapping title ke name
      // Berikan fallback gambar karena di dummy tidak ada URL gambar
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800', 
      description: training.description,
      competencies: training.competencies,
      duration: training.duration,
      participants: Math.floor(Math.random() * 500) + 10, // Angka peserta acak sebagai dummy
      status: 'active',
    }));
  });

  const [formData, setFormData] = useState({
    name: '',
    thumbnail: '',
    description: '',
    competencies: '',
    duration: '3 Bulan',
  });

  const handleCreate = () => {
    setModalMode('create');
    setFormData({
      name: '',
      thumbnail: '',
      description: '',
      competencies: '',
      duration: '3 Bulan',
    });
    setShowModal(true);
  };

  const handleEdit = (scheme: Scheme) => {
    setModalMode('edit');
    setSelectedScheme(scheme);
    setFormData({
      name: scheme.name,
      thumbnail: scheme.thumbnail,
      description: scheme.description,
      competencies: scheme.competencies.join(', '),
      duration: scheme.duration,
    });
    setShowModal(true);
  };

  const handleView = (scheme: Scheme) => {
    setSelectedScheme(scheme);
    setShowViewModal(true);
  };

  // Ubah tipe parameter ID
  const handleDelete = (id: string | number) => {
    if (confirm('Apakah Anda yakin ingin menghapus skema ini?')) {
      setSchemes(schemes.filter(s => s.id !== id));
    }
  };

  const handleSubmit = () => {
    if (modalMode === 'create') {
      const newScheme: Scheme = {
        id: `new-${Date.now()}`, // Buat ID unik berupa string untuk data baru
        name: formData.name,
        thumbnail: formData.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
        description: formData.description,
        competencies: formData.competencies.split(',').map(c => c.trim()),
        duration: formData.duration,
        participants: 0,
        status: 'active',
      };
      setSchemes([newScheme, ...schemes]); // Tambahkan ke atas list
    } else if (selectedScheme) {
      setSchemes(schemes.map(s => s.id === selectedScheme.id ? {
        ...s,
        name: formData.name,
        thumbnail: formData.thumbnail,
        description: formData.description,
        competencies: formData.competencies.split(',').map(c => c.trim()),
        duration: formData.duration,
      } : s));
    }
    setShowModal(false);
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2" style={{ color: 'var(--text-primary)' }}>Management Skema</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Kelola skema pelatihan dan sertifikasi</p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors"
          style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
        >
          <Plus className="w-5 h-5" />
          Tambah Skema
        </button>
      </div>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {schemes.map((scheme) => (
          <div key={scheme.id} className="bg-card rounded-xl border border-border overflow-hidden">
            {/* Thumbnail */}
            <div className="h-48 bg-muted">
              <ImageWithFallback
                src={scheme.thumbnail}
                alt={scheme.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <div>
                <h3 className="mb-2 line-clamp-2" style={{ color: 'var(--text-primary)' }} title={scheme.name}>{scheme.name}</h3>
                <p className="text-sm line-clamp-2" style={{ color: 'var(--text-secondary)' }} title={scheme.description}>
                  {scheme.description}
                </p>
              </div>

              {/* Meta */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Durasi: {scheme.duration}</p>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{scheme.participants} peserta</p>
                </div>
                <span
                  className="px-3 py-1 rounded-lg text-sm font-medium"
                  style={{ backgroundColor: 'var(--success-light)', color: 'var(--success)' }}
                >
                  Active
                </span>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => handleView(scheme)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-border hover:bg-muted transition-colors"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Eye className="w-4 h-4" />
                  Lihat
                </button>
                <button
                  onClick={() => handleEdit(scheme)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl transition-colors"
                  style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(scheme.id)}
                  className="px-4 py-2 rounded-xl border border-border hover:bg-error-light transition-colors"
                  style={{ color: 'var(--error)' }}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-card rounded-xl border border-border max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 style={{ color: 'var(--text-primary)' }}>
                {modalMode === 'create' ? 'Tambah Skema Baru' : 'Edit Skema'}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
                style={{ color: 'var(--text-secondary)' }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                  Nama Skema
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Masukkan nama skema..."
                  className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2"
                  style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
                />
              </div>

              <div>
                <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                  Thumbnail URL
                </label>
                <input
                  type="text"
                  value={formData.thumbnail}
                  onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2"
                  style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
                />
              </div>

              <div>
                <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                  Deskripsi
                </label>
                <textarea
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Masukkan deskripsi skema..."
                  className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2 resize-none"
                  style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
                />
              </div>

              <div>
                <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                  Kompetensi (pisahkan dengan koma)
                </label>
                <input
                  type="text"
                  value={formData.competencies}
                  onChange={(e) => setFormData({ ...formData, competencies: e.target.value })}
                  placeholder="Komp 1, Komp 2, Komp 3"
                  className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2"
                  style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
                />
              </div>

              <div>
                <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                  Durasi
                </label>
                <select
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2"
                  style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
                >
                  <option>1 Bulan</option>
                  <option>1.5 Bulan</option>
                  <option>2 Bulan</option>
                  <option>2.5 Bulan</option>
                  <option>3 Bulan</option>
                  <option>4 Bulan</option>
                  <option>6 Bulan</option>
                </select>
              </div>
            </div>

            <div className="p-6 border-t border-border flex gap-3 justify-end">
              <button
                onClick={() => setShowModal(false)}
                className="px-6 py-3 rounded-xl font-medium border border-border hover:bg-muted transition-colors"
                style={{ color: 'var(--text-primary)' }}
              >
                Batal
              </button>
              <button
                onClick={handleSubmit}
                className="px-6 py-3 rounded-xl font-medium transition-colors"
                style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
              >
                {modalMode === 'create' ? 'Simpan Skema' : 'Update Skema'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Modal */}
      {showViewModal && selectedScheme && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-card rounded-xl border border-border max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 style={{ color: 'var(--text-primary)' }}>Detail Skema</h2>
              <button
                onClick={() => setShowViewModal(false)}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
                style={{ color: 'var(--text-secondary)' }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Thumbnail */}
              <div className="h-64 bg-muted rounded-xl overflow-hidden">
                <ImageWithFallback
                  src={selectedScheme.thumbnail}
                  alt={selectedScheme.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info */}
              <div>
                <h3 className="mb-2 text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{selectedScheme.name}</h3>
                <div className="flex items-center gap-4 mb-4">
                  <span
                    className="px-3 py-1 rounded-lg text-sm font-medium"
                    style={{ backgroundColor: 'var(--success-light)', color: 'var(--success)' }}
                  >
                    Active
                  </span>
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    Durasi: {selectedScheme.duration}
                  </span>
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {selectedScheme.participants} Peserta
                  </span>
                </div>
              </div>

              <div>
                <h4 className="mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>Deskripsi</h4>
                <p style={{ color: 'var(--text-secondary)' }}>{selectedScheme.description}</p>
              </div>

              <div>
                <h4 className="mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>Kompetensi</h4>
                <div className="flex flex-col gap-2">
                  {selectedScheme.competencies.map((comp, index) => (
                    <div
                      key={index}
                      className="px-4 py-3 rounded-lg font-medium text-sm border border-border"
                      style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}
                    >
                      {comp}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-border flex gap-3 justify-end">
              <button
                onClick={() => setShowViewModal(false)}
                className="px-6 py-3 rounded-xl font-medium border border-border hover:bg-muted transition-colors"
                style={{ color: 'var(--text-primary)' }}
              >
                Tutup
              </button>
              <button
                onClick={() => {
                  setShowViewModal(false);
                  handleEdit(selectedScheme);
                }}
                className="px-6 py-3 rounded-xl font-medium transition-colors"
                style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
              >
                Edit Skema
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}