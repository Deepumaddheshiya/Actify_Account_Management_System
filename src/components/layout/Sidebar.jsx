import { useState, useEffect, useCallback } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  BarChart3,
  Upload,
  Users,
  TrendingUp,
  Handshake,
  MessageSquare,
  X,
  Zap,
  ChevronDown,
  ChevronUp,
  UserCircle,
  Inbox,
  Briefcase,
  ClipboardList,
} from 'lucide-react';

/* ─── Expandable menus matching screenshot 1 ─── */
const expandableMenus = [
  {
    id: 'account',
    label: 'Account',
    icon: Building2,
    children: [
      { to: '/accounts',       label: 'Accounts',       icon: Building2 },
      { to: '/account-report', label: 'Account Report', icon: BarChart3 },
      { to: '/account-upload', label: 'Account Upload', icon: Upload },
    ],
  },
  {
    id: 'contact',
    label: 'Contact',
    icon: Users,
    children: [
      { to: '/contacts', label: 'All Contacts', icon: Users },
    ],
  },
  {
    id: 'lead',
    label: 'Lead',
    icon: TrendingUp,
    children: [
      { to: '/leads', label: 'All Leads', icon: TrendingUp },
    ],
  },
  {
    id: 'deal',
    label: 'Deal',
    icon: Handshake,
    children: [
      { to: '/deals', label: 'All Deals', icon: Handshake },
    ],
  },
];

/* ─── Bottom section (screenshot 2) ─── */
const bottomItems = [
  { to: '/profile',      label: 'Profile',      icon: UserCircle },
  { to: '/inbox',        label: 'Inbox',        icon: Inbox },
  { to: '/my-jobs',      label: 'My Jobs',      icon: Briefcase },
  { to: '/test-results', label: 'Test Results',  icon: ClipboardList },
];

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  const isChildActive = useCallback((menu) => {
    return menu.children.some(
      (c) => location.pathname === c.to || location.pathname.startsWith(c.to + '/')
    );
  }, [location.pathname]);

  const [openMenus, setOpenMenus] = useState(() => {
    const init = {};
    expandableMenus.forEach((m) => { init[m.id] = isChildActive(m); });
    return init;
  });

  // Auto-expand when navigating into a child
  useEffect(() => {
    expandableMenus.forEach((m) => {
      if (isChildActive(m)) {
        setOpenMenus((prev) => ({ ...prev, [m.id]: true }));
      }
    });
  }, [location.pathname, isChildActive]);

  // Close mobile drawer on route change
  useEffect(() => { onClose(); }, [location.pathname, isChildActive, onClose]);

  function toggle(id) {
    setOpenMenus((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  /* ── Link class helpers ── */
  const leafCls = (active) =>
    `flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      active
        ? 'bg-blue-600 text-white'
        : 'text-gray-700 hover:bg-gray-100'
    }`;

  const subCls = (active) =>
    `flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
      active
        ? 'bg-blue-600 text-white'
        : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'
    }`;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-x-0 top-14 bottom-0 z-30 bg-black/30 transition-opacity duration-200 lg:hidden
          ${isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`
          fixed top-14 left-0 z-50 h-[calc(100%-3.5rem)] w-56 bg-white border-r border-gray-200
          flex flex-col shadow-lg sidebar-transition
          lg:relative lg:top-0 lg:h-full lg:translate-x-0 lg:pointer-events-auto lg:shadow-none lg:z-auto
          ${isOpen ? 'translate-x-0 pointer-events-auto' : '-translate-x-full pointer-events-none'}
        `}
        id="app-navigation"
        aria-label="Main navigation"
      >
        {/* ── Brand ── */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 flex-shrink-0">
          <Link to="/" onClick={onClose} className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center">
              <Zap size={15} className="text-white" />
            </div>
            <div>
              <span className="text-sm font-bold text-gray-900 leading-tight block">Actify</span>
              <span className="text-[9px] font-semibold text-blue-600 uppercase tracking-widest block">Business</span>
            </div>
          </Link>
          <button
            onClick={onClose}
            className="lg:hidden p-1 rounded text-gray-400 hover:text-gray-700 hover:bg-gray-100"
            aria-label="Close menu"
          >
            <X size={16} />
          </button>
        </div>

        {/* ── Nav ── */}
        <nav className="flex-1 overflow-y-auto py-2 px-2 space-y-0.5" role="navigation">

          {/* Dashboard */}
          <NavLink to="/" end onClick={onClose} className={({ isActive }) => leafCls(isActive)}>
            {({ isActive }) => (
              <>
                <LayoutDashboard size={16} className={isActive ? 'text-white' : 'text-gray-500'} />
                Dashboard
              </>
            )}
          </NavLink>

          {/* Expandable: Account, Contact, Lead, Deal */}
          {expandableMenus.map((menu) => {
            const expanded = openMenus[menu.id];
            const active   = isChildActive(menu);
            const Icon     = menu.icon;

            return (
              <div key={menu.id}>
                <button
                  type="button"
                  onClick={() => toggle(menu.id)}
                  aria-expanded={expanded}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors
                    ${active ? 'text-gray-900 bg-gray-50' : 'text-gray-700 hover:bg-gray-100'}`}
                >
                  <Icon size={16} className={active ? 'text-gray-700' : 'text-gray-500'} />
                  <span className="flex-1 text-left">{menu.label}</span>
                  {expanded
                    ? <ChevronDown size={14} className="text-gray-400" />
                    : <ChevronUp   size={14} className="text-gray-400" />
                  }
                </button>

                {/* Children */}
                <div
                  className={`overflow-hidden transition-all duration-200 ${
                    expanded ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="ml-5 mt-0.5 pl-2 border-l-2 border-gray-100 space-y-0.5 py-0.5">
                    {menu.children.map(({ to, label, icon: Sub }) => (
                      <NavLink key={to} to={to} onClick={onClose} className={({ isActive }) => subCls(isActive)}>
                        {({ isActive }) => (
                          <>
                            <Sub size={13} className={isActive ? 'text-white' : 'text-gray-400'} />
                            {label}
                          </>
                        )}
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Feedback */}
          <NavLink to="/feedback" onClick={onClose} className={({ isActive }) => leafCls(isActive)}>
            {({ isActive }) => (
              <>
                <MessageSquare size={16} className={isActive ? 'text-white' : 'text-gray-500'} />
                Feedback
              </>
            )}
          </NavLink>

          {/* Divider */}
          <div className="my-2 border-t border-gray-100" />

          {/* Profile, Inbox, My Jobs, Test Results */}
          {bottomItems.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} onClick={onClose} className={({ isActive }) => leafCls(isActive)}>
              {({ isActive }) => (
                <>
                  <Icon size={16} className={isActive ? 'text-white' : 'text-gray-500'} />
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* ── Footer: Deepu Maddheshiya ── */}
        <div className="px-3 py-3 border-t border-gray-100 flex-shrink-0">
          <div className="flex items-center gap-2.5 p-2 rounded-md">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              D
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-gray-800 truncate">Deepu Maddheshiya</p>
              <p className="text-[10px] text-gray-400 truncate">deepu@actify.io</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
