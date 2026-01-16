import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, TrendingUp, TrendingDown, Minus, ArrowUp, ArrowDown, Hash } from "lucide-react";
import type { RadarModel } from "@shared/schema";

interface ModelCardProps {
  model: RadarModel;
  index: number;
}

export function ModelCard({ model, index }: ModelCardProps) {
  const isPositive = model.momAbs > 0;
  const isNegative = model.momAbs < 0;
  const isNeutral = model.momAbs === 0;
  const isNewEntry = model.prevSales === 0;

  const formatNumber = (num: number) => {
    return num.toLocaleString("ko-KR");
  };

  const formatPercent = (num: number) => {
    const sign = num > 0 ? "+" : "";
    return `${sign}${num.toFixed(1)}%`;
  };

  const formatChange = (num: number) => {
    const sign = num > 0 ? "+" : "";
    return `${sign}${formatNumber(num)}`;
  };

  return (
    <Card className="group hover-elevate active-elevate-2 transition-all duration-200" data-testid={`card-model-${model.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0 flex-1">
            <div className="flex-shrink-0 w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center">
              <span className="text-sm font-semibold text-primary">{index + 1}</span>
            </div>
            
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold text-foreground truncate" data-testid={`text-model-name-${model.id}`}>
                  {model.modelName}
                </h3>
                {isNewEntry && (
                  <Badge variant="secondary" className="text-xs px-1.5 py-0" data-testid={`badge-new-${model.id}`}>
                    NEW
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground mt-0.5" data-testid={`text-brand-${model.id}`}>
                {model.brand}
              </p>
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            asChild
            className="flex-shrink-0"
            data-testid={`button-danawa-link-${model.id}`}
          >
            <a href={model.danawaUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">판매량</p>
            <p className="text-lg font-semibold" data-testid={`text-sales-${model.id}`}>
              {formatNumber(model.sales)}
              <span className="text-xs font-normal text-muted-foreground ml-1">대</span>
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">전월대비</p>
            <div className={`flex items-center gap-1 ${isPositive ? "text-surge-positive" : isNegative ? "text-surge-negative" : "text-surge-neutral"}`}>
              {isPositive ? (
                <TrendingUp className="h-4 w-4 flex-shrink-0" />
              ) : isNegative ? (
                <TrendingDown className="h-4 w-4 flex-shrink-0" />
              ) : (
                <Minus className="h-4 w-4 flex-shrink-0" />
              )}
              <div className="flex flex-col" data-testid={`text-mom-${model.id}`}>
                <span className="text-sm font-semibold">{formatChange(model.momAbs)}대</span>
                <span className="text-xs">{isNewEntry ? "신규" : formatPercent(model.momPct)}</span>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">랭크 변화</p>
            <div className={`flex items-center gap-1 ${model.rankChange > 0 ? "text-surge-positive" : model.rankChange < 0 ? "text-surge-negative" : "text-surge-neutral"}`}>
              {model.rankChange > 0 ? (
                <ArrowUp className="h-4 w-4 flex-shrink-0" />
              ) : model.rankChange < 0 ? (
                <ArrowDown className="h-4 w-4 flex-shrink-0" />
              ) : (
                <Hash className="h-4 w-4 flex-shrink-0" />
              )}
              <div className="flex items-baseline gap-1" data-testid={`text-rank-${model.id}`}>
                <span className="text-sm font-semibold">
                  {model.rankChange > 0 ? `+${model.rankChange}` : model.rankChange === 0 ? "-" : model.rankChange}
                </span>
                <span className="text-xs text-muted-foreground">({model.rank}위)</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
