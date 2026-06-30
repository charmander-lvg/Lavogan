import { useState } from 'react';
import { Plus, Edit, Trash2, Eye, X } from 'lucide-react';
import { trainingsData } from '../TrainingData'; // Import data dummy

// Interface Data
interface Training {
  id: string | number;
  name: string;
  description: string;
  objectives: string[];
  rules: string[];
  certificateRequirements: string[];
  scheme: string;
  status: string;
}

// --- SUB-KOMPONEN UNTUK LIST YANG BISA DI-EXPAND ---
function ExpandableList({ items, dotColor }: { items: string[], dotColor: string }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const maxItems = 3; // Jumlah maksimal item yang tampil sebelum di-cut
  const showToggle = items.length > maxItems;
  const displayedItems = isExpanded ? items : items.slice(0, maxItems);

  return (
    <div className="flex flex-col h-full">
      <ul className="space-y-2.5 flex-1">
        {displayedItems.map((item, index) => (
          <li key={index} className="text-sm flex items-start gap-2.5">
            <span className="shrink-0 mt-0.5 text-lg leading-none" style={{ color: dotColor }}>•</span>
            <span style={{ color: 'var(--text-secondary)' }} className="leading-relaxed">
              {item}
            </span>
          </li>
        ))}
      </ul>
      {showToggle && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-4 text-sm font-medium text-left hover:underline w-fit transition-colors"
          style={{ color: 'var(--primary)' }}
        >
          {isExpanded ? 'Tampilkan lebih sedikit' : `Lihat ${items.length - maxItems} lainnya...`}
        </button>
      )}
    </div>
  );
}
// --------------------------------------------------

