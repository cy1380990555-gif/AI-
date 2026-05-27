import React from 'react';
import { TimelineNode, TaskStatus } from '../types';
import { statusColors, statusDotColors, getStateLabel } from '../utils';
import { Map, Zap, CheckCircle2, AlertCircle, PlayCircle, HardDrive, Smartphone, Volume2, Lightbulb } from 'lucide-react';

export const StageProgress = ({ stages, activeStage, status }: { stages: string[], activeStage: number, status: string }) => {
  return (
    <div className="flex items-center w-full justify-between mt-4 mb-6 relative">
      <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2 z-0"></div>
      {stages.map((stage, idx) => {
        let nodeClass = "bg-white border-2 border-gray-300 text-gray-400";
        let textClass = "text-gray-400 font-medium";

        if (idx < activeStage || status === 'completed') {
           nodeClass = "bg-green-500 border-2 border-green-500 text-white";
           textClass = "text-green-600 font-semibold";
        } else if (idx === activeStage) {
           if (status === 'failed' || status === 'paused' || status === 'cancelled') {
             nodeClass = "bg-red-500 border-2 border-red-500 text-white";
             textClass = "text-red-500 font-semibold";
           } else if (status === 'needConfirm') {
             nodeClass = "bg-yellow-500 border-2 border-yellow-500 text-white animate-pulse";
             textClass = "text-yellow-600 font-semibold";
           } else {
             nodeClass = "bg-white border-2 border-blue-500 text-blue-500";
             textClass = "text-blue-600 font-semibold";
           }
        }

        return (
          <div key={idx} className="relative z-10 flex flex-col items-center gap-2">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${nodeClass}`}>
              {(idx < activeStage || status === 'completed') ? '✓' : (idx + 1)}
            </div>
            <span className={`text-xs whitespace-nowrap ${textClass}`}>{stage}</span>
          </div>
        );
      })}
    </div>
  );
};

export const HardwarePanel = ({ hwStatus, devStatus }: { hwStatus?: string, devStatus?: string }) => {
  if (!hwStatus && !devStatus) return null;
  const hwItems = hwStatus?.split('；').filter(Boolean) || [];
  const devItems = devStatus?.split('、').filter(Boolean) || [];

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-4">
      <h4 className="text-sm font-semibold text-slate-700 flex items-center gap-2 mb-3">
        <HardDrive className="w-4 h-4" /> 硬件联动状态
      </h4>
      <div className="grid grid-cols-3 gap-3 mb-4">
        {hwItems.map((item, i) => {
          const [key, val] = item.split('：');
          const Icon = key.includes('灯光') ? Lightbulb : (key.includes('声音') ? Volume2 : Smartphone);
          return (
            <div key={i} className="flex flex-col bg-white p-2 rounded border border-slate-100 shadow-sm">
              <span className="text-xs text-slate-500 mb-1 flex items-center gap-1"><Icon className="w-3 h-3"/>{key}</span>
              <span className="text-sm font-medium text-slate-800">{val}</span>
            </div>
          )
        })}
      </div>
      {devItems.length > 0 && (
        <div className="text-sm border-t border-slate-200 pt-3">
          <div className="grid grid-cols-2 gap-2">
             {devItems.map((item, i) => {
               // infer status from string
               let color = 'bg-gray-300';
               if (item.includes('已关闭') || item.includes('已打开') || item.includes('已完成')) color = 'bg-green-500';
               else if (item.includes('正在')) color = 'bg-blue-500 animate-pulse';
               else if (item.includes('无响应')) color = 'bg-red-500';
               
               return (
                 <div key={i} className="flex items-center gap-2 text-slate-600 text-xs">
                   <div className={`w-2 h-2 rounded-full ${color}`}></div>
                   {item}
                 </div>
               )
             })}
          </div>
        </div>
      )}
    </div>
  )
}

export const MapPanel = ({ mapStatus }: { mapStatus?: string }) => {
  if (!mapStatus) return null;
  const items = mapStatus.split('；').filter(Boolean);
  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
      <h4 className="text-sm font-semibold text-green-700 flex items-center gap-2 mb-3">
        <Map className="w-4 h-4" /> 空间认知地图
      </h4>
      <div className="bg-white rounded border border-green-100 p-3 shadow-inner flex flex-col gap-2">
         {items.map((item, i) => (
           <div key={i} className="text-sm text-slate-700 border-b border-gray-50 pb-1 last:border-0 last:pb-0 font-mono text-xs">
             {item}
           </div>
         ))}
         <div className="mt-2 h-16 w-full bg-slate-100 rounded flex overflow-hidden">
            <div className="flex-1 border-r border-white bg-green-200 flex items-center justify-center text-green-800 text-xs font-bold font-mono">客厅</div>
            <div className="flex-1 border-r border-white bg-green-100 flex items-center justify-center text-green-700 text-xs font-bold font-mono">餐厅</div>
            <div className="flex-1 bg-slate-200 flex items-center justify-center text-slate-500 text-xs font-bold font-mono">卧室</div>
         </div>
      </div>
    </div>
  )
}
