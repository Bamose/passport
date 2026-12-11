import { createFileRoute } from '@tanstack/react-router';
import { PageHeader } from '@/components/page-header';
import { QueryState } from '@/components/query-state';
import { usePolicyVersions } from '@/hooks/use-configuration';
import { PolicyCard } from './-components/policy-card';

export const Route = createFileRoute('/_shell/policy/')({
  component: PolicyPage,
});

function PolicyPage() {
  const { data, error, isPending } = usePolicyVersions();
  const policies = data?.items ?? [];

  return (
    <>
      <PageHeader
        description="Minimum similarity scores for a clear advisory. A score under its threshold turns that light amber or red and the officer reviews. Thresholds are calibrated on genuine specimens during the pilot, then frozen."
        title="Policy"
      />
      <QueryState
        empty="No policy versions. Run the seed script."
        error={error}
        isEmpty={policies.length === 0}
        isPending={isPending}
      >
        <div className="flex flex-col gap-4">
          {policies.map((policy) => (
            <PolicyCard key={policy.id} policy={policy} />
          ))}
        </div>
      </QueryState>
    </>
  );
}
