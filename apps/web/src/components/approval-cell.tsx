import { Badge } from '@mesob/ui/components/badge';
import { Button } from '@mesob/ui/components/button';
import { toast } from '@mesob/ui/components/sonner';
import { IconCircleCheck } from '@tabler/icons-react';
import { useState } from 'react';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { errorMessage } from '@/lib/error-message';
import { formatDate } from '@/lib/format-date';

type ApprovalCellProps = {
  name: string;
  approvedAt: string | null;
  approvedBy: string | null;
  simulated: boolean;
  busy: boolean;
  onApprove: () => Promise<unknown>;
};

export function ApprovalCell({
  name,
  approvedAt,
  approvedBy,
  simulated,
  busy,
  onApprove,
}: ApprovalCellProps) {
  const [open, setOpen] = useState(false);

  if (approvedAt) {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm">
        <IconCircleCheck
          aria-hidden="true"
          className="text-primary"
          size={16}
        />
        Approved {formatDate(approvedAt)}
        {approvedBy ? (
          <span className="text-muted-foreground">by {approvedBy}</span>
        ) : null}
      </span>
    );
  }
  if (simulated) {
    return (
      <Badge
        size="sm"
        title="Simulated versions can never be approved"
        variant="outline"
      >
        Not approvable
      </Badge>
    );
  }

  async function confirm() {
    try {
      await onApprove();
      toast.success(`${name} approved`);
      setOpen(false);
    } catch (error) {
      toast.error(errorMessage(error));
    }
  }

  return (
    <>
      <Button onClick={() => setOpen(true)} size="sm" variant="outline">
        Approve
      </Button>
      <ConfirmDialog
        busy={busy}
        confirmLabel="Approve"
        description={`Approving ${name} records you as the approver. It cannot be undone.`}
        onConfirm={confirm}
        onOpenChange={setOpen}
        open={open}
        title={`Approve ${name}?`}
      />
    </>
  );
}
