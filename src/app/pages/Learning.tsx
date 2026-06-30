import { useState, useRef, useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router'; 
import { Circle, Lock, ChevronRight, PlayCircle, Maximize, CheckCircle2, AlertCircle, ChevronsLeft, ChevronsRight, Upload, Link as LinkIcon, FileText, X, User, Clock, ExternalLink } from 'lucide-react';
import { trainingsData } from './TrainingData'; 

export function Learning() {
  // --- STATE MANAGEMENT ---
  const [expandedSection, setExpandedSection] = useState(0);
  const [selectedModuleId, setSelectedModuleId] = useState<string>('');
  const [isVideoFinished, setIsVideoFinished] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // State untuk Popup Pengumpulan Tugas
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [activeTaskModule, setActiveTaskModule] = useState<any>(null); 
  const [taskLink, setTaskLink] = useState('');
  const [taskFile, setTaskFile] = useState<File | null>(null);
  const [isSubmittingTask, setIsSubmittingTask] = useState(false);
  const [submittedTasks, setSubmittedTasks] = useState<string[]>([]); 

  const videoContainerRef = useRef<HTMLDivElement>(null); 
  
  // --- MENGAMBIL DATA SKEMA YANG DIPILIH DARI URL ATAU LOCALSTORAGE ---
  const { id } = useParams();
  const [savedSchemeId, setSavedSchemeId] = useState(() => localStorage.getItem('activeTrainingId'));

  // Sinkronisasi jika localStorage berubah di tab lain (opsional tapi bagus untuk UX)
  useEffect(() => {
    const handleStorageChange = () => {
      setSavedSchemeId(localStorage.getItem('activeTrainingId'));
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Mencari data training berdasarkan targetId
  const training = useMemo(() => {
    const targetId = id || savedSchemeId;
    return trainingsData.find((t) => String(t.id) === String(targetId)) || trainingsData[0];
  }, [id, savedSchemeId]);

  // --- MEMPROSES DATA MODUL DARI LEARNING PATH ---
  const allModules = useMemo(() => {
    return training.learningPath.flatMap((section, sectionIndex) =>
      section.modules.map((module, moduleIndex) => ({
        ...module,
        sectionTitle: `Sesi ${sectionIndex + 1}: ${section.title}`,
        sesi: sectionIndex + 1,
        bagian: moduleIndex + 1,
        // Assignment default digenerate karena dihapus dari master data
        assignment: {
          title: `Tugas Praktik - ${module.title}`,
          description: `Silakan kerjakan instruksi praktik berdasarkan materi ${module.title} dan unggah hasilnya berupa URL atau dokumen PDF/ZIP.`
        }
      }))
    );
  }, [training]);

  // Set modul awal otomatis saat skema diganti
  useEffect(() => {
    if (allModules.length > 0) {
      setSelectedModuleId(allModules[0].id);
      setIsVideoFinished(false);
    }
  }, [training]);

  // Reset status tontonan jika modul berganti
  useEffect(() => {
    setIsVideoFinished(false);
  }, [selectedModuleId]);

  // Buka dropdown sesi otomatis
  useEffect(() => {
    const activeSectionIndex = training.learningPath.findIndex(section =>
      section.modules.some(m => m.id === selectedModuleId)
    );
    if (activeSectionIndex !== -1) {
      setExpandedSection(activeSectionIndex);
    }
  }, [selectedModuleId, training]);

  const currentModuleIndexInAll = allModules.findIndex(m => m.id === selectedModuleId);
  const currentModule = allModules[currentModuleIndexInAll] || allModules[0];

  const handlePrevious = () => {
    if (currentModuleIndexInAll > 0) setSelectedModuleId(allModules[currentModuleIndexInAll - 1].id);
  };

  const handleNext = () => {
    if (currentModuleIndexInAll < allModules.length - 1) setSelectedModuleId(allModules[currentModuleIndexInAll + 1].id);
  };

  const handleOpenTaskModal = (module: any) => {
    setActiveTaskModule(module);
    setTaskLink('');
    setTaskFile(null);
    setShowTaskModal(true);
  };

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskLink && !taskFile) {
      alert('Harap lampirkan link tugas atau unggah file terlebih dahulu.');
      return;
    }
    setIsSubmittingTask(true);
    setTimeout(() => {
      setIsSubmittingTask(false);
      setSubmittedTasks(prev => [...prev, activeTaskModule.id]); 
      setShowTaskModal(false); 
      alert('Tugas berhasil dikumpulkan!');
    }, 1550);
  };

  const isCurrentModuleQuizPassed =
    currentModule?.status === 'completed' ||
    localStorage.getItem(`quiz_passed_module_${selectedModuleId}`) === 'true';

  const getYoutubeUrl = (videoId: string) => {
    return `https://www.youtube.com/embed/${videoId}?rel=0&controls=1&disablekb=1&modestbranding=1`;
  };

  const getStatusIcon = (status: string, moduleId: string) => {
    if (localStorage.getItem(`quiz_passed_module_${moduleId}`) === 'true' || status === 'completed') {
      return <CheckCircle2 className="w-5 h-5" style={{ color: 'var(--success)' }} />;
    }
    switch (status) {
      case 'active': return <Circle className="w-5 h-5" style={{ color: 'var(--primary)' }} />;
      default: return <Lock className="w-4 h-4" style={{ color: 'var(--text-tertiary)' }} />;
    }
  };

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      videoContainerRef.current?.requestFullscreen().catch(err => console.error(err));
    } else {
      document.exitFullscreen();
    }
  };

  // Jangan render jika data belum siap
  if (!currentModule) return <div className="p-8 text-center">Memuat modul...</div>;

  return (
    <div className="flex h-screen overflow-hidden bg-background">

      {/* --- BAGIAN SIDEBAR --- */}
      <aside
        className={`bg-card border-r border-border flex-shrink-0 transition-all duration-300 ease-in-out relative overflow-hidden h-full group ${
          isSidebarOpen ? 'w-[340px] cursor-default' : 'w-12 cursor-pointer hover:bg-muted'
        }`}
        onClick={() => {
          if (!isSidebarOpen) setIsSidebarOpen(true);
        }}
        title={!isSidebarOpen ? "Buka Sidebar" : ""}
      >
        <div className={`w-[340px] h-full overflow-y-auto flex flex-col transition-opacity duration-300 ${
            isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* Header Sidebar */}
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Pembelajaran</h2>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsSidebarOpen(false);
              }}
              className="p-1.5 rounded-full border border-border hover:bg-muted transition-colors flex-shrink-0"
              style={{ color: 'var(--text-secondary)' }}
              title="Tutup Sidebar"
            >
              <ChevronsLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--primary)' }}>Skema Aktif</h3>
            <p className="text-base font-medium mt-1 leading-snug" style={{ color: 'var(--text-primary)' }}>{training.title}</p>
          </div>

          <div className="px-4 pb-4 space-y-2 flex-1">
            {training.learningPath.map((section, sectionIndex) => (
              <div key={sectionIndex}>
                <button
                  onClick={() => setExpandedSection(expandedSection === sectionIndex ? -1 : sectionIndex)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl transition-colors ${
                    expandedSection === sectionIndex ? 'bg-muted' : 'hover:bg-muted'
                  }`}
                >
                  <span className="font-medium text-left text-sm leading-snug pr-2" style={{ color: 'var(--text-primary)' }}>
                    Sesi {sectionIndex + 1}: {section.title}
                  </span>
                  <ChevronRight className={`w-4 h-4 flex-shrink-0 transition-transform ${expandedSection === sectionIndex ? 'rotate-90' : ''}`} style={{ color: 'var(--text-secondary)' }} />
                </button>

                {expandedSection === sectionIndex && (
                  <div className="ml-4 mt-2 space-y-1">
                    {section.modules.map((module) => {
                      // Logika aksesibel (Contoh simpel: unlock semua jika tidak ada kuis asli, atau gunakan status data)
                      const isAccessible = module.status !== 'locked'; 
                      const isTaskDone = submittedTasks.includes(module.id);

                      return (
                        <div 
                          key={module.id} 
                          className={`rounded-xl transition-colors p-1.5 ${
                            selectedModuleId === module.id ? 'bg-primary-light/40' : ''
                          }`}
                        >
                          <button
                            onClick={() => {
                              if (isAccessible) setSelectedModuleId(module.id);
                            }}
                            className={`w-full text-left flex items-start gap-3 p-2.5 rounded-xl transition-colors ${
                              selectedModuleId === module.id ? '' : 'hover:bg-muted'
                            } ${!isAccessible ? 'opacity-50 cursor-not-allowed' : ''}`}
                          >
                            <div className="mt-0.5 flex-shrink-0">
                              {getStatusIcon(module.status, module.id)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium leading-tight" style={{ color: selectedModuleId === module.id ? 'var(--primary)' : 'var(--text-primary)' }}>
                                {module.title}
                              </p>
                              <div className="flex items-center gap-2 mt-1.5">
                                <span className="text-xs px-1.5 py-0.5 rounded-md border" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
                                  {module.type === 'video' ? '🎥 Video' : '📄 PDF'}
                                </span>
                                <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{module.duration}</span>
                              </div>
                            </div>
                          </button>

                          {/* ACTION SECTION TUGAS */}
                          {isAccessible && (
                            <div className="ml-8 pb-1.5 flex items-center gap-2 mt-1">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleOpenTaskModal(module);
                                }}
                                className={`text-[11px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium border transition-all ${
                                  isTaskDone 
                                    ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100' 
                                    : 'bg-card text-primary border-border hover:bg-muted shadow-sm'
                                }`}
                              >
                                <Upload className="w-3 h-3" />
                                {isTaskDone ? `Tugas Selesai` : `Kumpulkan Tugas`}
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {!isSidebarOpen && (
          <div className="absolute inset-0 flex flex-col items-center pt-8 text-muted-foreground pointer-events-none">
            <ChevronsRight className="w-5 h-5 opacity-70 group-hover:text-primary group-hover:opacity-100 transition-all" />
          </div>
        )}
      </aside>

      {/* --- BAGIAN MAIN CONTENT --- */}
      <div className="flex-1 h-full overflow-y-auto relative bg-muted/10">
        <div className="w-full max-w-5xl mx-auto p-8 space-y-6">

          {/* Breadcrumb Area */}
          <div className="flex items-center gap-2 text-sm flex-wrap" style={{ color: 'var(--text-secondary)' }}>
            <span className="font-semibold text-primary">{training.title}</span>
            <ChevronRight className="w-4 h-4 flex-shrink-0" />
            <span>{currentModule.sectionTitle}</span>
          </div>

          <h1 className="text-3xl font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>
            {currentModule.title}
          </h1>

          {/* Meta Info Tambahan */}
          <div className="flex items-center gap-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
            <div className="flex items-center gap-1.5 bg-card px-3 py-1.5 rounded-lg border border-border shadow-sm">
              <User className="w-4 h-4 text-primary" />
              <span className="font-medium">Instruktur: {currentModule.instructor}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-card px-3 py-1.5 rounded-lg border border-border shadow-sm">
              <Clock className="w-4 h-4 text-primary" />
              <span className="font-medium">{currentModule.duration}</span>
            </div>
          </div>

          {/* Media Player Area (Video atau PDF) */}
          <div ref={videoContainerRef} className="bg-card rounded-2xl overflow-hidden aspect-video w-full mx-auto relative group shadow-sm border border-border flex flex-col items-center justify-center">
            {currentModule.type === 'video' ? (
              <>
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={getYoutubeUrl(currentModule.contentUrl)}
                  title="Video Pembelajaran"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
                <button
                  onClick={toggleFullScreen}
                  className="absolute bottom-4 right-4 p-2 bg-black/60 hover:bg-black/80 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center gap-2 backdrop-blur-sm"
                >
                  <Maximize className="w-5 h-5" />
                </button>
              </>
            ) : currentModule.type === 'pdf' ? (
              <div className="flex flex-col items-center justify-center text-center p-8 space-y-4 bg-muted/30 w-full h-full">
                <FileText className="w-20 h-20 text-primary opacity-80" />
                <div>
                  <h3 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Dokumen Materi (PDF)</h3>
                  <p className="text-sm mt-1 max-w-md" style={{ color: 'var(--text-secondary)' }}>Silakan baca dokumen panduan ini untuk menyelesaikan sesi materi terkait.</p>
                </div>
                <a 
                  href={currentModule.contentUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all hover:scale-105 shadow-md mt-2"
                  style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
                >
                  Buka Dokumen PDF <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center w-full h-full text-muted-foreground">
                <PlayCircle className="w-16 h-16 mb-4 opacity-50" />
                <p>Format materi tidak dikenali</p>
              </div>
            )}
          </div>

          <div className="flex justify-end mx-auto">
            <button
              onClick={() => setIsVideoFinished(true)}
              disabled={isVideoFinished}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-colors shadow-sm ${
                isVideoFinished 
                  ? 'bg-green-100 text-green-700 border-green-200 cursor-default' 
                  : 'bg-card text-primary border-border hover:bg-muted'
                } border`}
            >
              {isVideoFinished ? '✓ Materi Selesai Dipelajari' : 'Tandai Selesai'}
            </button>
          </div>

          {/* Teks Materi Otomatis Berdasarkan Title */}
          <div className="bg-card text-base p-8 rounded-2xl border border-border prose max-w-none shadow-sm">
            <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Deskripsi Sesi</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              Selamat datang di modul <strong>{currentModule.title}</strong> yang dipandu oleh instruktur <strong>{currentModule.instructor}</strong>.
            </p>
            <p style={{ color: 'var(--text-secondary)' }}>
              Silakan perhatikan seluruh penjelasan pada {currentModule.type === 'video' ? 'video instruksional' : 'dokumen lampiran'} di atas untuk memenuhi target kompetensi sesi ini. Anda wajib menekan tombol "Tandai Selesai" setelah materi dipahami.
            </p>
          </div>

          <hr className="my-8 border-border" />

          {/* KUIS CALL TO ACTION */}
          <div
            className="p-6 rounded-2xl border-2 border-dashed flex flex-col md:flex-row items-center justify-between gap-6"
            style={{ borderColor: 'var(--primary)', backgroundColor: 'var(--primary-light)' }}
          >
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5" style={{ color: 'var(--primary)' }} />
                <h3 className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>Kuis / Asesmen Modul</h3>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Selesaikan kuis dengan nilai sempurna <strong>(Benar Semua)</strong> untuk membuka materi berikutnya. Jika belum mencapai target, silakan pelajari kembali materi ini.
              </p>
            </div>

            <div className="flex-shrink-0">
              {isVideoFinished ? (
                <Link
                  to="/quiz"
                  className="px-8 py-3 rounded-xl font-bold transition-transform hover:scale-105 inline-flex items-center gap-2 shadow-sm text-sm"
                  style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
                >
                  Mulai Quiz →
                </Link>
              ) : (
                <button
                  disabled
                  className="px-8 py-3 rounded-xl font-bold transition-colors opacity-50 cursor-not-allowed flex items-center gap-2 text-sm"
                  style={{ backgroundColor: 'var(--muted)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}
                  title="Tandai materi selesai terlebih dahulu"
                >
                  <Lock className="w-4 h-4" /> Mulai Quiz
                </button>
              )}
            </div>
          </div>

          {/* NAVIGASI MODUL */}
          <div className="flex justify-between items-center pt-6 border-t border-border">
            <button
              className="px-6 py-2.5 rounded-xl font-bold border border-border hover:bg-card hover:shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              style={{ color: 'var(--text-primary)', backgroundColor: 'var(--muted)' }}
              onClick={handlePrevious}
              disabled={currentModuleIndexInAll === 0}
            >
              ← Modul Sebelumnya
            </button>

            {currentModuleIndexInAll < allModules.length - 1 && (
              isCurrentModuleQuizPassed ? (
                <button
                  className="px-6 py-2.5 rounded-xl font-bold transition-all hover:scale-105 shadow-md text-sm"
                  style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
                  onClick={handleNext}
                >
                  Modul Selanjutnya →
                </button>
              ) : (
                <button
                  disabled
                  className="px-6 py-2.5 rounded-xl font-bold transition-colors opacity-50 cursor-not-allowed flex items-center gap-2 border border-border text-sm"
                  style={{ backgroundColor: 'var(--muted)', color: 'var(--text-secondary)' }}
                  title="Selesaikan kuis terlebih dahulu"
                >
                  Modul Selanjutnya <Lock className="w-4 h-4" />
                </button>
              )
            )}
          </div>

        </div>
      </div>

      {/* --- POPUP (MODAL) FORM PENGUMPULAN TUGAS --- */}
      {/* ... (Kode Form Modal Pengumpulan Tugas tetap sama persis seperti sebelumnya) ... */}
      {showTaskModal && activeTaskModule && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-2xl border border-border max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Header Modal */}
            <div className="sticky top-0 bg-card z-10 p-6 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg" style={{ backgroundColor: 'var(--primary-light)' }}>
                  <Upload className="w-5 h-5" style={{ color: 'var(--primary)' }} />
                </div>
                <div>
                  <h3 className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>Pengumpulan: {activeTaskModule.title}</h3>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Sesi {activeTaskModule.sesi}</p>
                </div>
              </div>
              <button
                onClick={() => setShowTaskModal(false)}
                className="p-2 rounded-xl hover:bg-muted transition-colors"
                style={{ color: 'var(--text-secondary)' }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Isi Form Konten */}
            <div className="p-6 space-y-6">
              <div className="p-4 rounded-xl border border-border bg-muted/20">
                <h4 className="font-semibold text-sm mb-1.5" style={{ color: 'var(--text-primary)' }}>
                  Instruksi Praktik
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {activeTaskModule.assignment.description}
                </p>
              </div>

              <form onSubmit={handleTaskSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                    URL Hasil Tugas (Drive / Figma / GitHub)
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <LinkIcon className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={taskLink}
                      onChange={(e) => setTaskLink(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-input-border focus:outline-none focus:ring-2 text-sm"
                      style={{ backgroundColor: 'var(--input-background)', color: 'var(--text-primary)', '--tw-ring-color': 'var(--ring)' } as React.CSSProperties}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <hr className="flex-1 border-border" />
                  <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-tertiary)' }}>Atau Unggah File</span>
                  <hr className="flex-1 border-border" />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                    File Dokumen Tugas (PDF / ZIP)
                  </label>
                  <div className="flex items-center justify-center w-full">
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer hover:bg-muted/50 transition-colors" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--input-background)' }}>
                      <div className="flex flex-col items-center justify-center pt-4 pb-4">
                        {taskFile ? (
                          <>
                            <FileText className="w-8 h-8 mb-2" style={{ color: 'var(--primary)' }} />
                            <p className="text-sm font-medium px-4 text-center truncate max-w-xs" style={{ color: 'var(--text-primary)' }}>{taskFile.name}</p>
                            <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>Klik untuk mengganti file</p>
                          </>
                        ) : (
                          <>
                            <Upload className="w-7 h-7 mb-2" style={{ color: 'var(--text-tertiary)' }} />
                            <p className="mb-1 text-sm text-center px-4" style={{ color: 'var(--text-secondary)' }}>
                              <span className="font-semibold" style={{ color: 'var(--primary)' }}>Klik untuk unggah</span> atau drag and drop
                            </p>
                            <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Maksimal 10MB</p>
                          </>
                        )}
                      </div>
                      <input type="file" className="hidden" accept=".pdf,.zip,.rar" onChange={(e) => { if (e.target.files && e.target.files[0]) setTaskFile(e.target.files[0]); }} />
                    </label>
                  </div>
                </div>

                <div className="pt-4 border-t border-border flex gap-3 justify-end">
                  <button
                    type="button"
                    onClick={() => setShowTaskModal(false)}
                    className="px-5 py-2.5 rounded-xl font-medium border border-border hover:bg-muted transition-colors text-sm"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmittingTask || (!taskLink && !taskFile)}
                    className={`px-6 py-2.5 rounded-xl font-bold transition-all text-sm flex items-center gap-2 ${
                      (!taskLink && !taskFile) ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90 shadow-md'
                    }`}
                    style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
                  >
                    {isSubmittingTask ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Mengirim...
                      </>
                    ) : (
                      'Kumpulkan Tugas'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}