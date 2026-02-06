
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DataManagePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('raw');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handlePreprocess = () => {
    setShowModal(false);
    setIsProcessing(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          setActiveTab('processed');
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const mockData = [
    { id: 'D001', type: '销量数据', warehouse: '中央仓', channel: '线上官方旗舰店', value: 1250, unit: '件', time: '2025-03-01' },
    { id: 'D002', type: '销量数据', warehouse: '华东前置仓', channel: '线上官方旗舰店', value: 820, unit: '件', time: '2025-03-01' },
    { id: 'D003', type: '库存数据', warehouse: '中央仓', channel: '线下礼品集采', value: 5000, unit: '件', time: '2025-03-01' },
    { id: 'D004', type: 'VOM数据', warehouse: '-', channel: '-', value: 25.5, unit: '元/件', time: '2025-03-01' },
  ];

  return (
    <div className="space-y-6 relative">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="flex border-b border-gray-100 px-6">
          <button
            onClick={() => setActiveTab('raw')}
            className={`px-6 py-4 text-sm font-medium relative ${activeTab === 'raw' ? 'text-blue-600' : 'text-gray-500'}`}
          >
            原始数据
            {activeTab === 'raw' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600"></div>}
          </button>
          <button
            onClick={() => setActiveTab('processed')}
            className={`px-6 py-4 text-sm font-medium relative ${activeTab === 'processed' ? 'text-blue-600' : 'text-gray-500'}`}
          >
            预处理数据
            {activeTab === 'processed' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600"></div>}
          </button>
        </div>

        <div className="p-6">
          <div className="flex flex-wrap gap-4 mb-6 items-center">
            <div className="flex gap-2">
              <input type="file" id="file-upload" className="hidden" />
              <label htmlFor="file-upload" className="px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700 transition-all text-sm font-medium">
                导入本地数据 (Excel/CSV)
              </label>
              <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all text-sm font-medium">同步系统数据</button>
            </div>
            
            <div className="flex items-center gap-4 ml-auto">
              <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none">
                <option>全部仓库</option>
                <option>中央仓</option>
                <option>前置仓</option>
              </select>
              <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none">
                <option>数据类型: 全部</option>
                <option>销量数据</option>
                <option>库存数据</option>
              </select>
              <button onClick={() => setShowModal(true)} className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all text-sm font-medium shadow-md">
                数据预处理分析
              </button>
            </div>
          </div>

          <div className="overflow-x-auto border border-gray-100 rounded-xl">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-gray-100">
                  <th className="px-6 py-4 font-semibold text-gray-600">数据ID</th>
                  <th className="px-6 py-4 font-semibold text-gray-600">数据类型</th>
                  <th className="px-6 py-4 font-semibold text-gray-600">仓库/渠道</th>
                  <th className="px-6 py-4 font-semibold text-gray-600">数据值</th>
                  <th className="px-6 py-4 font-semibold text-gray-600">采集时间</th>
                  <th className="px-6 py-4 font-semibold text-gray-600">操作</th>
                </tr>
              </thead>
              <tbody>
                {mockData.map(item => (
                  <tr key={item.id} className="border-b border-gray-50 hover:bg-slate-50">
                    <td className="px-6 py-4 font-mono text-gray-400">{item.id}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs">{item.type}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-gray-800">{item.warehouse}</span>
                        <span className="text-xs text-gray-400">{item.channel}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold">{item.value} {item.unit}</td>
                    <td className="px-6 py-4 text-gray-500">{item.time}</td>
                    <td className="px-6 py-4">
                      <button className="text-blue-600 hover:underline mr-3">查看</button>
                      <button className="text-red-400 hover:text-red-600">删除</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-10 right-10 flex gap-4">
        <button 
          onClick={() => navigate('/forecast')}
          className={`px-10 py-3 bg-blue-600 text-white rounded-xl shadow-xl font-bold hover:bg-blue-700 transition-all transform hover:-translate-y-1 ${activeTab !== 'processed' ? 'opacity-50 cursor-not-allowed' : ''}`}
          disabled={activeTab !== 'processed'}
        >
          开始预测分析 →
        </button>
      </div>

      {/* Preprocessing Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-[600px] rounded-2xl shadow-2xl p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">数据预处理配置</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">缺失值填补</label>
                <select className="w-full p-2 border border-gray-200 rounded-lg text-sm">
                  <option>均值填补</option>
                  <option>中位数填补</option>
                  <option>线性插值</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">异常值检测</label>
                <select className="w-full p-2 border border-gray-200 rounded-lg text-sm">
                  <option>3σ原则</option>
                  <option>IQR法则</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked readOnly className="rounded text-blue-600" />
                  <span className="text-sm text-gray-600">自动进行数据标准化与周期特征提取</span>
                </label>
              </div>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl mb-8">
              <p className="text-sm text-gray-500">待处理样本数: <span className="text-blue-600 font-bold">12,500</span></p>
              <p className="text-sm text-gray-500 mt-1">预计计算耗时: <span className="text-blue-600 font-bold">~2.5s</span></p>
            </div>
            <div className="flex justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="px-6 py-2 text-gray-500 font-medium">取消</button>
              <button onClick={handlePreprocess} className="px-8 py-2 bg-blue-600 text-white rounded-lg font-bold shadow-lg hover:bg-blue-700">立即开始</button>
            </div>
          </div>
        </div>
      )}

      {/* Loading Overlay */}
      {isProcessing && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-white/80 backdrop-blur-md">
          <div className="w-96 text-center">
            <h3 className="text-2xl font-bold text-blue-600 mb-4 italic">Processing Engine...</h3>
            <div className="h-4 bg-gray-100 rounded-full overflow-hidden border border-gray-200 shadow-inner">
              <div className="h-full bg-blue-600 transition-all duration-300" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="mt-4 text-gray-500 font-medium">正在执行数据预处理与特征工程 ({progress}%)</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataManagePage;
