import { Button } from '@mesob/ui/components/button';

type PaginationBarProps = {
  page: number;
  hasPrevious: boolean;
  hasNext: boolean;
  onChange: (page: number) => void;
};

export function PaginationBar({
  page,
  hasPrevious,
  hasNext,
  onChange,
}: PaginationBarProps) {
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
