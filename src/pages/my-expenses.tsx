import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StatusBadge } from '@/components/status-badge';
import { formatCurrency, formatDate } from '@/utils/format';
import { useExpenseReports } from '@/hooks/usePrototypeData';
import { ExpenseReportStatus } from '@/constants/expenseStatus';

// Hard-coded current user for the prototype. Real impl reads from Power Apps SDK / Office365Users.
const CURRENT_USER = 'Alex Chen';

export default function MyExpensesPage() {
  const { data: reports, isLoading } = useExpenseReports();

  const mine = useMemo(
    () => (reports ?? []).filter((r) => r.name.startsWith(CURRENT_USER)),
    [reports],
  );

  const summary = useMemo(() => {
    const buckets = {
      drafts: 0,
      pending: 0,
      paid: 0,
      pendingTotal: 0,
    };
    for (const r of mine) {
      if (r.status === ExpenseReportStatus.Draft) buckets.drafts++;
      else if (
        r.status === ExpenseReportStatus.Submitted ||
        r.status === ExpenseReportStatus.ManagerApproved ||
        r.status === ExpenseReportStatus.FinanceApproved
      ) {
        buckets.pending++;
        buckets.pendingTotal += r.totalAmount ?? 0;
      } else if (r.status === ExpenseReportStatus.Paid) buckets.paid++;
    }
    return buckets;
  }, [mine]);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">My Expenses</h1>
          <p className="text-sm text-muted-foreground">
            Hi {CURRENT_USER} — track your expense reports and submit new ones.
          </p>
        </div>
        <Button asChild>
          <Link to="/my-expenses/new">
            <Plus className="size-4" /> New report
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SummaryCard label="Drafts" value={summary.drafts} />
        <SummaryCard
          label="Awaiting approval"
          value={summary.pending}
          sub={formatCurrency(summary.pendingTotal)}
        />
        <SummaryCard label="Reimbursed" value={summary.paid} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent reports</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 text-sm text-muted-foreground">Loading…</div>
          ) : mine.length === 0 ? (
            <EmptyState />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Report</TableHead>
                  <TableHead>Submitted</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mine.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-medium">{r.reportName}</TableCell>
                    <TableCell>{formatDate(r.submittedOn)}</TableCell>
                    <TableCell>
                      <StatusBadge status={r.status} />
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatCurrency(r.totalAmount)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button asChild variant="ghost" size="sm">
                        <Link to={`/my-expenses/${r.id}`}>Open</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function SummaryCard({ label, value, sub }: { label: string; value: number; sub?: string }) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="text-xs uppercase tracking-wide text-muted-foreground">{label}</div>
        <div className="text-2xl font-semibold mt-1">{value}</div>
        {sub && <div className="text-xs text-muted-foreground mt-1">{sub}</div>}
      </CardContent>
    </Card>
  );
}

function EmptyState() {
  return (
    <div className="p-10 text-center">
      <FileText className="size-8 mx-auto text-muted-foreground" />
      <p className="mt-2 text-sm text-muted-foreground">No expense reports yet.</p>
      <Button asChild className="mt-4">
        <Link to="/my-expenses/new">
          <Plus className="size-4" /> Create your first report
        </Link>
      </Button>
    </div>
  );
}
