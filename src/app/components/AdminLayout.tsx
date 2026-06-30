import { Link, useLocation, useNavigate } from 'react-router';
import { LayoutDashboard, Users, BookOpen, GraduationCap, FolderTree, FileText, Video, ClipboardList, Award, Settings, Menu, X, LogOut, Palette } from 'lucide-react';
import { useState } from 'react';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    navigate('/login');
  };

  const menuItems = [
    { path: '/admin', icon: LayoutDashboard, label: 'Dashboard', exact: true },
    { path: '/admin/participants', icon: Users, label: 'Peserta' },
    { path: '/admin/schemes', icon: BookOpen, label: 'Skema' },
    { path: '/admin/training', icon: GraduationCap, label: 'Pelatihan' },
    { path: '/admin/learning-path', icon: FolderTree, label: 'Learning Path' },
    { path: '/admin/modules', icon: FileText, label: 'Modul' },
    { path: '/admin/materials', icon: Video, label: 'Materi' },
    { path: '/admin/quiz', icon: ClipboardList, label: 'Quiz' },
    { path: '/admin/certificates', icon: Award, label: 'Sertifikat' },
    { path: '/admin/settings', icon: Settings, label: 'Settings' },
  ];

  const isActive = (path: string, exact?: boolean) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex h-screen bg-surface">
      {/* Sidebar */}
      <aside
        className={`bg-card border-r border-border flex flex-col transition-all duration-300 ${
          sidebarCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {/* Logo & Toggle */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-border">
          {!sidebarCollapsed && (
            <h1 className="font-bold" style={{ color: 'var(--primary)' }}>Admin Panel</h1>
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
            style={{ color: 'var(--text-secondary)' }}
          >
            {sidebarCollapsed ? <Menu className="w-5 h-5" /> : <X className="w-5 h-5" />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path, item.exact);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  active
                    ? 'text-primary-foreground'
                    : 'text-text-secondary hover:bg-muted'
                }`}
                style={active ? { backgroundColor: 'var(--primary)' } : undefined}
                title={sidebarCollapsed ? item.label : undefined}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!sidebarCollapsed && <span className="font-medium">{item.label}</span>}
              </Link>
            );
          })}

          {/* Separator */}
          {!sidebarCollapsed && (
            <div className="py-2">
              <div className="h-px" style={{ backgroundColor: 'var(--border)' }}></div>
            </div>
          )}

          {/* Design System Link */}
          <Link
            to="/design-system"
            className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-text-secondary hover:bg-muted"
            title={sidebarCollapsed ? 'Design System' : undefined}
          >
            <Palette className="w-5 h-5 flex-shrink-0" />
            {!sidebarCollapsed && <span className="font-medium">Design System</span>}
          </Link>
        </nav>

        {/* User Info */}
        {!sidebarCollapsed && (
          <div className="p-4 border-t border-border space-y-2">
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--primary-light)' }}>
                <span className="font-semibold" style={{ color: 'var(--primary)' }}>AD</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate" style={{ color: 'var(--text-primary)' }}>Admin User</p>
                <p className="text-sm truncate" style={{ color: 'var(--text-secondary)' }}>Administrator</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-border hover:bg-error-light transition-colors"
              style={{ color: 'var(--error)' }}
            >
              <LogOut className="w-4 h-4" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-card border-b border-border flex items-center px-8">
          <div className="flex-1">
            <h2 className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              {menuItems.find((item) => isActive(item.path, item.exact))?.label || 'Admin Panel'}
            </h2>
          </div>

        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
