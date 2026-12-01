import React from 'react';
import {
  LayoutDashboard,
  Compass,
  FileText,
  Briefcase,
  Wallet,
  Award,
  Bell,
  User,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PortalSidebarShell, SidebarNavGroup } from './PortalSidebarShell';

interface SidebarProps {
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  onCloseMobile?: () => void;
  isMobileDrawer?: boolean;
}

export const StudentSidebar: React.FC<SidebarProps> = ({
  isCollapsed = false,
  onToggleCollapse = () => {},
  onCloseMobile,
  isMobileDrawer = false,
}) => {
  const {
    currentStudent,
    applications,
    projects,
    earnings,
    notifications,
    programmeSettings,
    logout,
  } = useApp();

  const myPendingApps = applications.filter(
    (a) =>
      a.studentId === currentStudent.id &&
      (a.status === 'Applied' || a.status === 'Under Review' || a.status === 'Shortlisted')
  ).length;
  const myActiveProjects = projects.filter(
    (p) => p.studentId === currentStudent.id && p.status === 'In Progress'
  ).length;
  const myPendingEarnings = earnings.filter(
    (e) => e.studentId === currentStudent.id && e.verificationStatus === 'Submitted for Verification'
  ).length;
  const unreadNotifications = notifications.filter((n) => !n.isRead).length;

  const hourCap = programmeSettings.monthlyHourCap || 20;
  const hourPct = Math.min(100, Math.round((currentStudent.monthlyHoursWorked / hourCap) * 100));
  const effectiveCollapsed = isMobileDrawer ? false : isCollapsed;

  const groups: SidebarNavGroup[] = [
    {
      heading: 'Workspace',
      items: [
        {
          label: 'Dashboard Home',
          description: 'Academic status & hour cap',
          to: '/student/dashboard',
          icon: LayoutDashboard,
        },
        {
          label: 'Find Opportunities',
          description: 'Browse verified campus roles',
          to: '/student/opportunities',
          icon: Compass,
        },
        {
          label: 'My Applications',
          description: 'Review & shortlist progress',
          to: '/student/applications',
          icon: FileText,
          badge: myPendingApps > 0 ? myPendingApps : undefined,
          badgeTone: 'rose',
        },
      ],
    },
    {
      heading: 'Work & Stipends',
      items: [
        {
          label: 'Active Projects',
          description: 'Log work hours & milestones',
          to: '/student/projects',
          icon: Briefcase,
          badge: myActiveProjects > 0 ? myActiveProjects : undefined,
          badgeTone: 'emerald',
        },
        {
          label: 'Earnings & Payouts',
          description: 'Verified stipends & receipts',
          to: '/student/earnings',
          icon: Wallet,
          badge: myPendingEarnings > 0 ? myPendingEarnings : undefined,
          badgeTone: 'amber',
        },
        {
          label: 'Skill Certifications',
          description: 'Unlock higher project tiers',
          to: '/student/training',
          icon: Award,
        },
      ],
    },
    {
      heading: 'Account',
      items: [
        {
          label: 'Alerts & Updates',
          description: 'Safeguard & offer notices',
          to: '/student/notifications',
          icon: Bell,
          badge: unreadNotifications > 0 ? unreadNotifications : undefined,
          badgeTone: 'purple',
        },
        {
          label: 'Academic Profile',
          description: 'CGPA, skills & resume',
          to: '/student/profile',
          icon: User,
        },
      ],
    },
  ];

  const barColor =
    hourPct >= 100
      ? 'bg-rose-500'
      : hourPct >= 75
      ? 'bg-amber-400'
      : 'bg-gradient-to-r from-emerald-400 to-[#FF3366]';

  const headerWidget = effectiveCollapsed ? (
    <div
      title={`Monthly Hour Cap: ${currentStudent.monthlyHoursWorked}/${hourCap}h (${hourPct}%)`}
      className="flex flex-col items-center gap-1 py-1"
    >
      <span className="font-mono text-[10px] font-bold text-emerald-300 tabular-nums">
        {currentStudent.monthlyHoursWorked}h
      </span>
      <div className="w-8 h-1 rounded-full bg-white/10 overflow-hidden">
        <div className={`h-full rounded-full ${barColor}`} style={{ width: `${hourPct}%` }} />
      </div>
    </div>
  ) : (
    <div className="p-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] space-y-1.5">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-medium text-slate-200 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>Monthly Cap</span>
        </span>
        <span className="font-mono font-bold text-emerald-300 tabular-nums">
          {currentStudent.monthlyHoursWorked}/{hourCap}h
        </span>
      </div>
      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${barColor}`}
          style={{ width: `${hourPct}%` }}
        />
      </div>
    </div>
  );

  return (
    <PortalSidebarShell
      portalLabel="Student"
      portalTheme="student"
      homeTo="/student/dashboard"
      groups={groups}
      isCollapsed={isCollapsed}
      onToggleCollapse={onToggleCollapse}
      onCloseMobile={onCloseMobile}
      isMobileDrawer={isMobileDrawer}
      headerWidget={headerWidget}
      account={{
        name: currentStudent.name,
        subtitle: `CGPA ${currentStudent.cgpa.toFixed(1)} · ${currentStudent.tier}`,
        avatarUrl:
          currentStudent.avatarUrl ||
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      }}
      onLogout={logout}
    />
  );
};
