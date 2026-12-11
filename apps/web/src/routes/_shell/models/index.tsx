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
  useApproveModelVersion,
  useModelVersions,
} from '@/hooks/use-configuration';
import { purposeLabels } from '@/lib/management-labels';

export const Route = createFileRoute('/_shell/models/')({
  component: ModelsPage,
});

function ModelsPage() {
  const { data, error, isPending } = useModelVersions();
  const approve = useApproveModelVersion();
  const models = data?.items ?? [];

  return (
    <>
      <PageHeader
        description="Every model a phone or the API may report. A check is recorded as a pilot check only when all its models are real; simulated models can never be approved."
        title="Face engines"
      />
      <Card>
        <CardContent>
          <QueryState
            empty="No model versions registered. Run the seed script."
            error={error}
            isEmpty={models.length === 0}
            isPending={isPending}
          >
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Model</TableHead>
                  <TableHead>Purpose</TableHead>
                  <TableHead>Engine version</TableHead>
                  <TableHead>Approval</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {models.map((model) => (
                  <TableRow key={model.id}>
                    <TableCell>
                      <div className="flex flex-col gap-0.5">
                        <span className="font-medium">
                          {model.modelName}
                          {model.simulated ? (
                            <Badge className="ml-2" size="xs" variant="outline">
                              Simulated
                            </Badge>
                          ) : null}
                        </span>
                        <HashText value={model.artifactSha256} />
                      </div>
                    </TableCell>
                    <TableCell>{purposeLabels[model.purpose]}</TableCell>
                    <TableCell
                      className="max-w-48 truncate font-mono text-xs"
                      title={model.version}
                    >
                      {model.version}
                    </TableCell>
                    <TableCell>
                      <ApprovalCell
                        approvedAt={model.approvedAt}
                        approvedBy={model.approvedBy}
                        busy={approve.isPending}
                        name={model.modelName}
                        onApprove={() =>
                          approve.mutateAsync({
                            params: { path: { id: model.id } },
                          })
                        }
                        simulated={model.simulated}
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
