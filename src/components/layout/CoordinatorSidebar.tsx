import React from 'react';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  FileCheck2,
  BadgeIndianRupee,
  ShieldAlert,
  BarChart3,
  Award,
  SlidersHorizontal,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PortalSidebarShell, SidebarNavGroup, SidebarNavItem } from './PortalSidebarShell';

interface SidebarProps {
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  onCloseMobile?: () => void;
  isMobileDrawer?: boolean;
}

export const CoordinatorSidebar: React.FC<SidebarProps> = ({
  isCollapsed = false,
  onToggleCollapse = () => {},
  onCloseMobile,
  isMobileDrawer = false,
}) => {
  const { earnings, complianceAlerts, logout, opportunities, allStudents } = useApp();

  const pendingEarningsCount = earnings.filter(
    (e) => e.verificationStatus === 'Submitted for Verification'
  ).length;
  const unresolvedComplianceCount = complianceAlerts.filter((c) => !c.isResolved).length;
  const pendingOppCount = opportunities.filter((o) => o.status === 'Pending Approval').length;

  const groups: SidebarNavGroup[] = [
    {
      heading: 'Overview',
      items: [
        {
          label: 'Programme Overview',
          description: 'Live campus earnings & queue',
          to: '/coordinator/dashboard',
          icon: LayoutDashboard,
        },
        {
          label: 'Student Directory',
          description: `${allStudents.length} students · CGPA & hours`,
          to: '/coordinator/students',
          icon: Users,
        },
      ],
    },
    {
      heading: 'Vetting & Safeguards',
      items: [
        {
          label: 'Approve Role Postings',
          description: 'Vet enterprise micro-projects',
          to: '/coordinator/opportunities',
          icon: Briefcase,
          badge: pendingOppCount > 0 ? pendingOppCount : undefined,
          badgeTone: 'amber',
        },
        {
          label: 'Student Applications',
          description: 'Monitor hiring & eligibility',
          to: '/coordinator/applications',
          icon: FileCheck2,
        },
        {
          label: 'Safeguard Alerts',
          description: '20h cap & 7.0 CGPA holds',
          to: '/coordinator/compliance',
          icon: ShieldAlert,
          badge: unresolvedComplianceCount > 0 ? unresolvedComplianceCount : undefined,
          badgeTone: 'rose',
        },
      ],
    },
    {
      heading: 'Earnings & Policy',
      items: [
        {
          label: 'Verify Student Earnings',
          description: 'Audit receipts & release UPI',
          to: '/coordinator/earnings',
          icon: BadgeIndianRupee,
          badge: pendingEarningsCount > 0 ? pendingEarningsCount : undefined,
          badgeTone: 'purple',
        },
        {
          label: 'Analytics & Reports',
          description: 'Faculty trends & CSV export',
          to: '/coordinator/reports',
          icon: BarChart3,
        },
        {
          label: 'Training & Tiers',
          description: 'Bronze to Platinum criteria',
          to: '/coordinator/training-tiers',
          icon: Award,
        },
      ],
    },
  ];

  const secondaryActions: SidebarNavItem[] = [
    {
      label: 'Safeguard Rules',
      description: 'Hour caps & CGPA cutoffs',
      to: '/coordinator/settings',
      icon: SlidersHorizontal,
    },
  ];

  return (
    <PortalSidebarShell
      portalLabel="Coordinator"
      portalTheme="coordinator"
      homeTo="/coordinator/dashboard"
      groups={groups}
      isCollapsed={isCollapsed}
      onToggleCollapse={onToggleCollapse}
      onCloseMobile={onCloseMobile}
      isMobileDrawer={isMobileDrawer}
      secondaryActions={secondaryActions}
      account={{
        name: 'Dr. Ananya Bhatt',
        subtitle: 'Academic Safeguard Officer',
        initials: 'AB',
      }}
      onLogout={logout}
    />
  );
};
