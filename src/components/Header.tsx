import { ActiveGroupSession, AppRoute } from '../types/game';

interface HeaderProps {
  route: AppRoute;
  activeGroup: ActiveGroupSession | null;
  onNavigate: (route: AppRoute) => void;
  onStartOrSwitch: () => void;
}

export function Header({ route, activeGroup, onNavigate, onStartOrSwitch }: HeaderProps) {
  const navItems: { id: AppRoute; label: string }[] = [
    { id: 'home', label: 'الرئيسية' },
    { id: 'map', label: 'خريطة المراحل' },
    { id: 'leaderboard', label: 'لوحة الصدارة' },
    { id: 'teacher', label: 'بوابة المعلمة' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          onClick={() => onNavigate('home')}
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-[#0F766E] transition-colors cursor-pointer"
        >
          رحلة المهارات الرقمية
        </button>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {navItems.map((item) => {
            const isActive =
              route === item.id || (route === 'stage' && item.id === 'map');
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#0F766E] font-bold'
                    : 'hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-[-18px] right-0 left-0 h-[2px] bg-[#0F766E] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          {activeGroup ? (
            <button
              onClick={onStartOrSwitch}
              className="px-4 py-2 rounded-lg bg-[#0F766E] text-white text-xs sm:text-sm font-medium hover:bg-[#0D625B] transition-colors whitespace-nowrap shrink-0 max-w-[190px] truncate cursor-pointer"
              title={`${activeGroup.groupName} · ${activeGroup.className}`}
            >
              {activeGroup.groupName}
            </button>
          ) : (
            <button
              onClick={onStartOrSwitch}
              className="px-4 py-2 rounded-lg bg-[#0F766E] text-white text-xs sm:text-sm font-medium hover:bg-[#0D625B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              ابدأ التحدي
            </button>
          )}
        </div>
      </div>

      {/* Compact mobile nav bar under header (stays well under 15% mobile height) */}
      <nav
        aria-label="تنقل الجوال"
        className="flex md:hidden items-center justify-around border-t border-slate-100 px-2 h-10 bg-white text-xs font-medium text-slate-600 overflow-x-auto"
      >
        {navItems.map((item) => {
          const isActive = route === item.id || (route === 'stage' && item.id === 'map');
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`px-2 py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive ? 'text-[#0F766E] font-bold' : 'text-slate-600'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
