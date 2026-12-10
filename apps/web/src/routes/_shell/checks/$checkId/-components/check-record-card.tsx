import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@mesob/ui/components/card';
import { type CheckDetail, overrideReasons } from '@photo-check/contracts';

function overrideText(code: string | null) {
  if (!code) {
    return 'none';
  }
  const reason = overrideReasons[code as keyof typeof overrideReasons];
  return reason ? `${reason.en} · ${reason.am}` : code;
}

function chainText(audit: CheckDetail['audit']) {
  if (!audit) {
    return 'no audit event';
  }
  return audit.chainContinuous
    ? 'continuous with the device log'
    : 'gap: device log has records the server has not received';
}

export function CheckRecordCard({ check }: { check: CheckDetail }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Record</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2 font-mono text-xs text-muted-foreground">
        <span>
          policy: {check.policyVersion} · morph mode: {check.morphMode}
        </span>
        <span>
          decided: {new Date(check.decidedAt).toLocaleString()} · override
          reason: {overrideText(check.overrideReasonCode)}
        </span>
        <span>device: {check.deviceId.slice(0, 8)}</span>
        <span>audit sequence: {check.audit?.sequenceNo ?? 'none'}</span>
        <span>hash: {check.audit?.eventHash ?? 'none'}</span>
        <span>prev: {check.audit?.previousHash ?? 'none (first record)'}</span>
        <span>chain: {chainText(check.audit)}</span>
      </CardContent>
    </Card>
  );
}
