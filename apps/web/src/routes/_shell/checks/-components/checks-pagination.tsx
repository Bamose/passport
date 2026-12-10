import { Button } from '@mesob/ui/components/button';

type ChecksPaginationProps = {
  page: number;
  hasPrevious: boolean;
  hasNext: boolean;
  onChange: (page: number) => void;
};

export function ChecksPagination({
  page,
  hasPrevious,
  hasNext,
  onChange,
}: ChecksPaginationProps) {
  return (
    <div className="flex items-center gap-4 text-sm">
      <Button
        disabled={!hasPrevious}
        onClick={() => onChange(Math.max(0, page - 1))}
        size="sm"
        type="button"
        variant="outline"
      >
        Previous
      </Button>
      <span>Page {page + 1}</span>
      <Button
        disabled={!hasNext}
        onClick={() => onChange(page + 1)}
        size="sm"
        type="button"
        variant="outline"
      >
        Next
      </Button>
    </div>
  );
}