export function Training() {
  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [selectedTraining, setSelectedTraining] = useState<Training | null>(null);

  // Inisialisasi state dengan mapping dari data dummy
  const [trainings, setTrainings] = useState<Training[]>(() => {
    return trainingsData.map((training) => ({
      id: training.id,
      name: `Pelatihan ${training.title}`,
      description: training.description,
      objectives: training.competencies, // Memasukkan banyak data dari SKKNI
      rules: [
        'Hadir minimal 80% dari total sesi',
        'Mengerjakan dan mengumpulkan semua tugas praktik',
        'Lulus semua quiz di setiap akhir modul'
      ],
      certificateRequirements: [
        `Menyelesaikan seluruh ${training.totalModules} modul pembelajaran`,
        'Lulus evaluasi akhir / asesmen dengan nilai minimal 80',
        'Project akhir disetujui oleh instruktur'
      ],
      scheme: training.title,
      status: 'active',
    }));
  });

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    scheme: trainingsData[0]?.title || '', 
    objectives: '',
    rules: '',
    certificateRequirements: '',
  });

  const handleCreate = () => {
    setModalMode('create');
    setFormData({
      name: '',
      description: '',
      scheme: trainingsData[0]?.title || '', 
      objectives: '',
      rules: 'Hadir minimal 80% dari total sesi\nMengerjakan semua tugas\nLulus semua quiz', 
      certificateRequirements: 'Menyelesaikan seluruh modul\nLulus quiz 100%\nProject akhir approved', 
    });
    setShowModal(true);
  };

  const handleEdit = (training: Training) => {
    setModalMode('edit');
    setSelectedTraining(training);
    setFormData({
      name: training.name,
      description: training.description,
      scheme: training.scheme,
      objectives: training.objectives.join('\n'),
      rules: training.rules.join('\n'),
      certificateRequirements: training.certificateRequirements.join('\n'),
    });
    setShowModal(true);
  };

  const handleView = (training: Training) => {
    setSelectedTraining(training);
    setShowViewModal(true);
  };

  const handleDelete = (id: string | number) => {
    if (confirm('Apakah Anda yakin ingin menghapus pelatihan ini?')) {
      setTrainings(trainings.filter(t => t.id !== id));
    }
  };

  const handleSubmit = () => {
    if (modalMode === 'create') {
      const newTraining: Training = {
        id: `new-training-${Date.now()}`, 
        name: formData.name,
        description: formData.description,
        scheme: formData.scheme,
        objectives: formData.objectives.split('\n').filter(s => s.trim()),
        rules: formData.rules.split('\n').filter(s => s.trim()),
        certificateRequirements: formData.certificateRequirements.split('\n').filter(s => s.trim()),
        status: 'active',
      };
      setTrainings([newTraining, ...trainings]); 
    } else if (selectedTraining) {
      setTrainings(trainings.map(t => t.id === selectedTraining.id ? {
        ...t,
        name: formData.name,
        description: formData.description,
        scheme: formData.scheme,
        objectives: formData.objectives.split('\n').filter(s => s.trim()),
        rules: formData.rules.split('\n').filter(s => s.trim()),
        certificateRequirements: formData.certificateRequirements.split('\n').filter(s => s.trim()),
      } : t));
    }
    setShowModal(false);
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2" style={{ color: 'var(--text-primary)' }}>Management Pelatihan</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Kelola informasi dan ketentuan pelatihan</p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors shadow-sm hover:opacity-90"
          style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
        >
          <Plus className="w-5 h-5" />
          Tambah Pelatihan
        </button>
      </div>

      {/* Trainings List */}
      <div className="space-y-6">
        {trainings.map((training) => (
          <div key={training.id} className="bg-card p-6 md:p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
            
            {/* Top Section */}
            <div className="flex flex-col lg:flex-row items-start justify-between mb-6 gap-4">
              <div className="flex-1">
                <h3 className="mb-3 text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                  {training.name}
                </h3>
                <p className="text-sm mb-4 leading-relaxed max-w-4xl" style={{ color: 'var(--text-secondary)' }}>
                  {training.description}
                </p>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
                  <span>Skema:</span>
                  <span>{training.scheme}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => handleView(training)}
                  className="p-2.5 rounded-xl transition-colors border border-border hover:bg-muted"
                  style={{ color: 'var(--text-secondary)' }}
                  title="Lihat Detail"
                >
                  <Eye className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleEdit(training)}
                  className="p-2.5 rounded-xl transition-colors border border-border hover:bg-muted"
                  style={{ color: 'var(--text-secondary)' }}
                  title="Edit"
                >
                  <Edit className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleDelete(training.id)}
                  className="p-2.5 rounded-xl transition-colors border border-border hover:bg-error-light"
                  style={{ color: 'var(--error)' }}
                  title="Hapus"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-border">
              
              Objectives
              <div>
                <h4 className="text-base font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                  Tujuan Pembelajaran
                </h4>
                <ExpandableList 
                  items={training.objectives} 
                  dotColor="var(--primary)" 
                />
              </div>

              <div>
                <h4 className="text-base font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                  Aturan Pelatihan
                </h4>
                <ExpandableList 
                  items={training.rules} 
                  dotColor="var(--warning)" 
                />
              </div>

              <div>
                <h4 className="text-base font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                  Persyaratan Sertifikat
                </h4>
                <ExpandableList 
                  items={training.certificateRequirements} 
                  dotColor="var(--success)" 
                />
              </div>

            </div> */}
          </div>
        ))}
      </div>

      {/* -------------------- MODALS -------------------- */}

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 sm:p-8 animate-fade-in">
          <div className="bg-card rounded-2xl border border-border max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-card z-10 p-6 border-b border-border flex items-center justify-between">
              <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                {modalMode === 'create' ? 'Tambah Pelatihan Baru' : 'Edit Pelatihan'}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 rounded-xl hover:bg-muted transition-colors"
                style={{ color: 'var(--text-secondary)' }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                  Nama Pelatihan
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Masukkan nama pelatihan..."
                  className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)' }}
                />
              </div>

              <div>
                <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                  Pilih Skema
                </label>
                <select
                  value={formData.scheme}
                  onChange={(e) => setFormData({ ...formData, scheme: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)' }}
                >
                  {trainingsData.map((t) => (
                    <option key={t.id} value={t.title}>{t.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                  Deskripsi
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Masukkan deskripsi pelatihan..."
                  className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none transition-all"
                  style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)' }}
                />
              </div>

              <div>
                <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                  Tujuan Pembelajaran (satu per baris)
                </label>
                <textarea
                  rows={4}
                  value={formData.objectives}
                  onChange={(e) => setFormData({ ...formData, objectives: e.target.value })}
                  placeholder="Memahami fundamental kompetensi&#10;Menguasai tools teknis&#10;Siap kerja"
                  className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none transition-all"
                  style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)' }}
                />
              </div>

              <div>
                <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                  Aturan Pelatihan (satu per baris)
                </label>
                <textarea
                  rows={4}
                  value={formData.rules}
                  onChange={(e) => setFormData({ ...formData, rules: e.target.value })}
                  placeholder="Hadir minimal 80%&#10;Mengerjakan semua tugas&#10;Lulus semua quiz"
                  className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none transition-all"
                  style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)' }}
                />
              </div>

              <div>
                <label className="block text-sm mb-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                  Persyaratan Sertifikat (satu per baris)
                </label>
                <textarea
                  rows={4}
                  value={formData.certificateRequirements}
                  onChange={(e) => setFormData({ ...formData, certificateRequirements: e.target.value })}
                  placeholder="Selesaikan semua modul&#10;Lulus semua quiz 100%&#10;Project akhir approved"
                  className="w-full px-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none transition-all"
                  style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)' }}
                />
              </div>
            </div>

            <div className="sticky bottom-0 bg-card p-6 border-t border-border flex gap-3 justify-end rounded-b-2xl">
              <button
                onClick={() => setShowModal(false)}
                className="px-6 py-3 rounded-xl font-medium border border-border hover:bg-muted transition-colors"
                style={{ color: 'var(--text-primary)' }}
              >
                Batal
              </button>
              <button
                onClick={handleSubmit}
                className="px-6 py-3 rounded-xl font-medium transition-colors hover:opacity-90 shadow-sm"
                style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
              >
                {modalMode === 'create' ? 'Simpan Pelatihan' : 'Update Pelatihan'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Modal */}
      {showViewModal && selectedTraining && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 sm:p-8 animate-fade-in">
          <div className="bg-card rounded-2xl border border-border max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-card z-10 p-6 border-b border-border flex items-center justify-between">
              <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Detail Pelatihan</h2>
              <button
                onClick={() => setShowViewModal(false)}
                className="p-2 rounded-xl hover:bg-muted transition-colors"
                style={{ color: 'var(--text-secondary)' }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 md:p-8 space-y-8">
              <div>
                <h3 className="mb-3 text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
                  {selectedTraining.name}
                </h3>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
                  <span>Skema:</span>
                  <span>{selectedTraining.scheme}</span>
                </div>
              </div>

              <div>
                <h4 className="mb-3 text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>Deskripsi</h4>
                <p style={{ color: 'var(--text-secondary)' }} className="leading-relaxed">
                  {selectedTraining.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-muted/50 p-6 md:p-8 rounded-2xl border border-border">
                <div>
                  <h4 className="font-semibold mb-4 text-base" style={{ color: 'var(--text-primary)' }}>
                    Tujuan Pembelajaran
                  </h4>
                  <ul className="space-y-3">
                    {selectedTraining.objectives.map((obj, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm leading-relaxed">
                        <span className="shrink-0 mt-0.5 text-lg" style={{ color: 'var(--primary)' }}>•</span>
                        <span style={{ color: 'var(--text-secondary)' }}>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-4 text-base" style={{ color: 'var(--text-primary)' }}>
                    Aturan Pelatihan
                  </h4>
                  <ul className="space-y-3">
                    {selectedTraining.rules.map((rule, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm leading-relaxed">
                        <span className="shrink-0 mt-0.5 text-lg" style={{ color: 'var(--warning)' }}>•</span>
                        <span style={{ color: 'var(--text-secondary)' }}>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-4 text-base" style={{ color: 'var(--text-primary)' }}>
                    Persyaratan Sertifikat
                  </h4>
                  <ul className="space-y-3">
                    {selectedTraining.certificateRequirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm leading-relaxed">
                        <span className="shrink-0 mt-0.5 text-lg" style={{ color: 'var(--success)' }}>•</span>
                        <span style={{ color: 'var(--text-secondary)' }}>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-card p-6 border-t border-border flex gap-3 justify-end rounded-b-2xl">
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
                  handleEdit(selectedTraining);
                }}
                className="px-6 py-3 rounded-xl font-medium transition-colors hover:opacity-90 shadow-sm"
                style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
              >
                Edit Pelatihan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}