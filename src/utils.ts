export const statusColors: Record<string, string> = {
  idle: 'text-gray-500 bg-gray-100 border-gray-200',
  received: 'text-blue-600 bg-blue-50 border-blue-200',
  understanding: 'text-indigo-600 bg-indigo-50 border-indigo-200',
  processing: 'text-blue-600 bg-blue-50 border-blue-200',
  partialReady: 'text-purple-600 bg-purple-50 border-purple-200',
  validating: 'text-teal-600 bg-teal-50 border-teal-200',
  needConfirm: 'text-yellow-600 bg-yellow-50 border-yellow-200',
  background: 'text-slate-600 bg-slate-100 border-slate-200',
  paused: 'text-orange-600 bg-orange-50 border-orange-200',
  failed: 'text-red-600 bg-red-50 border-red-200',
  completed: 'text-green-600 bg-green-50 border-green-200',
  cancelled: 'text-gray-500 bg-gray-100 border-gray-200',
};

export const statusDotColors: Record<string, string> = {
  idle: 'bg-gray-400',
  received: 'bg-blue-500',
  understanding: 'bg-indigo-500',
  processing: 'bg-blue-500 animate-pulse',
  partialReady: 'bg-purple-500',
  validating: 'bg-teal-500 animate-pulse',
  needConfirm: 'bg-yellow-500 animate-pulse',
  background: 'bg-slate-500',
  paused: 'bg-orange-500',
  failed: 'bg-red-500',
  completed: 'bg-green-500',
  cancelled: 'bg-gray-400',
};

export const getStateLabel = (state: string) => {
  const map: Record<string, string> = {
    idle: '未开始',
    received: '已收到指令',
    understanding: '理解任务中',
    processing: '处理中',
    partialReady: '初步结果',
    validating: '校验中',
    needConfirm: '需要确认',
    background: '后台运行中',
    paused: '已暂停',
    failed: '遇到问题',
    completed: '已完成',
    cancelled: '已取消',
  };
  return map[state] || state;
};
