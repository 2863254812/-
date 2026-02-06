
import React, { useState } from 'react';
import { MOCK_WAREHOUSES, MOCK_CHANNELS } from '../constants';

const ConfigPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('warehouse');
  const [warehouses, setWarehouses] = useState(MOCK_WAREHOUSES);
  const [channels, setChannels] = useState(MOCK_CHANNELS);

  const tabs = [
    { id: 'warehouse', label: '仓库配置' },
    { id: 'channel', label: '渠道配置' },
    { id: 'permission', label: '权限管理' },
    { id: 'interface', label: '接口配置' },
  ];

  const handleSave = () => {
    alert('配置已保存成功！');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 min-h-[600px] flex flex-col">
      {/* Tabs */}
      <div className="flex border-b border-gray-100 px-6">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-4 text-sm font-medium transition-all relative ${
              activeTab === tab.id ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600"></div>
            )}
          </button>
        ))}
      </div>

      <div className="p-6 flex-1">
        {activeTab === 'warehouse' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-800">仓库基础参数配置</h2>
              <button className="px-4 py-2 border border-gray-200 rounded text-sm hover:bg-gray-50">批量导入</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-y border-gray-100">
                    <th className="px-4 py-3 font-semibold text-gray-600">仓库ID</th>
                    <th className="px-4 py-3 font-semibold text-gray-600">仓库名称</th>
                    <th className="px-4 py-3 font-semibold text-gray-600">仓库类型</th>
                    <th className="px-4 py-3 font-semibold text-gray-600">库容 (件)</th>
                    <th className="px-4 py-3 font-semibold text-gray-600">所在区域</th>
                    <th className="px-4 py-3 font-semibold text-gray-600">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {warehouses.map((w, idx) => (
                    <tr key={w.warehouseId} className="border-b border-gray-50 hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-4 font-mono text-gray-400">{w.warehouseId}</td>
                      <td className="px-4 py-4">
                        <input
                          type="text"
                          defaultValue={w.warehouseName}
                          className="w-full bg-transparent border-none focus:ring-1 focus:ring-blue-100 rounded px-1"
                        />
                      </td>
                      <td className="px-4 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          w.type === 0 ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'
                        }`}>
                          {w.type === 0 ? '中央仓' : '前置仓'}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <input
                          type="number"
                          defaultValue={w.capacity}
                          className="w-full bg-transparent border-none focus:ring-1 focus:ring-blue-100 rounded px-1"
                        />
                      </td>
                      <td className="px-4 py-4">
                        <input
                          type="text"
                          defaultValue={w.area}
                          className="w-full bg-transparent border-none focus:ring-1 focus:ring-blue-100 rounded px-1"
                        />
                      </td>
                      <td className="px-4 py-4">
                        <button className="text-blue-600 hover:underline">编辑</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'channel' && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-gray-800">全渠道业务参数配置</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-y border-gray-100">
                    <th className="px-4 py-3 font-semibold text-gray-600">渠道编码</th>
                    <th className="px-4 py-3 font-semibold text-gray-600">渠道名称</th>
                    <th className="px-4 py-3 font-semibold text-gray-600">服务水平目标 (%)</th>
                    <th className="px-4 py-3 font-semibold text-gray-600">缺货成本 (元/件)</th>
                    <th className="px-4 py-3 font-semibold text-gray-600">调拨成本 (元/件/km)</th>
                    <th className="px-4 py-3 font-semibold text-gray-600">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {channels.map(c => (
                    <tr key={c.channelCode} className="border-b border-gray-50 hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-4 font-mono text-gray-400">{c.channelCode}</td>
                      <td className="px-4 py-4">{c.channelName}</td>
                      <td className="px-4 py-4">{c.serviceLevel}%</td>
                      <td className="px-4 py-4">¥{c.stockoutCost}</td>
                      <td className="px-4 py-4">¥{c.allocationCost}</td>
                      <td className="px-4 py-4">
                        <button className="text-blue-600 hover:underline">编辑</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'interface' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 border border-gray-100 rounded-xl bg-slate-50">
              <h3 className="font-bold text-gray-800 mb-4">财务系统 ERP 接口</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">接口地址</label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-200 rounded text-sm" placeholder="https://erp.enterprise.com/api/v1" />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">API Key</label>
                  <input type="password" value="********" className="w-full px-3 py-2 border border-gray-200 rounded text-sm" />
                </div>
                <button className="w-full py-2 bg-gray-200 hover:bg-gray-300 rounded text-sm font-medium transition-colors">测试连通性</button>
              </div>
            </div>
            <div className="p-6 border border-gray-100 rounded-xl bg-slate-50">
              <h3 className="font-bold text-gray-800 mb-4">供应商 WMS 系统接口</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">接口地址</label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-200 rounded text-sm" placeholder="https://wms.supplier.com/api/v1" />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Auth Token</label>
                  <input type="password" value="********" className="w-full px-3 py-2 border border-gray-200 rounded text-sm" />
                </div>
                <button className="w-full py-2 bg-gray-200 hover:bg-gray-300 rounded text-sm font-medium transition-colors">测试连通性</button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 border-t border-gray-100 bg-slate-50 flex justify-end gap-3 rounded-b-xl">
        <button onClick={handleSave} className="px-8 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow-md transition-all">
          保存所有配置
        </button>
        <button className="px-8 py-2.5 bg-white border border-gray-200 text-gray-600 rounded-lg font-bold hover:bg-gray-50 transition-all">
          取消
        </button>
      </div>
    </div>
  );
};

export default ConfigPage;
