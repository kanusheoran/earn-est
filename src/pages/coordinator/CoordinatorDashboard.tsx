import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Briefcase,
  IndianRupee,
  Clock,
  AlertTriangle,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Search,
  Building2,
  XCircle,
  Lock,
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
import { VerificationModal } from '../../components/features/VerificationModal';
import { EarningsRecord } from '../../types';

export const CoordinatorDashboard: React.FC = () => {
  const { allStudents, projects, earnings, complianceAlerts } = useApp();

  const [ledgerFilter, setLedgerFilter] = useState<'All' | 'Submitted for Verification' | 'Verified' | 'Rejected'>('All');
  const [ledgerQuery, setLedgerQuery] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<EarningsRecord | null>(null);

  // Core KPI metrics
  const activeStudents = allStudents.filter(
    (s) => s.monthlyHoursWorked > 0 || s.activeProjectsCount > 0
  ).length;
  const activeProjects = projects.filter((p) => p.status === 'In Progress').length;

  const verifiedList = earnings.filter((e) => e.verificationStatus === 'Verified');
  const pendingList = earnings.filter((e) => e.verificationStatus === 'Submitted for Verification');
  const rejectedList = earnings.filter((e) => e.verificationStatus === 'Rejected');

  const verifiedEarnings = verifiedList.reduce((sum, e) => sum + e.amount, 0);
  const pendingEarnings = pendingList.reduce((sum, e) => sum + e.amount, 0);
  const rejectedEarnings = rejectedList.reduce((sum, e) => sum + e.amount, 0);
  const activeEscrow = projects
    .filter((p) => p.status === 'In Progress')
    .reduce((sum, p) => sum + p.paymentAmount, 0);

  const totalCampusVolume = verifiedEarnings + pendingEarnings + activeEscrow;

  // Monthly earnings breakdown chart data (historical baseline + live Nov figures)
  const monthlyData = [
    { month: 'Aug', verified: 48000, pending: 0 },
    { month: 'Sep', verified: 72000, pending: 6400 },
    { month: 'Oct', verified: 96000 + verifiedEarnings, pending: 0 },
    { month: 'Nov', verified: verifiedEarnings, pending: pendingEarnings },
  ];

  // Partner-wise earnings aggregation
  const partnerBreakdown = useMemo(() => {
    const map = new Map<string, { name: string; verified: number; pending: number; escrow: number; count: number }>();
    earnings.forEach((e) => {
      const entry = map.get(e.organizationName) || {
        name: e.organizationName,
        verified: 0,
        pending: 0,
        escrow: 0,
        count: 0,
      };
      if (e.verificationStatus === 'Verified') entry.verified += e.amount;
      if (e.verificationStatus === 'Submitted for Verification') entry.pending += e.amount;
      entry.count += 1;
      map.set(e.organizationName, entry);
    });
    projects
      .filter((p) => p.status === 'In Progress')
      .forEach((p) => {
        const entry = map.get(p.organizationName) || {
          name: p.organizationName,
          verified: 0,
          pending: 0,
          escrow: 0,
          count: 0,
        };
        entry.escrow += p.paymentAmount;
        map.set(p.organizationName, entry);
      });

    return Array.from(map.values()).sort(
      (a, b) => b.verified + b.pending + b.escrow - (a.verified + a.pending + a.escrow)
    );
  }, [earnings, projects]);

  const maxPartnerTotal = Math.max(
    1,
    ...partnerBreakdown.map((p) => p.verified + p.pending + p.escrow)
  );

  // Filtered ledger rows
  const filteredEarnings = useMemo(() => {
    return earnings.filter((item) => {
      if (ledgerFilter !== 'All' && item.verificationStatus !== ledgerFilter) return false;
      if (ledgerQuery.trim()) {
        const q = ledgerQuery.toLowerCase();
        return (
          item.studentName.toLowerCase().includes(q) ||
          item.organizationName.toLowerCase().includes(q) ||
          item.projectTitle.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [earnings, ledgerFilter, ledgerQuery]);

  // Safeguard alerts
  const unresolvedAlerts = complianceAlerts.filter((c) => !c.isResolved).slice(0, 4);

  return (
    <div className="space-y-7 max-w-6xl mx-auto animate-in fade-in duration-200 font-sans">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-purple-100">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-[#0F172A]">
              Coordinator Programme Desk
            </h1>
            <span className="text-[#FF3366] text-xl font-bold hidden sm:inline">✦</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Campus-wide overview of student earnings, escrow disbursements, payout audits, and academic safeguards.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>20h Monthly Cap Enforced</span>
          </span>
        </div>
      </div>

      {/* 2. Top 4 Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Campus Volume"
          value={`₹${totalCampusVolume.toLocaleString('en-IN')}`}
          subtitle="Verified, pending & escrow"
          icon={IndianRupee}
          iconBgColor="bg-sage-200"
          iconColor="text-forest-700"
        />

        <StatCard
          title="Pending Payout Audits"
          value={pendingList.length}
          subtitle={`₹${pendingEarnings.toLocaleString('en-IN')} awaiting sign-off`}
          icon={Clock}
          iconBgColor="bg-peach-100"
          iconColor="text-terracotta-600"
        />

        <StatCard
          title="Active Students"
          value={activeStudents}
          subtitle={`of ${allStudents.length} registered`}
          icon={Users}
          iconBgColor="bg-lavender-100"
          iconColor="text-plum-700"
        />

        <StatCard
          title="Active Projects"
          value={activeProjects}
          subtitle={`₹${activeEscrow.toLocaleString('en-IN')} in escrow`}
          icon={Briefcase}
          iconBgColor="bg-ivory-200"
          iconColor="text-charcoal-800"
        />
      </div>

      {/* 3. ENTIRE CAMPUS EARNINGS & DISBURSEMENT DASHBOARD */}
      <section className="card-subtle rounded-3xl p-5 sm:p-6 bg-white border border-lavender-200/90 space-y-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-ivory-200">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-forest-700">
              Campus Financial Telemetry
            </span>
            <h2 className="text-lg sm:text-xl font-display font-bold text-charcoal-900 mt-0.5">
              Campus-Wide Earnings & Escrow Dashboard
            </h2>
            <p className="text-xs text-mutedGray">
              Complete breakdown of verified student stipends, pending faculty audits, and active enterprise escrow.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/coordinator/earnings"
              className="px-3.5 py-2 rounded-xl bg-ivory-100 hover:bg-lavender-100 text-charcoal-900 font-semibold text-xs transition-colors"
            >
              Dedicated Audit Queue →
            </Link>
            <Link
              to="/coordinator/reports"
              className="px-3.5 py-2 rounded-xl bg-forest-600 hover:bg-forest-700 text-white font-semibold text-xs transition-colors"
            >
              Export Reports →
            </Link>
          </div>
        </div>

        {/* 4 Financial Breakdown Sub-Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-4 rounded-2xl bg-sage-50/80 border border-sage-200 space-y-1">
            <div className="flex items-center justify-between text-forest-700 font-bold text-[11px] uppercase tracking-wider">
              <span>Verified & Paid</span>
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div className="text-xl font-display font-extrabold text-charcoal-900 tabular-nums">
              ₹{verifiedEarnings.toLocaleString('en-IN')}
            </div>
            <p className="text-[11px] text-mutedGray">{verifiedList.length} certified payouts</p>
          </div>

          <div className="p-4 rounded-2xl bg-peach-50/80 border border-peach-200 space-y-1">
            <div className="flex items-center justify-between text-terracotta-700 font-bold text-[11px] uppercase tracking-wider">
              <span>Pending Audit</span>
              <Clock className="w-4 h-4" />
            </div>
            <div className="text-xl font-display font-extrabold text-charcoal-900 tabular-nums">
              ₹{pendingEarnings.toLocaleString('en-IN')}
            </div>
            <p className="text-[11px] text-mutedGray">{pendingList.length} waiting for review</p>
          </div>

          <div className="p-4 rounded-2xl bg-lavender-50/80 border border-lavender-200 space-y-1">
            <div className="flex items-center justify-between text-plum-700 font-bold text-[11px] uppercase tracking-wider">
              <span>Active Escrow</span>
              <Lock className="w-4 h-4" />
            </div>
            <div className="text-xl font-display font-extrabold text-charcoal-900 tabular-nums">
              ₹{activeEscrow.toLocaleString('en-IN')}
            </div>
            <p className="text-[11px] text-mutedGray">{activeProjects} ongoing contracts</p>
          </div>

          <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-1">
            <div className="flex items-center justify-between text-rose-700 font-bold text-[11px] uppercase tracking-wider">
              <span>Rejected Proofs</span>
              <XCircle className="w-4 h-4" />
            </div>
            <div className="text-xl font-display font-extrabold text-charcoal-900 tabular-nums">
              ₹{rejectedEarnings.toLocaleString('en-IN')}
            </div>
            <p className="text-[11px] text-mutedGray">{rejectedList.length} awaiting re-upload</p>
          </div>
        </div>

        {/* Dual Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Monthly Earnings Chart */}
          <div className="lg:col-span-7 p-4 rounded-2xl bg-ivory-50/60 border border-ivory-200 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-display font-bold text-charcoal-900">
                  Monthly Verified vs Pending Stipends (₹)
                </h3>
                <p className="text-[11px] text-mutedGray">
                  Audited payouts alongside pending queue volume
                </p>
              </div>
              <span className="text-[11px] font-mono font-semibold text-forest-700 bg-white px-2.5 py-1 rounded-full border border-sage-200">
                INR (₹)
              </span>
            </div>

            <div className="h-56 w-full pt-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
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
                      border: '1px solid #E9D5FF',
                      fontSize: '12px',
                      boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Bar
                    dataKey="verified"
                    name="Verified Disbursed"
                    fill="#059669"
                    radius={[6, 6, 0, 0]}
                    barSize={26}
                  />
                  <Bar
                    dataKey="pending"
                    name="Pending Audit"
                    fill="#FF3366"
                    radius={[6, 6, 0, 0]}
                    barSize={26}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right: Earnings by Enterprise Partner */}
          <div className="lg:col-span-5 p-4 rounded-2xl bg-ivory-50/60 border border-ivory-200 space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-sm font-display font-bold text-charcoal-900 flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-plum-600" />
                    <span>Earnings by Enterprise Partner</span>
                  </h3>
                  <p className="text-[11px] text-mutedGray">
                    Disbursed + escrow per organization
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {partnerBreakdown.map((partner) => {
                  const total = partner.verified + partner.pending + partner.escrow;
                  const pct = Math.round((total / maxPartnerTotal) * 100);
                  return (
                    <div key={partner.name} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-charcoal-900 truncate pr-2">
                          {partner.name}
                        </span>
                        <span className="font-mono font-bold text-forest-700 tabular-nums shrink-0">
                          ₹{total.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-200/80 overflow-hidden flex">
                        <div
                          className="bg-emerald-600 h-full"
                          style={{ width: `${Math.round((partner.verified / maxPartnerTotal) * 100)}%` }}
                          title={`Verified: ₹${partner.verified.toLocaleString('en-IN')}`}
                        />
                        <div
                          className="bg-[#FF3366] h-full"
                          style={{ width: `${Math.round((partner.pending / maxPartnerTotal) * 100)}%` }}
                          title={`Pending Audit: ₹${partner.pending.toLocaleString('en-IN')}`}
                        />
                        <div
                          className="bg-purple-600 h-full"
                          style={{ width: `${Math.round((partner.escrow / maxPartnerTotal) * 100)}%` }}
                          title={`Active Escrow: ₹${partner.escrow.toLocaleString('en-IN')}`}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-slate-500">
                        <span>
                          Paid ₹{partner.verified.toLocaleString('en-IN')} · Audit ₹
                          {partner.pending.toLocaleString('en-IN')}
                        </span>
                        {partner.escrow > 0 && (
                          <span className="text-purple-700 font-semibold">
                            Escrow ₹{partner.escrow.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2 border-t border-slate-200 text-[10px] text-slate-500">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-600" /> Verified
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#FF3366]" /> Pending Audit
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-purple-600" /> Active Escrow
              </span>
            </div>
          </div>
        </div>

        {/* Complete Interactive Earnings Ledger */}
        <div className="space-y-3 pt-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'All', label: `All Records (${earnings.length})` },
                  { id: 'Submitted for Verification', label: `Pending Audit (${pendingList.length})` },
                  { id: 'Verified', label: `Verified (${verifiedList.length})` },
                  { id: 'Rejected', label: `Rejected (${rejectedList.length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setLedgerFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                    ledgerFilter === tab.id
                      ? 'bg-forest-700 text-white'
                      : 'bg-ivory-100 text-charcoal-800 hover:bg-lavender-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-64">
              <Search className="w-3.5 h-3.5 text-mutedGray absolute left-3 top-2.5" />
              <input
                type="text"
                value={ledgerQuery}
                onChange={(e) => setLedgerQuery(e.target.value)}
                placeholder="Filter student, project, partner..."
                className="w-full rounded-xl border border-lavender-200 pl-8 pr-3 py-1.5 text-xs bg-ivory-50/70 focus:outline-none focus:ring-2 focus:ring-forest-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-ivory-200">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-ivory-200 text-mutedGray text-[10px] uppercase tracking-wider bg-ivory-50/90">
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Student</th>
                  <th className="py-3 px-4">Project & Enterprise</th>
                  <th className="py-3 px-4">Hours</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Receipt</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200 bg-white">
                {filteredEarnings.length > 0 ? (
                  filteredEarnings.map((act) => (
                    <tr key={act.id} className="hover:bg-ivory-50/60 transition-colors">
                      <td className="py-3 px-4 text-mutedGray whitespace-nowrap">{act.date}</td>
                      <td className="py-3 px-4 font-bold text-charcoal-900 whitespace-nowrap">
                        {act.studentName}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-charcoal-900 line-clamp-1">
                          {act.projectTitle}
                        </div>
                        <div className="text-[11px] text-mutedGray">{act.organizationName}</div>
                      </td>
                      <td className="py-3 px-4 font-medium text-charcoal-800 whitespace-nowrap">
                        {act.hoursWorked} hrs
                      </td>
                      <td className="py-3 px-4 font-display font-bold text-forest-700 tabular-nums whitespace-nowrap">
                        ₹{act.amount.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1 text-plum-600 text-[11px] font-medium">
                          <FileText className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate max-w-[120px]">
                            {act.proofFileName || 'Voucher.pdf'}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge status={act.verificationStatus} size="sm" />
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        {act.verificationStatus === 'Submitted for Verification' ? (
                          <button
                            onClick={() => setSelectedRecord(act)}
                            className="px-3 py-1.5 rounded-xl bg-forest-600 hover:bg-forest-700 text-white font-semibold transition-colors"
                          >
                            Audit & Verify
                          </button>
                        ) : (
                          <button
                            onClick={() => setSelectedRecord(act)}
                            className="px-3 py-1 rounded-xl bg-ivory-100 hover:bg-lavender-100 text-charcoal-800 font-semibold transition-colors"
                          >
                            Inspect
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-mutedGray">
                      No earnings records match the selected filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Safeguards Queue */}
      <div className="card-subtle rounded-3xl p-6 bg-white border border-lavender-200/90 space-y-4 shadow-xs">
        <div className="flex items-center justify-between pb-2 border-b border-ivory-200">
          <div>
            <h3 className="text-base font-display font-bold text-charcoal-900 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>Academic Safeguards Queue</span>
            </h3>
            <p className="text-xs text-mutedGray">
              Students approaching the 20h monthly cap or below 7.0 CGPA
            </p>
          </div>
          <Link to="/coordinator/compliance" className="text-xs text-forest-700 font-semibold hover:underline">
            View All Alerts →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {unresolvedAlerts.map((alert) => (
            <div
              key={alert.id}
              className="p-3.5 rounded-2xl bg-ivory-50/80 border border-ivory-200 space-y-1.5 hover:bg-ivory-100/70 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-charcoal-900">{alert.studentName}</span>
                <StatusBadge status={alert.severity} size="sm" />
              </div>
              <p className="text-[11px] text-charcoal-800">
                <span className="font-semibold text-rose-700">{alert.type}</span> ·{' '}
                <span className="text-mutedGray">{alert.currentValue}</span>
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Verification Modal */}
      <VerificationModal
        isOpen={!!selectedRecord}
        onClose={() => setSelectedRecord(null)}
        record={selectedRecord}
      />
    </div>
  );
};
