import type { RadarModel, AvailableMonth } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAvailableMonths(): Promise<AvailableMonth[]>;
  getRadarModels(month: string, nation: "domestic" | "import"): Promise<RadarModel[]>;
}

function generateSampleData(): Map<string, RadarModel[]> {
  const data = new Map<string, RadarModel[]>();
  
  const domesticBrands = [
    { brand: "현대", models: ["그랜저", "아반떼", "쏘나타", "투싼", "싼타페", "팰리세이드", "코나", "아이오닉 5", "아이오닉 6", "캐스퍼"] },
    { brand: "기아", models: ["K5", "K8", "K9", "쏘렌토", "카니발", "스포티지", "셀토스", "EV6", "EV9", "니로"] },
    { brand: "제네시스", models: ["G70", "G80", "G90", "GV60", "GV70", "GV80"] },
    { brand: "쌍용", models: ["토레스", "코란도", "렉스턴", "티볼리"] },
    { brand: "르노코리아", models: ["XM3", "QM6", "SM6", "아르카나"] },
  ];

  const importBrands = [
    { brand: "벤츠", models: ["E-Class", "S-Class", "GLE", "GLC", "A-Class", "C-Class", "EQS", "EQE"] },
    { brand: "BMW", models: ["3시리즈", "5시리즈", "7시리즈", "X3", "X5", "X7", "iX", "i4"] },
    { brand: "아우디", models: ["A4", "A6", "A8", "Q5", "Q7", "e-tron GT", "Q8 e-tron"] },
    { brand: "폭스바겐", models: ["티구안", "투아렉", "골프", "ID.4"] },
    { brand: "테슬라", models: ["Model 3", "Model Y", "Model S", "Model X"] },
    { brand: "볼보", models: ["XC60", "XC90", "S90", "EX30", "EX90"] },
    { brand: "렉서스", models: ["ES", "RX", "NX", "LS", "UX"] },
    { brand: "포르쉐", models: ["카이엔", "파나메라", "타이칸", "마칸"] },
  ];

  const months = [
    { value: "2025-01-00", label: "2025년 1월" },
    { value: "2024-12-00", label: "2024년 12월" },
    { value: "2024-11-00", label: "2024년 11월" },
  ];

  months.forEach((month) => {
    const domesticModels: RadarModel[] = [];
    let domesticRank = 1;
    
    domesticBrands.forEach((brandData) => {
      brandData.models.forEach((modelName) => {
        const sales = Math.floor(Math.random() * 8000) + 500;
        const prevSales = Math.random() > 0.15 ? Math.floor(Math.random() * 7000) + 300 : 0;
        const momAbs = sales - prevSales;
        const momPct = prevSales > 0 ? (momAbs / prevSales) * 100 : 500;
        const prevRank = Math.floor(Math.random() * 50) + 1;
        const rankChange = prevRank - domesticRank;
        
        const zMomAbs = momAbs / 1000;
        const zMomPct = Math.min(momPct, 500) / 100;
        const zRankChange = rankChange / 10;
        const score = 0.55 * zMomAbs + 0.35 * zMomPct + 0.10 * zRankChange;

        domesticModels.push({
          id: randomUUID(),
          modelName,
          brand: brandData.brand,
          sales,
          prevSales,
          momAbs,
          momPct: Math.min(momPct, 500),
          rank: domesticRank,
          prevRank,
          rankChange,
          score,
          nation: "domestic",
          month: month.value,
          danawaUrl: `https://auto.danawa.com/auto/?Month=${month.value}&Nation=domestic&Tab=Model&Work=record`,
        });
        domesticRank++;
      });
    });

    domesticModels.sort((a, b) => b.score - a.score);
    domesticModels.forEach((model, idx) => {
      model.rank = idx + 1;
    });

    data.set(`domestic-${month.value}`, domesticModels);

    const importModels: RadarModel[] = [];
    let importRank = 1;
    
    importBrands.forEach((brandData) => {
      brandData.models.forEach((modelName) => {
        const sales = Math.floor(Math.random() * 3000) + 100;
        const prevSales = Math.random() > 0.2 ? Math.floor(Math.random() * 2500) + 80 : 0;
        const momAbs = sales - prevSales;
        const momPct = prevSales > 0 ? (momAbs / prevSales) * 100 : 500;
        const prevRank = Math.floor(Math.random() * 40) + 1;
        const rankChange = prevRank - importRank;
        
        const zMomAbs = momAbs / 500;
        const zMomPct = Math.min(momPct, 500) / 100;
        const zRankChange = rankChange / 10;
        const score = 0.55 * zMomAbs + 0.35 * zMomPct + 0.10 * zRankChange;

        importModels.push({
          id: randomUUID(),
          modelName,
          brand: brandData.brand,
          sales,
          prevSales,
          momAbs,
          momPct: Math.min(momPct, 500),
          rank: importRank,
          prevRank,
          rankChange,
          score,
          nation: "import",
          month: month.value,
          danawaUrl: `https://auto.danawa.com/auto/?Month=${month.value}&Nation=export&Tab=Model&Work=record`,
        });
        importRank++;
      });
    });

    importModels.sort((a, b) => b.score - a.score);
    importModels.forEach((model, idx) => {
      model.rank = idx + 1;
    });

    data.set(`import-${month.value}`, importModels);
  });

  return data;
}

export class MemStorage implements IStorage {
  private radarData: Map<string, RadarModel[]>;
  private months: AvailableMonth[];

  constructor() {
    this.months = [
      { value: "2025-01-00", label: "2025년 1월" },
      { value: "2024-12-00", label: "2024년 12월" },
      { value: "2024-11-00", label: "2024년 11월" },
    ];
    this.radarData = generateSampleData();
  }

  async getAvailableMonths(): Promise<AvailableMonth[]> {
    return this.months;
  }

  async getRadarModels(month: string, nation: "domestic" | "import"): Promise<RadarModel[]> {
    const key = `${nation}-${month}`;
    return this.radarData.get(key) || [];
  }
}

export const storage = new MemStorage();
