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

const isDev = process.env.NODE_ENV === "development";

export const ORIGIN_URL = isDev ? "http://localhost:3000" : "";
