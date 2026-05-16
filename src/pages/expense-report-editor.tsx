import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Plus, Send, Trash2, Paperclip } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StatusBadge } from '@/components/status-badge';
import { formatCurrency } from '@/utils/format';
import {
  useExpenseCategories,
  useExpenseLines,
  useExpenseReport,
  useSaveExpenseLine,
  useSaveExpenseReport,
} from '@/hooks/usePrototypeData';
import { ExpenseReportStatus, FINANCE_APPROVAL_THRESHOLD } from '@/constants/expenseStatus';
import type { ExpenseLine } from '@/types/domain-models';

const CURRENT_USER = 'Alex Chen';

type DraftLine = Partial<ExpenseLine> & { _localId?: string };

export default function ExpenseReportEditorPage() {
  const { id } = useParams<{ id: string }>();
  const isNew = !id || id === 'new';
  const navigate = useNavigate();

  const { data: report } = useExpenseReport(isNew ? undefined : id);
  const { data: allLines } = useExpenseLines();
  const { data: categories } = useExpenseCategories();
  const saveReport = useSaveExpenseReport();
  const saveLine = useSaveExpenseLine();

  const [businessPurpose, setBusinessPurpose] = useState('');
  const [reportName, setReportName] = useState('');
  const [draftLine, setDraftLine] = useState<DraftLine>({});

  useEffect(() => {
    if (report) {
      setBusinessPurpose(report.businessPurpose ?? '');
      setReportName(report.reportName ?? report.name ?? '');
    } else if (isNew) {
      const month = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      setReportName(`${CURRENT_USER} — ${month}`);
    }
  }, [report, isNew]);

  const lines = useMemo(
    () => (allLines ?? []).filter((l) => l.expenseReport === id),
    [allLines, id],
  );

  const total = useMemo(
    () => lines.reduce((sum, l) => sum + (l.amount ?? 0), 0),
    [lines],
  );

  const isEditable = isNew || report?.status === ExpenseReportStatus.Draft;
  const overThreshold = total > FINANCE_APPROVAL_THRESHOLD;

  async function handleSaveHeader() {
    if (!businessPurpose.trim()) {
      toast.error('Business Purpose is required.');
      return;
    }
    const saved = await saveReport.mutateAsync({
      id: isNew ? undefined : id,
      name: reportName,
      reportName,
      businessPurpose,
      status: report?.status ?? ExpenseReportStatus.Draft,
      totalAmount: total,
      manager: report?.manager ?? 'user-priya',
    });
    if (isNew) navigate(`/my-expenses/${saved.id}`, { replace: true });
    else toast.success('Saved.');
  }

  async function handleAddLine() {
    if (!id) {
      toast.error('Save the report header first.');
      return;
    }
    if (!draftLine.category || !draftLine.amount || !draftLine.expenseDate) {
      toast.error('Category, date, and amount are required.');
      return;
    }
    const cat = categories?.find((c) => c.id === draftLine.category);
    if (cat?.perLineLimit && (draftLine.amount ?? 0) > cat.perLineLimit) {
      toast.error(
        `${cat.categoryName} is capped at ${formatCurrency(cat.perLineLimit)} per line.`,
      );
      return;
    }
    const desc = draftLine.description?.trim() || cat?.categoryName || 'Expense line';
    await saveLine.mutateAsync({
      name: desc,
      lineDescription: desc,
      expenseReport: id,
      category: draftLine.category,
      expenseDate: draftLine.expenseDate,
      amount: Number(draftLine.amount),
      vendor: draftLine.vendor,
      description: draftLine.description,
      hasReceipt: draftLine.hasReceipt ?? false,
    });
    setDraftLine({});
    toast.success('Line added.');
  }

  async function handleSubmit() {
    if (lines.length === 0) {
      toast.error('Add at least one expense line before submitting.');
      return;
    }
    if (!businessPurpose.trim()) {
      toast.error('Business Purpose is required.');
      return;
    }
    await saveReport.mutateAsync({
      id,
      status: ExpenseReportStatus.Submitted,
      submittedOn: new Date().toISOString(),
      totalAmount: total,
    });
    toast.success(
      overThreshold
        ? 'Submitted. Total over $1,000 — routes to Finance after manager approval.'
        : 'Submitted to your manager.',
    );
  }

  return (
    <div className="p-6 space-y-6 max-w-5xl">
      <div className="flex items-center gap-3">
        <Button asChild variant="ghost" size="sm">
          <Link to="/my-expenses">
            <ArrowLeft className="size-4" /> Back
          </Link>
        </Button>
        <h1 className="text-2xl font-semibold">{isNew ? 'New expense report' : reportName}</h1>
        {report && <StatusBadge status={report.status} />}
        {!isNew && report?.rejectionReason && (
          <span className="text-xs text-red-700 dark:text-red-300">
            Rejected: {report.rejectionReason}
          </span>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Report details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="reportName">Report name</Label>
              <Input
                id="reportName"
                value={reportName}
                disabled={!isEditable}
                onChange={(e) => setReportName(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Manager</Label>
              <Input value="Priya Singh (manager)" disabled />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="purpose">
              Business purpose <span className="text-red-600">*</span>
            </Label>
            <Textarea
              id="purpose"
              required
              aria-required
              rows={3}
              value={businessPurpose}
              disabled={!isEditable}
              onChange={(e) => setBusinessPurpose(e.target.value)}
              placeholder="What was this expense for?"
            />
          </div>
          {isEditable && (
            <div className="flex justify-end">
              <Button onClick={handleSaveHeader} disabled={!businessPurpose.trim() || saveReport.isPending}>
                {isNew ? 'Save draft' : 'Save changes'}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {!isNew && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Expense lines</CardTitle>
            <div className="text-sm text-muted-foreground">
              Total <span className="font-semibold text-foreground tabular-nums">{formatCurrency(total)}</span>
              {overThreshold && (
                <span className="ml-2 text-amber-700 dark:text-amber-300">
                  · routes to Finance
                </span>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Vendor</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead>Receipt</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lines.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-sm text-muted-foreground text-center py-6">
                      No lines yet.
                    </TableCell>
                  </TableRow>
                )}
                {lines.map((l) => {
                  const cat = categories?.find((c) => c.id === l.category);
                  return (
                    <TableRow key={l.id}>
                      <TableCell>{l.expenseDate}</TableCell>
                      <TableCell>{cat?.categoryName ?? l.category}</TableCell>
                      <TableCell>{l.vendor ?? '—'}</TableCell>
                      <TableCell className="text-muted-foreground">{l.description || l.lineDescription}</TableCell>
                      <TableCell className="text-right tabular-nums">{formatCurrency(l.amount)}</TableCell>
                      <TableCell>
                        {l.hasReceipt ? (
                          <span className="inline-flex items-center gap-1 text-xs text-emerald-700 dark:text-emerald-300">
                            <Paperclip className="size-3" /> Attached
                          </span>
                        ) : (
                          <span className="text-xs text-amber-700 dark:text-amber-300">Missing</span>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>

            {isEditable && (
              <div className="border rounded-md p-4 space-y-3 bg-muted/30">
                <div className="text-sm font-medium">Add expense line</div>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                  <div className="space-y-1.5">
                    <Label>Date *</Label>
                    <Input
                      type="date"
                      value={draftLine.expenseDate ?? ''}
                      onChange={(e) => setDraftLine({ ...draftLine, expenseDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Category *</Label>
                    <Select
                      value={draftLine.category ?? ''}
                      onValueChange={(v) => setDraftLine({ ...draftLine, category: v })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Choose…" />
                      </SelectTrigger>
                      <SelectContent>
                        {(categories ?? []).filter((c) => c.active).map((c) => (
                          <SelectItem key={c.id} value={c.id}>
                            {c.categoryName}
                            {c.perLineLimit ? ` (≤ ${formatCurrency(c.perLineLimit)})` : ''}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Vendor</Label>
                    <Input
                      value={draftLine.vendor ?? ''}
                      onChange={(e) => setDraftLine({ ...draftLine, vendor: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Amount *</Label>
                    <Input
                      type="number"
                      min="0"
                      step="0.01"
                      value={draftLine.amount ?? ''}
                      onChange={(e) =>
                        setDraftLine({ ...draftLine, amount: Number(e.target.value) })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Description</Label>
                    <Input
                      value={draftLine.description ?? ''}
                      onChange={(e) =>
                        setDraftLine({ ...draftLine, description: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={draftLine.hasReceipt ?? false}
                      onChange={(e) =>
                        setDraftLine({ ...draftLine, hasReceipt: e.target.checked })
                      }
                    />
                    Receipt attached (prototype: real impl uses OOB Notes)
                  </label>
                  <div className="flex gap-2">
                    <Button variant="ghost" onClick={() => setDraftLine({})}>
                      <Trash2 className="size-4" /> Clear
                    </Button>
                    <Button onClick={handleAddLine} disabled={saveLine.isPending}>
                      <Plus className="size-4" /> Add line
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {!isNew && isEditable && (
        <div className="flex justify-end">
          <Button size="lg" onClick={handleSubmit} disabled={lines.length === 0 || saveReport.isPending}>
            <Send className="size-4" /> Submit for approval
          </Button>
        </div>
      )}
    </div>
  );
}
