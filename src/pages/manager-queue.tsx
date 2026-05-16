import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Check, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StatusBadge } from '@/components/status-badge';
import { formatCurrency, formatDateTime } from '@/utils/format';
import { useExpenseReports, useSaveExpenseReport } from '@/hooks/usePrototypeData';
import { ExpenseReportStatus, FINANCE_APPROVAL_THRESHOLD } from '@/constants/expenseStatus';
import type { ExpenseReport } from '@/types/domain-models';

export default function ManagerQueuePage() {
  const { data: reports, isLoading } = useExpenseReports();
  const saveReport = useSaveExpenseReport();
  const [rejectTarget, setRejectTarget] = useState<ExpenseReport | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [comment, setComment] = useState('');

  const pending = useMemo(
    () => (reports ?? []).filter((r) => r.status === ExpenseReportStatus.Submitted),
    [reports],
  );

  async function handleApprove(r: ExpenseReport) {
    const overThreshold = (r.totalAmount ?? 0) > FINANCE_APPROVAL_THRESHOLD;
    await saveReport.mutateAsync({
      id: r.id,
      status: ExpenseReportStatus.ManagerApproved,
      managerApprovedOn: new Date().toISOString(),
      managerComments: comment || undefined,
    });
    toast.success(
      overThreshold
        ? `Approved. Routed to Finance (total > ${formatCurrency(FINANCE_APPROVAL_THRESHOLD)}).`
        : 'Approved. Ready for reimbursement.',
    );
    setComment('');
  }

  async function handleConfirmReject() {
    if (!rejectTarget) return;
    if (!rejectReason.trim()) {
      toast.error('Rejection reason is required.');
      return;
    }
    await saveReport.mutateAsync({
      id: rejectTarget.id,
      status: ExpenseReportStatus.Rejected,
      rejectionReason: rejectReason,
      managerComments: rejectReason,
    });
    toast.success('Rejected and sent back to submitter.');
    setRejectTarget(null);
    setRejectReason('');
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Pending approvals</h1>
        <p className="text-sm text-muted-foreground">
          Expense reports awaiting your sign-off as direct manager.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            {pending.length} {pending.length === 1 ? 'report' : 'reports'} waiting
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 text-sm text-muted-foreground">Loading…</div>
          ) : pending.length === 0 ? (
            <div className="p-10 text-center text-sm text-muted-foreground">
              You're all caught up. 🎉
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Report</TableHead>
                  <TableHead>Submitted</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pending.map((r) => {
                  const overThreshold = (r.totalAmount ?? 0) > FINANCE_APPROVAL_THRESHOLD;
                  return (
                    <TableRow key={r.id}>
                      <TableCell>
                        <Link to={`/my-expenses/${r.id}`} className="font-medium hover:underline">
                          {r.reportName}
                        </Link>
                        <div className="text-xs text-muted-foreground mt-0.5 truncate max-w-md">
                          {r.businessPurpose}
                        </div>
                      </TableCell>
                      <TableCell className="text-xs">{formatDateTime(r.submittedOn)}</TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatCurrency(r.totalAmount)}
                        {overThreshold && (
                          <div className="text-[10px] text-amber-700 dark:text-amber-300">
                            &gt; $1k · Finance after approval
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={r.status} />
                      </TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setRejectTarget(r)}
                        >
                          <X className="size-4" /> Reject
                        </Button>
                        <Button size="sm" onClick={() => handleApprove(r)} disabled={saveReport.isPending}>
                          <Check className="size-4" /> Approve
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Dialog open={!!rejectTarget} onOpenChange={(v) => !v && setRejectTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject report</DialogTitle>
            <DialogDescription>
              {rejectTarget?.reportName} · {formatCurrency(rejectTarget?.totalAmount)}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="reason">
              Reason <span className="text-red-600">*</span>
            </Label>
            <Textarea
              id="reason"
              required
              aria-required
              rows={3}
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Why is this being rejected? Visible to the submitter."
            />
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setRejectTarget(null)}>
              Cancel
            </Button>
            <Button onClick={handleConfirmReject} disabled={!rejectReason.trim() || saveReport.isPending}>
              Confirm rejection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
