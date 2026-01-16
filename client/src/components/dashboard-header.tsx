import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./theme-toggle";
import { Car, TrendingUp, Filter, Calendar } from "lucide-react";
import type { AvailableMonth } from "@shared/schema";

interface DashboardHeaderProps {
  selectedMonth: string;
  selectedNation: "domestic" | "import";
  minSales: number;
  excludeNew: boolean;
  availableMonths: AvailableMonth[];
  onMonthChange: (month: string) => void;
  onNationChange: (nation: "domestic" | "import") => void;
  onMinSalesChange: (value: number) => void;
  onExcludeNewChange: (value: boolean) => void;
}

export function DashboardHeader({
  selectedMonth,
  selectedNation,
  minSales,
  excludeNew,
  availableMonths,
  onMonthChange,
  onNationChange,
  onMinSalesChange,
  onExcludeNewChange,
}: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">급상승 레이더</h1>
              <p className="text-sm text-muted-foreground">다나와 자동차 판매 트렌드</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-muted rounded-lg">
              <Button
                variant={selectedNation === "domestic" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => onNationChange("domestic")}
                data-testid="button-nation-domestic"
              >
                <Car className="h-4 w-4 mr-1.5" />
                국산
              </Button>
              <Button
                variant={selectedNation === "import" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => onNationChange("import")}
                data-testid="button-nation-import"
              >
                <Car className="h-4 w-4 mr-1.5" />
                수입
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <Select value={selectedMonth} onValueChange={onMonthChange}>
                <SelectTrigger className="w-[140px]" data-testid="select-month">
                  <SelectValue placeholder="월 선택" />
                </SelectTrigger>
                <SelectContent>
                  {availableMonths.map((month) => (
                    <SelectItem key={month.value} value={month.value} data-testid={`select-month-option-${month.value}`}>
                      {month.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <ThemeToggle />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 mt-4 pt-4 border-t border-border/50">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">필터</span>
          </div>

          <div className="flex items-center gap-3">
            <Label htmlFor="min-sales" className="text-sm whitespace-nowrap">
              최소 판매량
            </Label>
            <div className="flex items-center gap-3">
              <Slider
                id="min-sales"
                value={[minSales]}
                onValueChange={([value]) => onMinSalesChange(value)}
                min={0}
                max={1000}
                step={50}
                className="w-32"
                data-testid="slider-min-sales"
              />
              <Badge variant="secondary" className="min-w-[60px] justify-center">
                {minSales}대
              </Badge>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Switch
              id="exclude-new"
              checked={excludeNew}
              onCheckedChange={onExcludeNewChange}
              data-testid="switch-exclude-new"
            />
            <Label htmlFor="exclude-new" className="text-sm cursor-pointer">
              신규 진입 제외
            </Label>
          </div>
        </div>
      </div>
    </header>
  );
}
