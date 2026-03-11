import { MAGICAL_TYPES } from "./constants";

export const getMagicalType = (magicalType: string) => {
  return MAGICAL_TYPES.find((type) => type.id === magicalType)?.icon;
};

export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(2)}M`;
  } else if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  } else return num.toString();
};

export const ORIGIN_URL =
  process.env.NEXT_PUBLIC_ORIGIN_URL || process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000"; // ✅ always a valid URL
