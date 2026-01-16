import { useState, useMemo, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { DashboardHeader } from "@/components/dashboard-header";
import { ModelCard } from "@/components/model-card";
import { ModelCardSkeleton } from "@/components/model-card-skeleton";
import { EmptyState } from "@/components/empty-state";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Info } from "lucide-react";
import type { RadarModel, AvailableMonth } from "@shared/schema";

export default function Dashboard() {
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedNation, setSelectedNation] = useState<"domestic" | "import">("domestic");
  const [minSales, setMinSales] = useState(300);
  const [excludeNew, setExcludeNew] = useState(false);

  const { data: monthsData, isLoading: isLoadingMonths } = useQuery<AvailableMonth[]>({
    queryKey: ["/api/months"],
  });

  const availableMonths = monthsData || [];

  useEffect(() => {
    if (!selectedMonth && availableMonths.length > 0) {
      setSelectedMonth(availableMonths[0].value);
    }
  }, [selectedMonth, availableMonths]);

  const effectiveMonth = selectedMonth || (availableMonths.length > 0 ? availableMonths[0].value : "");

  const { data: modelsData, isLoading: isLoadingModels, error } = useQuery<RadarModel[]>({
    queryKey: ["/api/radar", effectiveMonth, selectedNation],
    enabled: !!effectiveMonth,
  });

  const filteredModels = useMemo(() => {
    if (!modelsData) return [];
    
    return modelsData
      .filter((model) => {
        if (model.sales < minSales) return false;
        if (excludeNew && model.prevSales === 0) return false;
        return true;
      })
      .slice(0, 20);
  }, [modelsData, minSales, excludeNew]);

  const handleResetFilters = () => {
    setMinSales(300);
    setExcludeNew(false);
  };

  const isLoading = isLoadingMonths || isLoadingModels;

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader
        selectedMonth={effectiveMonth}
        selectedNation={selectedNation}
        minSales={minSales}
        excludeNew={excludeNew}
        availableMonths={availableMonths}
        onMonthChange={setSelectedMonth}
        onNationChange={setSelectedNation}
        onMinSalesChange={setMinSales}
        onExcludeNewChange={setExcludeNew}
      />

      <main className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                급상승 모델 TOP {Math.min(filteredModels.length, 20)}
              </h2>
              <p className="text-sm text-muted-foreground">
                전월 대비 판매 증가 점수 기준
              </p>
            </div>
            {!isLoading && modelsData && (
              <div className="text-sm text-muted-foreground">
                총 {modelsData.length}개 모델 중 {filteredModels.length}개 표시
              </div>
            )}
          </div>
        </div>

        <div className="flex items-start gap-2 p-3 rounded-lg bg-muted/50 mb-6">
          <Info className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
          <p className="text-sm text-muted-foreground">
            급상승 점수는 전월대비 판매량 증감(55%), 증감률(35%), 랭크 변화(10%)를 종합하여 산출됩니다.
            자세한 데이터는 "원문 보기" 버튼을 통해 다나와에서 확인하세요.
          </p>
        </div>

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              데이터를 불러오는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.
            </AlertDescription>
          </Alert>
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 9 }).map((_, i) => (
              <ModelCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredModels.length === 0 ? (
          <EmptyState onResetFilters={handleResetFilters} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredModels.map((model, index) => (
              <ModelCard key={model.id} model={model} index={index} />
            ))}
          </div>
        )}
      </main>

      <footer className="border-t mt-auto">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>
              본 서비스는 다나와 자동차 데이터를 기반으로 한 파생 지표를 제공합니다.
            </p>
            <p>
              판매실적 데이터 출처: KAMA/KAIDA (국산: 매월 1일, 수입: 15일경 갱신)
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
