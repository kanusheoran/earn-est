import React from 'react';
import {
  LayoutDashboard,
  PlusCircle,
  Briefcase,
  Users,
  FolderKanban,
  Building2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PortalSidebarShell, SidebarNavGroup } from './PortalSidebarShell';

interface SidebarProps {
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  onCloseMobile?: () => void;
  isMobileDrawer?: boolean;
}

export const EnterpriseSidebar: React.FC<SidebarProps> = ({
  isCollapsed = false,
  onToggleCollapse = () => {},
  onCloseMobile,
  isMobileDrawer = false,
}) => {
  const { currentOrganization, applications, projects, opportunities, logout } = useApp();

  const myOpps = opportunities.filter(
    (o) =>
      o.organizationId === currentOrganization.id ||
      o.organizationName === currentOrganization.name
  );
  const myOppIds = new Set(myOpps.map((o) => o.id));
  const newApplicantsCount = applications.filter(
    (a) =>
      (myOppIds.has(a.opportunityId) || a.organizationName === currentOrganization.name) &&
      (a.status === 'Applied' || a.status === 'Under Review')
  ).length;
  const activeProjectsCount = projects.filter(
    (p) =>
      (p.organizationId === currentOrganization.id ||
        p.organizationName === currentOrganization.name) &&
      p.status === 'In Progress'
  ).length;

  const groups: SidebarNavGroup[] = [
    {
      heading: 'Hiring & Briefs',
      items: [
        {
          label: 'Partner Overview',
          description: 'Spend, escrow & active work',
          to: '/enterprise/dashboard',
          icon: LayoutDashboard,
        },
        {
          label: 'Post New Project',
          description: 'Create a student micro-role',
          to: '/enterprise/post-opportunity',
          icon: PlusCircle,
        },
        {
          label: 'My Role Postings',
          description: `${myOpps.length} published & pending roles`,
          to: '/enterprise/opportunities',
          icon: Briefcase,
        },
      ],
    },
    {
      heading: 'Talent & Stipends',
      items: [
        {
          label: 'Review Applicants',
          description: 'Shortlist & select students',
          to: '/enterprise/applicants',
          icon: Users,
          badge: newApplicantsCount > 0 ? newApplicantsCount : undefined,
          badgeTone: 'rose',
        },
        {
          label: 'Projects & Payouts',
          description: 'Milestones & escrow approval',
          to: '/enterprise/projects',
          icon: FolderKanban,
          badge: activeProjectsCount > 0 ? activeProjectsCount : undefined,
          badgeTone: 'emerald',
        },
        {
          label: 'Company Profile',
          description: 'Organization details & badge',
          to: '/enterprise/profile',
          icon: Building2,
        },
      ],
    },
  ];

  return (
    <PortalSidebarShell
      portalLabel="Enterprise"
      portalTheme="enterprise"
      homeTo="/enterprise/dashboard"
      groups={groups}
      isCollapsed={isCollapsed}
      onToggleCollapse={onToggleCollapse}
      onCloseMobile={onCloseMobile}
      isMobileDrawer={isMobileDrawer}
      account={{
        name: currentOrganization.name,
        subtitle: currentOrganization.industry,
        avatarUrl: currentOrganization.logo,
      }}
      onLogout={logout}
    />
  );
};
