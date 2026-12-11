import { Badge } from '@mesob/ui/components/badge';
import { Card, CardContent } from '@mesob/ui/components/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@mesob/ui/components/table';
import { createFileRoute } from '@tanstack/react-router';
import { ApprovalCell } from '@/components/approval-cell';
import { HashText } from '@/components/hash-text';
import { PageHeader } from '@/components/page-header';
import { QueryState } from '@/components/query-state';
import {
  useApproveTrustStoreVersion,
  useTrustStoreVersions,
} from '@/hooks/use-configuration';
import { formatDate } from '@/lib/format-date';

export const Route = createFileRoute('/_shell/trust-store/')({
  component: TrustStorePage,
});

function TrustStorePage() {
  const { data, error, isPending } = useTrustStoreVersions();
  const approve = useApproveTrustStoreVersion();
  const stores = data?.items ?? [];
  const empty = stores.some((store) => store.active && store.anchors === 0);

  return (
    <>
      <PageHeader
        description="Country signing certificates (CSCA) that a chip signature must chain to. Without an anchor a chip can be read but never verified."
        title="Trust store"
      />
      {empty ? (
        <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm">
          The trust store in use has no anchors, so no chip can be verified yet.
          Ethiopia joined the ICAO PKD in November 2024: request the CSCA
          certificate and test-key specimens from the issuer.
        </p>
      ) : null}
      <Card>
        <CardContent>
          <QueryState
            empty="No trust store versions. Run the seed script."
            error={error}
            isEmpty={stores.length === 0}
            isPending={isPending}
          >
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Version</TableHead>
                  <TableHead className="text-right">Anchors</TableHead>
                  <TableHead>Valid</TableHead>
                  <TableHead>Manifest</TableHead>
                  <TableHead>Approval</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stores.map((store) => (
                  <TableRow key={store.id}>
                    <TableCell className="font-mono text-sm">
                      {store.version}
                      {store.active ? (
                        <Badge className="ml-2" size="xs" variant="success">
                          In use
                        </Badge>
                      ) : null}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {store.anchors}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDate(store.validFrom)} to{' '}
                      {store.validUntil ? formatDate(store.validUntil) : 'open'}
                    </TableCell>
                    <TableCell>
                      <HashText value={store.manifestSha256} />
                    </TableCell>
                    <TableCell>
                      <ApprovalCell
                        approvedAt={store.approvedAt}
                        approvedBy={store.approvedBy}
                        busy={approve.isPending}
                        name={`trust store ${store.version}`}
                        onApprove={() =>
                          approve.mutateAsync({
                            params: { path: { id: store.id } },
                          })
                        }
                        simulated={store.simulated}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </QueryState>
        </CardContent>
      </Card>
    </>
  );
}
