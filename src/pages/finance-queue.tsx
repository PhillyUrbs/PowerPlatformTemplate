import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Check, DollarSign, X } from 'lucide-react';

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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StatusBadge } from '@/components/status-badge';
import { formatCurrency, formatDate, formatDateTime } from '@/utils/format';
import { useExpenseReports, useSaveExpenseReport } from '@/hooks/usePrototypeData';
import { ExpenseReportStatus, FINANCE_APPROVAL_THRESHOLD } from '@/constants/expenseStatus';
import type { ExpenseReport } from '@/types/domain-models';

export default function FinanceQueuePage() {
  const { data: reports, isLoading } = useExpenseReports();
  const saveReport = useSaveExpenseReport();
  const [rejectTarget, setRejectTarget] = useState<ExpenseReport | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const awaitingFinance = useMemo(
    () =>
      (reports ?? []).filter(
        (r) =>
          r.status === ExpenseReportStatus.ManagerApproved &&
          (r.totalAmount ?? 0) > FINANCE_APPROVAL_THRESHOLD,
      ),
    [reports],
  );

  const readyToPay = useMemo(
    () =>
      (reports ?? []).filter(
        (r) =>
          r.status === ExpenseReportStatus.FinanceApproved ||
          (r.status === ExpenseReportStatus.ManagerApproved &&
            (r.totalAmount ?? 0) <= FINANCE_APPROVAL_THRESHOLD),
      ),
    [reports],
  );

  const paid = useMemo(
    () => (reports ?? []).filter((r) => r.status === ExpenseReportStatus.Paid),
    [reports],
  );

  async function approveFinance(r: ExpenseReport) {
    await saveReport.mutateAsync({
      id: r.id,
      status: ExpenseReportStatus.FinanceApproved,
      financeApprovedOn: new Date().toISOString(),
    });
    toast.success('Finance approved. Ready to mark as paid.');
  }

  async function markPaid(r: ExpenseReport) {
    await saveReport.mutateAsync({
      id: r.id,
      status: ExpenseReportStatus.Paid,
      paidOn: new Date().toISOString().slice(0, 10),
    });
    toast.success(`${r.reportName} marked as paid.`);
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
      financeComments: rejectReason,
    });
    toast.success('Rejected and sent back to submitter.');
    setRejectTarget(null);
    setRejectReason('');
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Finance approvals</h1>
        <p className="text-sm text-muted-foreground">
          Reports requiring Finance sign-off (over {formatCurrency(FINANCE_APPROVAL_THRESHOLD)}) and reimbursement.
        </p>
      </div>

      <Tabs defaultValue="finance">
        <TabsList>
          <TabsTrigger value="finance">
            Needs Finance approval ({awaitingFinance.length})
          </TabsTrigger>
          <TabsTrigger value="pay">Ready to pay ({readyToPay.length})</TabsTrigger>
          <TabsTrigger value="paid">Paid ({paid.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="finance">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Awaiting Finance approval</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {isLoading ? (
                <div className="p-6 text-sm text-muted-foreground">Loading…</div>
              ) : awaitingFinance.length === 0 ? (
                <Empty message="No reports waiting on Finance." />
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Report</TableHead>
                      <TableHead>Manager approved</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {awaitingFinance.map((r) => (
                      <TableRow key={r.id}>
                        <TableCell>
                          <Link to={`/my-expenses/${r.id}`} className="font-medium hover:underline">
                            {r.reportName}
                          </Link>
                          <div className="text-xs text-muted-foreground truncate max-w-md">
                            {r.businessPurpose}
                          </div>
                        </TableCell>
                        <TableCell className="text-xs">{formatDateTime(r.managerApprovedOn)}</TableCell>
                        <TableCell className="text-right tabular-nums font-medium">
                          {formatCurrency(r.totalAmount)}
                        </TableCell>
                        <TableCell className="text-right space-x-2">
                          <Button size="sm" variant="outline" onClick={() => setRejectTarget(r)}>
                            <X className="size-4" /> Reject
                          </Button>
                          <Button size="sm" onClick={() => approveFinance(r)} disabled={saveReport.isPending}>
                            <Check className="size-4" /> Approve
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pay">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Ready for reimbursement</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {readyToPay.length === 0 ? (
                <Empty message="Nothing to pay right now." />
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Report</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {readyToPay.map((r) => (
                      <TableRow key={r.id}>
                        <TableCell>
                          <Link to={`/my-expenses/${r.id}`} className="font-medium hover:underline">
                            {r.reportName}
                          </Link>
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={r.status} />
                        </TableCell>
                        <TableCell className="text-right tabular-nums">{formatCurrency(r.totalAmount)}</TableCell>
                        <TableCell className="text-right">
                          <Button size="sm" onClick={() => markPaid(r)} disabled={saveReport.isPending}>
                            <DollarSign className="size-4" /> Mark paid
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="paid">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Recently paid</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {paid.length === 0 ? (
                <Empty message="No reimbursements yet." />
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Report</TableHead>
                      <TableHead>Paid on</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paid.map((r) => (
                      <TableRow key={r.id}>
                        <TableCell>
                          <Link to={`/my-expenses/${r.id}`} className="font-medium hover:underline">
                            {r.reportName}
                          </Link>
                        </TableCell>
                        <TableCell>{formatDate(r.paidOn)}</TableCell>
                        <TableCell className="text-right tabular-nums">{formatCurrency(r.totalAmount)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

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

function Empty({ message }: { message: string }) {
  return <div className="p-10 text-center text-sm text-muted-foreground">{message}</div>;
}
