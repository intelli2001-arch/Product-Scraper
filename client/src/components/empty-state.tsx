import { Car, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  onResetFilters?: () => void;
}

export function EmptyState({ onResetFilters }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
        <Search className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold mb-2">검색 결과가 없습니다</h3>
      <p className="text-sm text-muted-foreground max-w-md mb-6">
        현재 필터 조건에 맞는 급상승 모델이 없습니다. 필터 조건을 변경해보세요.
      </p>
      {onResetFilters && (
        <Button variant="outline" onClick={onResetFilters} data-testid="button-reset-filters">
          <Car className="h-4 w-4 mr-2" />
          필터 초기화
        </Button>
      )}
    </div>
  );
}
