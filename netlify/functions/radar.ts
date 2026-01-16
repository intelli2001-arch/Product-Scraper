import type { Handler } from "@netlify/functions";

interface RadarModel {
  id: string;
  modelName: string;
  brand: string;
  sales: number;
  prevSales: number;
  momAbs: number;
  momPct: number;
  rank: number;
  prevRank: number;
  rankChange: number;
  score: number;
  nation: "domestic" | "import";
  month: string;
  danawaUrl: string;
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

function generateSampleData(month: string, nation: "domestic" | "import"): RadarModel[] {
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

  const brands = nation === "domestic" ? domesticBrands : importBrands;
  const danawaParam = nation === "domestic" ? "domestic" : "export";
  const baseUrl = `https://auto.danawa.com/auto/?Month=${month}&Nation=${danawaParam}&Tab=Model&Work=record`;

  const models: RadarModel[] = [];
  const seed = month.split("-").reduce((a, b) => a + parseInt(b || "0", 10), 0) + (nation === "domestic" ? 0 : 1000);

  function seededRandom(seedVal: number): number {
    const x = Math.sin(seedVal) * 10000;
    return x - Math.floor(x);
  }

  let rankCounter = 1;
  brands.forEach((brandData, brandIndex) => {
    brandData.models.forEach((modelName, modelIndex) => {
      const seedVal = seed + brandIndex * 100 + modelIndex;
      const salesBase = nation === "domestic" ? 8000 : 3000;
      const sales = Math.floor(seededRandom(seedVal) * salesBase) + 500;
      const isNew = seededRandom(seedVal + 1) > (nation === "domestic" ? 0.85 : 0.8);
      const prevSales = isNew ? 0 : Math.floor(seededRandom(seedVal + 2) * (salesBase - 200)) + 300;
      const momAbs = sales - prevSales;
      const momPct = prevSales > 0 ? Math.min((momAbs / prevSales) * 100, 500) : 500;
      const prevRank = Math.floor(seededRandom(seedVal + 3) * 50) + 1;
      const rankChange = prevRank - rankCounter;

      const zMomAbs = momAbs / (nation === "domestic" ? 1000 : 500);
      const zMomPct = momPct / 100;
      const zRankChange = rankChange / 10;
      const score = 0.55 * zMomAbs + 0.35 * zMomPct + 0.10 * zRankChange;

      models.push({
        id: generateId(),
        modelName,
        brand: brandData.brand,
        sales,
        prevSales,
        momAbs,
        momPct,
        rank: rankCounter,
        prevRank,
        rankChange,
        score,
        nation,
        month,
        danawaUrl: baseUrl,
      });

      rankCounter++;
    });
  });

  models.sort((a, b) => b.score - a.score);
  models.forEach((model, idx) => {
    model.rank = idx + 1;
  });

  return models;
}

export const handler: Handler = async (event) => {
  const path = event.path.replace("/.netlify/functions/radar", "").replace("/api/radar", "");
  const segments = path.split("/").filter(Boolean);

  if (segments.length < 2) {
    return {
      statusCode: 400,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ error: "Missing month or nation parameter" }),
    };
  }

  const month = segments[0];
  const nation = segments[1] as "domestic" | "import";

  if (nation !== "domestic" && nation !== "import") {
    return {
      statusCode: 400,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ error: "Nation must be 'domestic' or 'import'" }),
    };
  }

  const models = generateSampleData(month, nation);

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
    body: JSON.stringify(models),
  };
};
