
import React from 'react';

export const COLORS = {
  primary: '#1677ff',
  success: '#52c41a',
  warning: '#faad14',
  error: '#f5222d',
  gray: '#8c8c8c',
  bg: '#f8fafc'
};

export const MOCK_WAREHOUSES = [
  { warehouseId: "RDC001", warehouseName: "中央仓", type: 0, capacity: 100000, area: "上海" },
  { warehouseId: "FDC001", warehouseName: "华东前置仓", type: 1, capacity: 50000, area: "杭州" },
  { warehouseId: "FDC002", warehouseName: "华北前置仓", type: 1, capacity: 40000, area: "北京" },
  { warehouseId: "FDC003", warehouseName: "华南前置仓", type: 1, capacity: 60000, area: "广州" }
];

export const MOCK_CHANNELS = [
  { channelCode: "C1", channelName: "线上官方旗舰店", serviceLevel: 95, stockoutCost: 50.00, allocationCost: 2.00 },
  { channelCode: "C2", channelName: "线下礼品集采", serviceLevel: 90, stockoutCost: 30.00, allocationCost: 3.00 },
  { channelCode: "C3", channelName: "社交电商", serviceLevel: 85, stockoutCost: 40.00, allocationCost: 1.50 },
  { channelCode: "C4", channelName: "大型商超", serviceLevel: 92, stockoutCost: 35.00, allocationCost: 2.50 }
];
