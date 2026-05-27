import React from 'react';
import { AlertCircle, CheckCircle2, ChevronRight, CornerDownRight } from 'lucide-react';

export const ConfirmModal = ({ show, onConfirm, onCancel, content }: { show: boolean, onConfirm: () => void, onCancel: () => void, content: string }) => {
  if (!show) return null;
  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full m-4">
        <div className="flex items-center gap-3 text-yellow-600 mb-4">
          <AlertCircle className="w-6 h-6" />
          <h3 className="font-semibold text-lg">高风险操作确认</h3>
        </div>
        <p className="text-slate-600 mb-6">{content}</p>
        <div className="flex gap-3 justify-end">
          <button onClick={onCancel} className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-medium">取消修改</button>
          <button onClick={onConfirm} className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-medium">确认修改</button>
        </div>
      </div>
    </div>
  );
};

export const QuickResultModal = ({ show, onClose, content }: { show: boolean, onClose: () => void, content: string }) => {
  if (!show) return null;
  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full m-4">
        <h3 className="font-semibold text-lg mb-4 text-slate-800">简版临时结果</h3>
        <p className="text-slate-600 mb-6 p-3 bg-slate-50 rounded-lg border border-slate-100">{content || "暂无最新内容产生..."}</p>
        <div className="flex gap-3 justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-medium">关闭并继续查看</button>
        </div>
      </div>
    </div>
  );
};

export const AddRequirementModal = ({ show, onClose }: { show: boolean, onClose: () => void }) => {
  if (!show) return null;
  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full m-4">
        <h3 className="font-semibold text-lg mb-4 text-slate-800">补充要求</h3>
        <textarea className="w-full border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4 h-24" placeholder="输入新的指导方向..."></textarea>
        <div className="flex gap-3 justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-medium">取消</button>
          <button onClick={() => {
            alert("补充要求已记录，将影响后续生成方向！");
            onClose();
          }} className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-medium">提交补充</button>
        </div>
      </div>
    </div>
  );
};
