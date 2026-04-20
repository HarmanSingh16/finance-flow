import { NavLink } from 'react-router-dom';

const sidebarLinks = [
  { path: '/', label: 'Dashboard', icon: '📊' },
  { path: '/transactions', label: 'Transactions', icon: '💳' },
  { path: '/add', label: 'Add New', icon: '➕' },
  { path: '/budget', label: 'Budget', icon: '🎯' },
  { path: '/analytics', label: 'Analytics', icon: '📈' },
];

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-64 min-h-[calc(100vh-4rem)] border-r border-white/5 bg-black/20 backdrop-blur-md">
      <div className="flex flex-col gap-2 p-4 mt-6">
        {sidebarLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === '/'}
            className={({ isActive }) => `
              flex items-center gap-4 px-5 py-4 rounded-xl text-sm font-semibold transition-all duration-300
              ${isActive 
                ? 'nav-item-active' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
              }
            `}
          >
            <span className="text-xl">{link.icon}</span>
            <span className="tracking-wide">{link.label}</span>
          </NavLink>
        ))}
      </div>

      {/* Bottom Tip Card */}
      <div className="mt-auto p-4 mb-4">
        <div className="premium-card p-5 !rounded-2xl border-primary/20 bg-primary/5">
          <p className="text-xs font-bold text-primary-light uppercase tracking-widest mb-2">💡 Finance Tip</p>
          <p className="text-xs leading-relaxed text-slate-300">
            Automate your savings to reach your budget goals faster and with less effort.
          </p>
        </div>
      </div>
    </aside>
  );
}
