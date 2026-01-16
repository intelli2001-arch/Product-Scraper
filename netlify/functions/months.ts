import type { Handler } from "@netlify/functions";

const months = [
  { value: "2025-01-00", label: "2025년 1월" },
  { value: "2024-12-00", label: "2024년 12월" },
  { value: "2024-11-00", label: "2024년 11월" },
];

export const handler: Handler = async () => {
  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
    body: JSON.stringify(months),
  };
};
