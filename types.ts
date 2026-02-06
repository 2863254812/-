
export enum Role {
  ADMIN = 'ADMIN',
  OPERATIONS = 'OPERATIONS',
  PROCUREMENT = 'PROCUREMENT',
  READONLY = 'READONLY'
}

export interface User {
  account: string;
  role: Role;
  token: string;
}

export interface Warehouse {
  warehouseId: string;
  warehouseName: string;
  type: 0 | 1; // 0: Central, 1: Front
  capacity: number;
  area: string;
}

export interface Channel {
  channelCode: string;
  channelName: string;
  serviceLevel: number;
  stockoutCost: number;
  allocationCost: number;
}

export interface ForecastItem {
  week: number;
  warehouseId: string;
  channelCode: string;
  forecastValue: number;
  confidenceLower: number;
  confidenceUpper: number;
}

export interface OptimizeResult {
  optimizeId: string;
  replenishList: any[];
  allocationList: any[];
}

export enum RiskLevel {
  NORMAL = 0,
  WARNING = 1,
  EMERGENCY = 2
}
