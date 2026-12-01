import React, { useState, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { PanelLeftClose, PanelLeftOpen, LogOut, X } from 'lucide-react';

export interface SidebarNavItem {
  label: string;
  description?: string;
  to: string;
  icon: React.ElementType;
  badge?: string | number;
  badgeTone?: 'rose' | 'emerald' | 'amber' | 'purple';
}

export interface SidebarNavGroup {
  heading: string;
  items: SidebarNavItem[];
}

export interface PortalSidebarShellProps {
  portalLabel: string;
  portalTheme: 'student' | 'coordinator' | 'enterprise';
  homeTo: string;
  groups: SidebarNavGroup[];
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onCloseMobile?: () => void;
  isMobileDrawer?: boolean;
  headerWidget?: React.ReactNode;
  secondaryActions?: SidebarNavItem[];
  account: {
    name: string;
    subtitle: string;
    avatarUrl?: string;
    initials?: string;
  };
  onLogout: () => void;
}

interface TooltipState {
  label: string;
  description?: string;
  badge?: string | number;
  top: number;
  left: number;
}

export const PortalSidebarShell: React.FC<PortalSidebarShellProps> = ({
  portalLabel,
  portalTheme,
  homeTo,
  groups,
  isCollapsed,
  onToggleCollapse,
  onCloseMobile,
  isMobileDrawer = false,
  headerWidget,
  secondaryActions,
  account,
  onLogout,
}) => {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const asideRef = useRef<HTMLElement>(null);

  const effectiveCollapsed = isMobileDrawer ? false : isCollapsed;

  const themeAccents = {
    student: {
      topGlow: 'bg-[#FF3366]/15',
      bottomGlow: 'bg-purple-600/15',
      roleBadge: 'bg-[#FF3366]/15 text-rose-200 border-[#FF3366]/35',
      activeRow:
        'bg-gradient-to-r from-[#FF3366]/20 via-purple-500/15 to-transparent text-white border-[#FF3366]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]',
      activeBar: 'from-[#FF3366] to-purple-400 shadow-[0_0_10px_rgba(255,51,102,0.65)]',
      activeIcon: 'text-[#FF6B8E]',
    },
    coordinator: {
      topGlow: 'bg-purple-600/20',
      bottomGlow: 'bg-emerald-500/15',
      roleBadge: 'bg-purple-500/20 text-purple-200 border-purple-400/35',
      activeRow:
        'bg-gradient-to-r from-purple-500/25 via-indigo-500/15 to-transparent text-white border-purple-400/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]',
      activeBar: 'from-purple-400 to-[#FF3366] shadow-[0_0_10px_rgba(168,85,247,0.6)]',
      activeIcon: 'text-purple-300',
    },
    enterprise: {
      topGlow: 'bg-indigo-500/20',
      bottomGlow: 'bg-[#FF3366]/15',
      roleBadge: 'bg-sky-500/15 text-sky-200 border-sky-400/30',
      activeRow:
        'bg-gradient-to-r from-indigo-500/25 via-[#FF3366]/15 to-transparent text-white border-indigo-400/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]',
      activeBar: 'from-sky-400 to-purple-400 shadow-[0_0_10px_rgba(99,102,241,0.55)]',
      activeIcon: 'text-sky-300',
    },
  }[portalTheme];

  const badgeStyles: Record<NonNullable<SidebarNavItem['badgeTone']>, string> = {
    rose: 'bg-[#FF3366] text-white',
    emerald: 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30',
    amber: 'bg-amber-400/20 text-amber-200 border border-amber-400/30',
    purple: 'bg-purple-500/25 text-purple-200 border border-purple-400/35',
  };

  const showItemTooltip = (
    el: HTMLElement,
    item: Pick<SidebarNavItem, 'label' | 'description' | 'badge'>
  ) => {
    if (!effectiveCollapsed) return;
    const rect = el.getBoundingClientRect();
    setTooltip({
      label: item.label,
      description: item.description,
      badge: item.badge,
      top: rect.top + rect.height / 2,
      left: rect.right + 12,
    });
  };

  const clearTooltip = () => setTooltip(null);

  const handleRailBackgroundClick = (e: React.MouseEvent<HTMLElement>) => {
    if (!effectiveCollapsed || isMobileDrawer) return;
    const target = e.target as HTMLElement;
    if (!target.closest('a, button')) {
      onToggleCollapse();
    }
  };

  return (
    <>
      <aside
        ref={asideRef}
        onClick={handleRailBackgroundClick}
        aria-label={`${portalLabel} navigation`}
        className={`relative flex flex-col h-full min-h-screen select-none font-sans text-slate-200 bg-gradient-to-b from-[#0F172A] via-[#0B1120] to-[#130E24] border-r border-white/[0.08] overflow-hidden transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          effectiveCollapsed ? 'w-[76px] cursor-e-resize' : 'w-[264px]'
        }`}
      >
        {/* Subtle Ambient Glows */}
        <div
          className={`pointer-events-none absolute -top-16 -left-16 w-48 h-48 rounded-full blur-3xl ${themeAccents.topGlow}`}
          aria-hidden="true"
        />
        <div
          className={`pointer-events-none absolute -bottom-16 -right-12 w-48 h-48 rounded-full blur-3xl ${themeAccents.bottomGlow}`}
          aria-hidden="true"
        />

        {/* Brand & Collapse Header */}
        <div
          className={`relative z-10 flex items-center border-b border-white/[0.08] transition-all duration-300 ${
            effectiveCollapsed ? 'flex-col gap-2.5 px-3 py-4' : 'justify-between px-4 py-4'
          }`}
        >
          <Link
            to={homeTo}
            onClick={() => {
              clearTooltip();
              onCloseMobile?.();
            }}
            title="Go to Main Dashboard"
            aria-label="Earnest Main Dashboard"
            className="flex items-center gap-3 min-w-0 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3366]/70 rounded-xl"
            onMouseEnter={(e) =>
              showItemTooltip(e.currentTarget, {
                label: 'Earnest',
                description: 'Go to Main Dashboard',
              })
            }
            onMouseLeave={clearTooltip}
          >
            <div className="w-9 h-9 rounded-xl bg-white text-[#0B1120] flex items-center justify-center font-display font-extrabold text-base tracking-tighter shadow-sm group-hover:scale-105 transition-transform shrink-0">
              E<span className="text-[#FF3366]">.</span>
            </div>

            {!effectiveCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-display font-extrabold text-base text-white leading-tight tracking-tight truncate group-hover:text-rose-100 transition-colors">
                  Earnest
                </span>
                <span
                  className={`mt-0.5 w-fit text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${themeAccents.roleBadge}`}
                >
                  {portalLabel}
                </span>
              </div>
            )}
          </Link>

          {isMobileDrawer && onCloseMobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/[0.08] transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                clearTooltip();
                onToggleCollapse();
              }}
              aria-expanded={!effectiveCollapsed}
              aria-label={effectiveCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={effectiveCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.08] border border-transparent hover:border-white/[0.08] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3366]/70 shrink-0"
            >
              {effectiveCollapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>
          )}
        </div>

        {/* Optional Portal Header Widget (e.g. Monthly Hour Cap Meter) */}
        {headerWidget && (
          <div
            className={`relative z-10 border-b border-white/[0.07] transition-all duration-300 ${
              effectiveCollapsed ? 'px-2.5 py-2.5' : 'px-3.5 py-3'
            }`}
          >
            {headerWidget}
          </div>
        )}

        {/* Primary Grouped Navigation */}
        <nav
          className={`relative z-10 flex-1 overflow-y-auto overflow-x-hidden py-4 space-y-5 ${
            effectiveCollapsed ? 'px-2.5' : 'px-3'
          }`}
        >
          {groups.map((group, groupIdx) => (
            <div key={group.heading} className="space-y-1">
              {!effectiveCollapsed ? (
                <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400/75 whitespace-nowrap">
                  {group.heading}
                </p>
              ) : (
                groupIdx > 0 && <div className="mx-3 my-2 border-t border-white/[0.07]" />
              )}

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => {
                        clearTooltip();
                        onCloseMobile?.();
                      }}
                      onMouseEnter={(e) => showItemTooltip(e.currentTarget, item)}
                      onMouseLeave={clearTooltip}
                      onFocus={(e) => showItemTooltip(e.currentTarget, item)}
                      onBlur={clearTooltip}
                      className={({ isActive }) =>
                        `group relative flex items-center rounded-xl border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3366]/70 ${
                          effectiveCollapsed
                            ? 'justify-center p-2.5'
                            : 'justify-between gap-2.5 px-3 py-2.5'
                        } ${
                          isActive
                            ? themeAccents.activeRow
                            : 'border-transparent text-slate-300 hover:text-white hover:bg-white/[0.06]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {/* Active Accent Indicator Pill */}
                          {isActive && (
                            <span
                              className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-gradient-to-b ${themeAccents.activeBar}`}
                              aria-hidden="true"
                            />
                          )}

                          <div
                            className={`flex items-center min-w-0 ${
                              effectiveCollapsed ? 'justify-center' : 'gap-3'
                            }`}
                          >
                            <Icon
                              className={`w-[18px] h-[18px] shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                                isActive
                                  ? themeAccents.activeIcon
                                  : 'text-slate-400 group-hover:text-slate-100'
                              }`}
                            />
                            {!effectiveCollapsed && (
                              <span className="text-[13px] font-medium truncate whitespace-nowrap">
                                {item.label}
                              </span>
                            )}
                          </div>

                          {/* Expanded Badge */}
                          {!effectiveCollapsed && item.badge !== undefined && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                                badgeStyles[item.badgeTone || 'rose']
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}

                          {/* Collapsed Mini Notification Dot */}
                          {effectiveCollapsed && item.badge !== undefined && (
                            <span
                              className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF3366] ring-2 ring-[#0B1120]"
                              aria-hidden="true"
                            />
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Secondary Actions & Account Footer */}
        <div
          className={`relative z-10 border-t border-white/[0.08] bg-black/15 space-y-2 ${
            effectiveCollapsed ? 'p-2.5' : 'p-3'
          }`}
        >
          {secondaryActions && secondaryActions.length > 0 && (
            <div className="space-y-1 pb-1">
              {secondaryActions.map((action) => {
                const ActionIcon = action.icon;
                return (
                  <NavLink
                    key={action.to}
                    to={action.to}
                    onClick={() => {
                      clearTooltip();
                      onCloseMobile?.();
                    }}
                    onMouseEnter={(e) => showItemTooltip(e.currentTarget, action)}
                    onMouseLeave={clearTooltip}
                    onFocus={(e) => showItemTooltip(e.currentTarget, action)}
                    onBlur={clearTooltip}
                    className={({ isActive }) =>
                      `group relative flex items-center rounded-xl border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3366]/70 ${
                        effectiveCollapsed
                          ? 'justify-center p-2.5'
                          : 'gap-3 px-3 py-2'
                      } ${
                        isActive
                          ? themeAccents.activeRow
                          : 'border-transparent text-slate-300 hover:text-white hover:bg-white/[0.06]'
                      }`
                    }
                  >
                    <ActionIcon className="w-[17px] h-[17px] text-slate-400 group-hover:text-white shrink-0" />
                    {!effectiveCollapsed && (
                      <span className="text-xs font-medium truncate">{action.label}</span>
                    )}
                  </NavLink>
                );
              })}
            </div>
          )}

          {/* Account & Logout Row */}
          {effectiveCollapsed ? (
            <div className="flex flex-col items-center gap-2 pt-1">
              {account.avatarUrl ? (
                <img
                  src={account.avatarUrl}
                  alt={account.name}
                  onMouseEnter={(e) =>
                    showItemTooltip(e.currentTarget, {
                      label: account.name,
                      description: account.subtitle,
                    })
                  }
                  onMouseLeave={clearTooltip}
                  className="w-8 h-8 rounded-full object-cover border border-white/20"
                />
              ) : (
                <div
                  onMouseEnter={(e) =>
                    showItemTooltip(e.currentTarget, {
                      label: account.name,
                      description: account.subtitle,
                    })
                  }
                  onMouseLeave={clearTooltip}
                  className="w-8 h-8 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-white flex items-center justify-center"
                >
                  {account.initials || account.name.charAt(0)}
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  clearTooltip();
                  onLogout();
                }}
                onMouseEnter={(e) =>
                  showItemTooltip(e.currentTarget, { label: 'Sign Out' })
                }
                onMouseLeave={clearTooltip}
                onFocus={(e) =>
                  showItemTooltip(e.currentTarget, { label: 'Sign Out' })
                }
                onBlur={clearTooltip}
                aria-label="Sign Out"
                className="w-10 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-300 hover:bg-rose-500/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3366]/70"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08]">
              <div className="flex items-center gap-2.5 min-w-0">
                {account.avatarUrl ? (
                  <img
                    src={account.avatarUrl}
                    alt={account.name}
                    className="w-8 h-8 rounded-full object-cover shrink-0 border border-white/20"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-purple-500/25 border border-purple-400/30 text-xs font-bold text-white flex items-center justify-center shrink-0">
                    {account.initials || account.name.charAt(0)}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{account.name}</p>
                  <p className="text-[11px] text-slate-400 truncate">{account.subtitle}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onLogout}
                title="Sign Out"
                aria-label="Sign Out"
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-300 hover:bg-rose-500/15 transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3366]/70"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Unclipped Floating Tooltip for Collapsed Rail */}
      {effectiveCollapsed && tooltip && (
        <div
          role="tooltip"
          style={{ top: tooltip.top, left: tooltip.left }}
          className="fixed -translate-y-1/2 z-[70] pointer-events-none animate-in fade-in duration-150"
        >
          <div className="px-3 py-2 rounded-xl bg-[#0F172A] text-white border border-white/15 shadow-xl max-w-[220px]">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold whitespace-nowrap">{tooltip.label}</span>
              {tooltip.badge !== undefined && (
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FF3366] text-white">
                  {tooltip.badge}
                </span>
              )}
            </div>
            {tooltip.description && (
              <p className="text-[10px] text-slate-300 mt-0.5 leading-snug">
                {tooltip.description}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
};
