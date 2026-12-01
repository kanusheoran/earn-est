import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Users,
  FolderKanban,
  PlusCircle,
  ArrowRight,
  IndianRupee,
  CheckCircle2,
  Clock,
  Lock,
  Building2,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../../components/common/StatCard';
import { StatusBadge } from '../../components/common/StatusBadge';

export const EnterpriseDashboard: React.FC = () => {
  const { currentOrganization, opportunities, applications, projects, earnings } = useApp();
  const [scope, setScope] = useState<'org' | 'all'>('org');

  const myOpps = opportunities.filter(
    (o) => o.organizationId === currentOrganization.id || o.organizationName === currentOrganization.name
  );
  const myOppIds = new Set(myOpps.map((o) => o.id));
  const myApplicants = applications.filter(
    (a) => myOppIds.has(a.opportunityId) || a.organizationName === currentOrganization.name
  );
  const myProjects = projects.filter(
    (p) => p.organizationId === currentOrganization.id || p.organizationName === currentOrganization.name
  );

  const activeOpps = myOpps.filter((o) => o.status === 'Published');
  const newApplicants = myApplicants.filter(
    (a) => a.status === 'Applied' || a.status === 'Under Review'
  );
  const activeProjects = myProjects.filter((p) => p.status === 'In Progress');

  // Earnings & escrow scope (Organization vs Full Campus Platform)
  const scopedEarnings = useMemo(() => {
    return scope === 'all'
      ? earnings
      : earnings.filter((e) => e.organizationName === currentOrganization.name);
  }, [earnings, scope, currentOrganization.name]);

  const scopedProjects = useMemo(() => {
    return scope === 'all' ? projects : myProjects;
  }, [projects, myProjects, scope]);

  const verifiedPaid = scopedEarnings
    .filter((e) => e.verificationStatus === 'Verified')
    .reduce((sum, e) => sum + e.amount, 0);

  const pendingAudit = scopedEarnings
    .filter((e) => e.verificationStatus === 'Submitted for Verification')
    .reduce((sum, e) => sum + e.amount, 0);

  const activeEscrow = scopedProjects
    .filter((p) => p.status === 'In Progress')
    .reduce((sum, p) => sum + p.paymentAmount, 0);

  const totalStipendVolume = verifiedPaid + pendingAudit + activeEscrow;

  // Monthly talent spend trend
  const spendChartData = useMemo(() => {
    if (scope === 'org') {
      return [
        { month: 'Sep', disbursed: 0, escrow: 0 },
        { month: 'Oct', disbursed: verifiedPaid, escrow: 0 },
        { month: 'Nov', disbursed: pendingAudit, escrow: activeEscrow },
      ];
    }
    return [
      { month: 'Sep', disbursed: 6400, escrow: 0 },
      { month: 'Oct', disbursed: verifiedPaid, escrow: 0 },
      { month: 'Nov', disbursed: pendingAudit, escrow: activeEscrow },
    ];
  }, [scope, verifiedPaid, pendingAudit, activeEscrow]);

  return (
    <div className="space-y-7 max-w-6xl mx-auto animate-in fade-in duration-300 font-sans">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-200/80">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-[#0F172A]">
              {currentOrganization.name}
            </h1>
            <span className="text-[#FF3366] text-xl font-bold hidden sm:inline">✦</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Enterprise Talent Portal · {currentOrganization.industry}
          </p>
        </div>

        <Link
          to="/enterprise/post-opportunity"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF3366] hover:bg-[#E62E5C] text-white font-bold text-xs shadow-sm transition-colors shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Post New Project</span>
        </Link>
      </div>

      {/* 4 Top Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Stipend Volume"
          value={`₹${totalStipendVolume.toLocaleString('en-IN')}`}
          subtitle={scope === 'org' ? 'Org payouts & escrow' : 'All campus partners'}
          icon={IndianRupee}
          iconBgColor="bg-sage-200"
          iconColor="text-forest-700"
        />

        <StatCard
          title="Active Opportunities"
          value={activeOpps.length}
          subtitle="Live student roles"
          icon={Briefcase}
          iconBgColor="bg-peach-100"
          iconColor="text-charcoal-900"
        />

        <StatCard
          title="New Applicants"
          value={newApplicants.length}
          subtitle="Awaiting review"
          icon={Users}
          iconBgColor="bg-lavender-100"
          iconColor="text-plum-700"
        />

        <StatCard
          title="Active Projects"
          value={activeProjects.length}
          subtitle={`₹${myProjects
            .filter((p) => p.status === 'In Progress')
            .reduce((s, p) => s + p.paymentAmount, 0)
            .toLocaleString('en-IN')} in escrow`}
          icon={FolderKanban}
          iconBgColor="bg-ivory-200"
          iconColor="text-charcoal-800"
        />
      </div>

      {/* COMPLETE ENTERPRISE & CAMPUS EARNINGS DASHBOARD */}
      <section className="card-subtle rounded-3xl p-5 sm:p-6 bg-white border border-lavender-200/90 space-y-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-ivory-200">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-plum-700">
              Stipend & Escrow Overview
            </span>
            <h2 className="text-lg sm:text-xl font-display font-bold text-charcoal-900 mt-0.5">
              Student Earnings & Stipend Disbursements
            </h2>
            <p className="text-xs text-mutedGray">
              Track verified student payouts, coordinator-audited releases, and active milestone escrow commitments.
            </p>
          </div>

          {/* Scope Toggle */}
          <div className="inline-flex items-center p-1 rounded-xl bg-ivory-100 border border-ivory-200 text-xs self-start sm:self-auto">
            <button
              onClick={() => setScope('org')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                scope === 'org'
                  ? 'bg-white text-charcoal-900 shadow-2xs'
                  : 'text-mutedGray hover:text-charcoal-900'
              }`}
            >
              {currentOrganization.name}
            </button>
            <button
              onClick={() => setScope('all')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                scope === 'all'
                  ? 'bg-white text-charcoal-900 shadow-2xs'
                  : 'text-mutedGray hover:text-charcoal-900'
              }`}
            >
              All Campus Partners
            </button>
          </div>
        </div>

        {/* Financial KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-sage-50/80 border border-sage-200 space-y-1">
            <div className="flex items-center justify-between text-forest-700 font-bold text-[11px] uppercase tracking-wider">
              <span>Verified Stipends Paid</span>
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div className="text-2xl font-display font-extrabold text-charcoal-900 tabular-nums">
              ₹{verifiedPaid.toLocaleString('en-IN')}
            </div>
            <p className="text-[11px] text-mutedGray">Cleared by university coordinator</p>
          </div>

          <div className="p-4 rounded-2xl bg-peach-50/80 border border-peach-200 space-y-1">
            <div className="flex items-center justify-between text-terracotta-700 font-bold text-[11px] uppercase tracking-wider">
              <span>Pending Coordinator Audit</span>
              <Clock className="w-4 h-4" />
            </div>
            <div className="text-2xl font-display font-extrabold text-charcoal-900 tabular-nums">
              ₹{pendingAudit.toLocaleString('en-IN')}
            </div>
            <p className="text-[11px] text-mutedGray">Receipts submitted for final sign-off</p>
          </div>

          <div className="p-4 rounded-2xl bg-lavender-50/80 border border-lavender-200 space-y-1">
            <div className="flex items-center justify-between text-plum-700 font-bold text-[11px] uppercase tracking-wider">
              <span>Committed Project Escrow</span>
              <Lock className="w-4 h-4" />
            </div>
            <div className="text-2xl font-display font-extrabold text-charcoal-900 tabular-nums">
              ₹{activeEscrow.toLocaleString('en-IN')}
            </div>
            <p className="text-[11px] text-mutedGray">Reserved for in-progress milestones</p>
          </div>
        </div>

        {/* Chart + Payout Ledger Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Spend Chart */}
          <div className="lg:col-span-5 p-4 rounded-2xl bg-ivory-50/60 border border-ivory-200 space-y-3 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-display font-bold text-charcoal-900">
                Monthly Stipend & Escrow Velocity
              </h3>
              <p className="text-[11px] text-mutedGray">
                Disbursed payouts vs active milestone escrow (₹)
              </p>
            </div>

            <div className="h-52 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={spendChartData} margin={{ top: 5, right: 10, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="month" stroke="#475569" fontSize={11} tickLine={false} />
                  <YAxis
                    stroke="#475569"
                    fontSize={11}
                    tickLine={false}
                    tickFormatter={(val) => `₹${Math.round(val / 1000)}k`}
                  />
                  <Tooltip
                    formatter={(value: unknown, name: unknown) => [
                      `₹${Number(value).toLocaleString('en-IN')}`,
                      String(name),
                    ]}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '14px',
                      border: '1px solid #FECDD6',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Bar
                    dataKey="disbursed"
                    name="Disbursed / Audit"
                    fill="#059669"
                    radius={[6, 6, 0, 0]}
                    barSize={24}
                  />
                  <Bar
                    dataKey="escrow"
                    name="Active Escrow"
                    fill="#FF3366"
                    radius={[6, 6, 0, 0]}
                    barSize={24}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Earnings & Escrow Ledger Table */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-display font-bold text-charcoal-900 flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-plum-600" />
                <span>Student Earnings & Payout Ledger</span>
              </h3>
              <Link
                to="/enterprise/projects"
                className="text-xs font-semibold text-plum-600 hover:underline"
              >
                Manage Milestones →
              </Link>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-ivory-200 flex-1">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-ivory-200 text-mutedGray text-[10px] uppercase tracking-wider bg-ivory-50/90">
                    <th className="py-2.5 px-3.5">Student</th>
                    <th className="py-2.5 px-3.5">Deliverable</th>
                    <th className="py-2.5 px-3.5">Hours</th>
                    <th className="py-2.5 px-3.5">Stipend</th>
                    <th className="py-2.5 px-3.5 text-right">Audit Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ivory-200 bg-white">
                  {scopedEarnings.length > 0 ? (
                    scopedEarnings.map((rec) => (
                      <tr key={rec.id} className="hover:bg-ivory-50/50 transition-colors">
                        <td className="py-3 px-3.5 font-bold text-charcoal-900 whitespace-nowrap">
                          {rec.studentName}
                        </td>
                        <td className="py-3 px-3.5">
                          <div className="font-medium text-charcoal-900 line-clamp-1">
                            {rec.projectTitle}
                          </div>
                          <div className="text-[10px] text-mutedGray">{rec.organizationName}</div>
                        </td>
                        <td className="py-3 px-3.5 text-charcoal-800 whitespace-nowrap">
                          {rec.hoursWorked}h
                        </td>
                        <td className="py-3 px-3.5 font-display font-bold text-forest-700 tabular-nums whitespace-nowrap">
                          ₹{rec.amount.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3 px-3.5 text-right whitespace-nowrap">
                          <StatusBadge status={rec.verificationStatus} size="sm" />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-mutedGray">
                        No stipend disbursements recorded for this organization yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Two Column Layout: Recent Applicants & Active Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Recent Applicants */}
        <div className="lg:col-span-7 rounded-3xl p-5 bg-white border border-lavender-200/90 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-ivory-200">
            <div>
              <h3 className="font-display font-bold text-base text-charcoal-900">
                Recent Applicants
              </h3>
              <p className="text-xs text-mutedGray">Candidates awaiting review</p>
            </div>
            <Link to="/enterprise/applicants" className="text-xs font-medium text-plum-600 hover:underline">
              View all ({myApplicants.length}) →
            </Link>
          </div>

          {myApplicants.length > 0 ? (
            <div className="space-y-3">
              {myApplicants.slice(0, 3).map((app) => (
                <div
                  key={app.id}
                  className="p-3.5 rounded-xl bg-ivory-50/70 border border-ivory-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-charcoal-900">{app.studentName}</span>
                      <StatusBadge status={app.status} size="sm" />
                    </div>
                    <p className="text-[11px] text-mutedGray mt-0.5">
                      Applied for <span className="font-semibold text-charcoal-800">{app.opportunityTitle}</span>
                    </p>
                  </div>

                  <Link
                    to="/enterprise/applicants"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-plum-600 hover:text-plum-700 shrink-0"
                  >
                    <span>Review</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-mutedGray py-6 text-center">No applicants yet for your postings.</p>
          )}
        </div>

        {/* Right: Active Projects Progress */}
        <div className="lg:col-span-5 rounded-3xl p-5 bg-white border border-lavender-200/90 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-ivory-200">
            <div>
              <h3 className="font-display font-bold text-base text-charcoal-900">
                Active Projects
              </h3>
              <p className="text-xs text-mutedGray">Milestone tracking</p>
            </div>
            <Link to="/enterprise/projects" className="text-xs font-medium text-plum-600 hover:underline">
              View all →
            </Link>
          </div>

          {activeProjects.length > 0 ? (
            <div className="space-y-3">
              {activeProjects.slice(0, 3).map((p) => (
                <div
                  key={p.id}
                  className="p-3.5 rounded-xl bg-ivory-50/70 border border-ivory-200 space-y-2"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-xs text-charcoal-900">{p.title}</h4>
                      <p className="text-[11px] text-mutedGray">{p.studentName}</p>
                    </div>
                    <span className="text-xs font-bold text-charcoal-900 tabular-nums">
                      {p.completionPercentage}%
                    </span>
                  </div>

                  <div className="w-full bg-white h-1.5 rounded-full overflow-hidden border border-lavender-200">
                    <div
                      className="bg-plum-500 h-full rounded-full transition-all"
                      style={{ width: `${p.completionPercentage}%` }}
                    />
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-mutedGray pt-0.5">
                    <span>Due {p.deadline}</span>
                    <span className="font-semibold text-forest-700 tabular-nums">
                      ₹{p.paymentAmount.toLocaleString('en-IN')} Stipend
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-mutedGray py-6 text-center">No active projects currently underway.</p>
          )}
        </div>
      </div>
    </div>
  );
};
