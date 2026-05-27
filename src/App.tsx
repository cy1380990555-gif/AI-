import React, { useState, useEffect, useRef, Component, ErrorInfo, ReactNode } from 'react';
import { SCENARIOS } from './data';
import { TaskStatus, TimelineNode } from './types';
import { statusColors, statusDotColors, getStateLabel } from './utils';
import { StageProgress, HardwarePanel, MapPanel } from './components/SpecificPanels';
import { ConfirmModal, QuickResultModal, AddRequirementModal } from './components/Modals';
import { Activity, Play, RotateCcw, AlertTriangle, FastForward, Info, Layers, Eye, PlusCircle, Maximize2, XCircle, CheckCircle2, ChevronDown, Monitor, Cpu, Download } from 'lucide-react';

class ErrorBoundary extends Component<{children: ReactNode}, {hasError: boolean, error: Error | null}> {
  constructor(props: {children: ReactNode}) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Caught in ErrorBoundary: ", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-8 text-center">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-red-100 max-w-lg w-full">
            <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-slate-800 mb-2">应用出现了意料之外的错误</h2>
            <p className="text-slate-600 text-sm mb-6">这通常是由于浏览器兼容性或渲染逻辑引发的问题。</p>
            <div className="bg-slate-100 p-4 rounded text-left overflow-auto text-xs font-mono text-red-600 mb-6 max-h-48">
               {this.state.error?.toString()}
            </div>
            <button 
               onClick={() => window.location.reload()}
               className="btn-primary bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors"
            >
               重新加载页面
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function AppWrapper() {
  return (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
}

function App() {
  const [activeScenarioId, setActiveScenarioId] = useState(SCENARIOS[0].id);
  
  const currentScenario = SCENARIOS.find(s => s.id === activeScenarioId)!;
  const timeline = currentScenario.timeline;
  
  const [currentSecond, setCurrentSecond] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [status, setStatus] = useState<TaskStatus>('idle');
  
  // Need to track current node that applies to current time
  const [currentNode, setCurrentNode] = useState<TimelineNode | null>(null);
  
  // Modals state
  const [showConfirm, setShowConfirm] = useState(false);
  const [showQuickResult, setShowQuickResult] = useState(false);
  const [showAddReq, setShowAddReq] = useState(false);
  const [isBackground, setIsBackground] = useState(false);
  const [forceFailed, setForceFailed] = useState(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPlaying && !forceFailed) {
      timerRef.current = setInterval(() => {
        setCurrentSecond(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, forceFailed]);

  // Derive current state from time
  useEffect(() => {
    if (status === 'idle' || forceFailed || status === 'cancelled') return;
    
    // Find the latest node that is <= currentSecond
    const sorted = [...timeline].sort((a, b) => b.second - a.second);
    const activeNode = sorted.find(n => n.second <= currentSecond);
    if (activeNode && activeNode !== currentNode) {
      setCurrentNode(activeNode);
      if (status !== 'needConfirm' && status !== 'paused' && status !== 'failed') {
         // Pause if needConfirm is hit
         if (activeNode.status === 'needConfirm') {
            setIsPlaying(false);
            setShowConfirm(true);
            setStatus('needConfirm');
         } else if (activeNode.status === 'completed') {
            setIsPlaying(false);
            setStatus('completed');
         } else {
            setStatus(activeNode.status);
         }
      }
    }
  }, [currentSecond, timeline, status, forceFailed, currentNode]);

  const startTask = () => {
    if (status === 'idle' || status === 'paused' || status === 'failed' || status === 'cancelled') {
       if (status === 'idle') {
           setCurrentSecond(0);
           setCurrentNode(timeline[0]);
       }
       setForceFailed(false);
       setStatus('received');
       setIsPlaying(true);
       setIsBackground(false);
    }
  };

  const resetTask = () => {
    setIsPlaying(false);
    setCurrentSecond(0);
    setStatus('idle');
    setCurrentNode(null);
    setForceFailed(false);
    setIsBackground(false);
  };

  const simulateFailure = () => {
    if (status !== 'idle' && status !== 'completed') {
       setIsPlaying(false);
       setForceFailed(true);
       setStatus('failed');
    }
  };

  const skipToEnd = () => {
    const lastNode = timeline[timeline.length - 1];
    setCurrentSecond(lastNode.second);
    setCurrentNode(lastNode);
    setStatus('completed');
    setIsPlaying(false);
    setForceFailed(false);
  };
  
  const handleConfirm = () => {
    setShowConfirm(false);
    setStatus('processing');
    const nextNode = timeline.find(n => n.second > currentSecond);
    if (nextNode) {
      setCurrentSecond(nextNode.second);
    } else {
      setCurrentSecond(prev => prev + 1);
    }
    setIsPlaying(true);
  };
  
  const handleCancelConfirm = () => {
    setShowConfirm(false);
    setStatus('paused');
    setIsPlaying(false);
  };

  const cancelTask = () => {
    setIsPlaying(false);
    setStatus('cancelled');
    setForceFailed(false);
  };

  const softwareScenarios = SCENARIOS.filter(s => s.type === 'software');
  const hardwareScenarios = SCENARIOS.filter(s => s.type === 'hardware');

  const bgStyle = "bg-[#f9fafb] min-h-screen font-sans text-slate-800 flex flex-col";

  return (
    <div className={bgStyle}>
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-40">
        <div>
          <h1 className="text-xl font-bold flex items-center gap-2 text-slate-800">
            <Activity className="w-5 h-5 text-indigo-600" />
            AI 长任务动态状态展示系统
          </h1>
          <p className="text-xs text-slate-500 mt-1">把无聊 Loading 改造成可理解、可感知、可接管的 AI 工作状态</p>
        </div>
        {isBackground && (
          <div className="animate-pulse flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-100 text-sm font-medium">
            <Layers className="w-4 h-4"/> 任务正在后台运行...
          </div>
        )}
      </header>

      <div className="flex flex-1 max-w-7xl mx-auto w-full py-8 px-4 gap-8 relative items-start">
        {/* Sidebar Grouped by Category */}
        <aside className="w-72 shrink-0 flex flex-col gap-6 sticky top-24">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">
              <Monitor className="w-4 h-4" /> 软件场景
            </div>
            <div className="flex flex-col gap-2 relative before:absolute before:left-3 before:top-2 before:bottom-4 before:w-px before:bg-slate-200 pl-8">
              {softwareScenarios.map(s => (
                <button key={s.id} onClick={() => { setActiveScenarioId(s.id); resetTask(); }} 
                   className={`text-left p-3 rounded-lg border transition-all relative group ${
                     s.id === activeScenarioId 
                       ? 'bg-white border-indigo-500 shadow-sm ring-1 ring-indigo-500' 
                       : 'bg-transparent border-transparent hover:bg-white hover:border-slate-200'
                   }`}>
                   <div className={`absolute -left-5 w-5 h-px top-1/2 -translate-y-1/2 ${s.id === activeScenarioId ? 'bg-indigo-500' : 'bg-slate-200 group-hover:bg-slate-300 transition-colors'}`}></div>
                   <div className={`absolute -left-6 w-2 h-2 rounded-full top-1/2 -translate-y-1/2 border-2 bg-white ${s.id === activeScenarioId ? 'border-indigo-500' : 'border-slate-300'}`}></div>
                   <div className={`font-medium text-sm ${s.id === activeScenarioId ? 'text-indigo-700' : 'text-slate-700'}`}>{s.name}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">
              <Cpu className="w-4 h-4" /> 硬件场景
            </div>
            <div className="flex flex-col gap-2 relative before:absolute before:left-3 before:top-2 before:bottom-4 before:w-px before:bg-slate-200 pl-8">
              {hardwareScenarios.map(s => (
                <button key={s.id} onClick={() => { setActiveScenarioId(s.id); resetTask(); }} 
                   className={`text-left p-3 rounded-lg border transition-all relative group ${
                     s.id === activeScenarioId 
                       ? 'bg-white border-indigo-500 shadow-sm ring-1 ring-indigo-500' 
                       : 'bg-transparent border-transparent hover:bg-white hover:border-slate-200'
                   }`}>
                   <div className={`absolute -left-5 w-5 h-px top-1/2 -translate-y-1/2 ${s.id === activeScenarioId ? 'bg-indigo-500' : 'bg-slate-200 group-hover:bg-slate-300 transition-colors'}`}></div>
                   <div className={`absolute -left-6 w-2 h-2 rounded-full top-1/2 -translate-y-1/2 border-2 bg-white ${s.id === activeScenarioId ? 'border-indigo-500' : 'border-slate-300'}`}></div>
                   <div className={`font-medium text-sm ${s.id === activeScenarioId ? 'text-indigo-700' : 'text-slate-700'}`}>{s.name}</div>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Area */}
        <main className="flex-1 max-w-4xl flex flex-col gap-6 pb-32">
          
          {/* User Input & AI Understanding Card */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
             <div className="p-6 border-b border-slate-100 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0 border border-slate-200">
                    <span className="text-slate-500 text-sm font-semibold">User</span>
                </div>
                <div>
                    <h2 className="text-lg font-bold text-slate-800 mb-2 leading-snug">{currentScenario.userInput}</h2>
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                        Task: <span className="font-semibold text-slate-600">{currentScenario.taskTitle}</span>
                    </div>
                </div>
             </div>
             
             {status !== 'idle' && (
               <div className="p-6 bg-slate-50/50 flex items-start gap-4 animate-in slide-in-from-top-4 duration-300">
                  <div className={`w-10 h-10 rounded-full bg-${currentScenario.themeColor}-100 flex items-center justify-center shrink-0 border border-${currentScenario.themeColor}-200`}>
                      <Activity className={`w-5 h-5 text-${currentScenario.themeColor}-600`} />
                  </div>
                  <div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">System Initializing</div>
                      <p className="text-slate-700 text-sm leading-relaxed">{currentScenario.aiUnderstanding}</p>
                  </div>
               </div>
             )}
          </section>

          {/* Dynamic Status Display Area */}
          {status !== 'idle' && currentNode && (
             <section className="flex flex-col gap-6 animate-in fade-in duration-500">
                {/* Minimal Tool State Container */}
                <div className={`rounded-2xl border bg-white p-6 shadow-sm`}>
                   
                   {/* Top StatusBar */}
                   <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-100">
                      <div className="flex items-center gap-3">
                         <div className="relative flex items-center justify-center w-5 h-5">
                            {status === 'failed' ? <XCircle className="w-5 h-5 text-red-500" /> : 
                             status === 'completed' ? <CheckCircle2 className="w-5 h-5 text-green-500" /> :
                             <div className={`w-2.5 h-2.5 rounded-full ${statusDotColors[status] || 'bg-slate-400'} ring-4 ring-${currentScenario.themeColor}-50`}></div>
                            }
                         </div>
                         <h3 className="text-[15px] font-semibold text-slate-800">
                           {status === 'failed' ? '遇到未知异常，已终止' : 
                            status === 'cancelled' ? '任务已被手动取消' :
                            status === 'paused' ? '等待用户进一步操作' :
                            currentNode.dynamicText}
                         </h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">{getStateLabel(status)}</span>
                        <div className="text-sm px-2 py-0.5 rounded bg-slate-100 font-mono font-medium text-slate-600">
                           {currentSecond}s
                        </div>
                      </div>
                   </div>

                   {/* Stage Progress (Minimal) */}
                   <StageProgress stages={currentScenario.stages} activeStage={currentNode.activeStage} status={status} />

                   {/* Conditional Status Messages */}
                   {status === 'failed' && (
                     <div className="bg-red-50/50 p-4 rounded-xl border border-red-100 mt-6 text-sm text-red-800 flex items-start gap-3">
                       <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
                       <div>
                           <p className="font-semibold mb-1">执行中止 (ErrCode: ACT_TIMEOUT)</p>
                           <p className="opacity-90">当前阶段网络连接失效或资源请求超时，部分中间态数据可能已被销毁。</p>
                           <div className="flex gap-3 mt-4">
                              <button onClick={startTask} className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded text-xs font-medium">重试报错节点</button>
                              <button onClick={resetTask} className="px-4 py-1.5 bg-transparent border border-red-200 text-red-600 hover:bg-red-50 rounded text-xs font-medium">放弃整体操作</button>
                           </div>
                       </div>
                     </div>
                   )}

                   {status === 'cancelled' && (
                     <div className="text-sm text-slate-500 mt-6 font-medium p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-3">
                        <Info className="w-5 h-5 text-slate-400" />
                        操作已中止。当前进度已锁定，将不再继续执行。你可以重置列表重新开局。
                     </div>
                   )}

                   {/* Intermediate Tool Outputs */}
                   {(status === 'processing' || status === 'partialReady' || status === 'validating' || status === 'completed') && (
                     <div className="mt-8 flex flex-col gap-5">
                        
                        {/* Creative Image Placeholder with minimalist styling */}
                        {currentScenario.id === 's3' && status !== 'completed' && currentNode.partialResult && (
                          <div className="w-full h-48 bg-slate-900 rounded-xl border border-slate-800 shadow-inner flex items-center justify-center p-4 overflow-hidden relative">
                             <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-fuchsia-500/20 mix-blend-overlay"></div>
                             <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxjaXJjbGUgY3g9IjEiIGN5PSIxIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L3N2Zz4=')] opacity-50"></div>
                             <div className="relative z-10 text-white text-[13px] font-mono leading-relaxed max-w-sm text-center">
                               {currentNode.partialResult}
                             </div>
                             {status === 'processing' && <div className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent w-full animate-in slide-in-from-left duration-1000 repeat-infinite"></div>}
                          </div>
                        )}

                        {/* Standard Intermediate Output */}
                        {currentNode.partialResult && currentScenario.id !== 's3' && status !== 'completed' && (
                          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-[13px] leading-relaxed text-slate-600 font-mono shadow-sm">
                             <div className="flex items-center gap-2 mb-2 pb-2 border-b border-slate-200">
                               <Layers className="w-3.5 h-3.5 text-slate-400" /> 
                               <span className="font-semibold uppercase tracking-wider text-slate-500 text-[10px]">Processing Context</span>
                             </div>
                             {currentNode.partialResult}
                          </div>
                        )}

                        {/* Semantic Evidence Links */}
                        {currentNode.evidence && (
                          <div className="bg-indigo-50 border border-indigo-100 p-3.5 rounded-lg text-xs text-indigo-700 flex items-start gap-2 shadow-sm">
                            <Info className="w-4 h-4 shrink-0 mt-0.5" />
                            <span className="leading-relaxed"><strong>引用溯源:</strong> {currentNode.evidence}</span>
                          </div>
                        )}

                        <HardwarePanel hwStatus={currentNode.hardwareStatus} devStatus={currentNode.deviceStatus} />
                        <MapPanel mapStatus={currentNode.mapStatus} />

                        {currentNode.actions && status === 'partialReady' && (
                           <div className="flex gap-2 mt-2">
                             {currentNode.actions.map((act, i) => (
                                <button key={i} className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 hover:border-slate-300 transition-colors">
                                  {act}
                                </button>
                             ))}
                           </div>
                        )}
                     </div>
                   )}

                   {/* Complete View (Final Generated Result) */}
                   {status === 'completed' && (
                     <div className="bg-[#fbfcff] p-6 rounded-xl border border-blue-100 shadow-sm mt-6 animate-in zoom-in-95 duration-500 flex flex-col gap-5">
                        <div className="flex items-center gap-2 text-blue-600 mb-2">
                           <CheckCircle2 className="w-5 h-5" />
                           <h4 className="font-semibold text-sm">最终执行结果</h4>
                        </div>
                        <p className="text-slate-800 leading-relaxed text-sm">{currentNode.finalResult}</p>
                        
                        {currentNode.highlights && currentNode.highlights.length > 0 && (
                          <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm">
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-3 block">Extraction Highlights</span>
                            <div className="grid gap-2">
                              {currentNode.highlights.map((hl, i) => (
                                  <div key={i} className="flex items-start gap-2 text-[13px] text-slate-600 font-medium">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-300 shrink-0 mt-1.5"></div>
                                    <span className="leading-tight">{hl}</span>
                                  </div>
                              ))}
                            </div>
                          </div>
                        )}
                     </div>
                   )}
                </div>

                {/* Granular Control Actions */}
                {status !== 'completed' && status !== 'failed' && status !== 'cancelled' && currentScenario.id !== 's5' && currentScenario.id !== 's6' && (
                  <div className="flex flex-wrap gap-2 px-1">
                     <button onClick={() => setShowQuickResult(true)} className="flex items-center gap-1.5 px-4 py-2 bg-white rounded-md border border-slate-200 hover:bg-slate-50 text-xs text-slate-600 transition-colors shadow-sm font-medium">
                        <Eye className="w-3.5 h-3.5 text-slate-400"/> 查看临时快照
                     </button>
                     <button onClick={() => setIsBackground(!isBackground)} className="flex items-center gap-1.5 px-4 py-2 bg-white rounded-md border border-slate-200 hover:bg-slate-50 text-xs text-slate-600 transition-colors shadow-sm font-medium">
                        <Layers className="w-3.5 h-3.5 text-slate-400"/> 切至后台驻留
                     </button>
                     <button onClick={() => setShowAddReq(true)} className="flex items-center gap-1.5 px-4 py-2 bg-white rounded-md border border-slate-200 hover:bg-slate-50 text-xs text-slate-600 transition-colors shadow-sm font-medium">
                        <PlusCircle className="w-3.5 h-3.5 text-slate-400"/> 补充分支要求
                     </button>
                     <div className="flex-1"></div>
                     <button onClick={cancelTask} className="flex items-center gap-1.5 px-4 py-2 bg-white rounded-md border border-red-100 hover:bg-red-50 text-xs text-red-500 transition-colors shadow-sm font-medium">
                        <XCircle className="w-3.5 h-3.5 text-red-400"/> 强制中断任务
                     </button>
                  </div>
                )}
             </section>
          )}

          {status === 'idle' && (
             <div className="flex flex-col items-center justify-center p-12 py-32 text-slate-400 rounded-2xl bg-white border border-slate-100 shadow-sm animate-in fade-in zoom-in-95">
               <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4">
                  <Activity className="w-8 h-8 text-blue-300"/>
               </div>
               <h3 className="text-lg font-semibold text-slate-600 mb-1">系统已就绪</h3>
               <p className="text-sm">点击下方「开始运行」按钮启动当前选定的场景流</p>
             </div>
          )}
        </main>
      </div>

      {/* Persistent Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 p-4 shadow-[0_-4px_16px_rgba(0,0,0,0.02)] z-50 flex justify-center">
        <div className="flex flex-wrap items-center justify-center gap-3 max-w-4xl w-full">
          <button onClick={startTask} disabled={isPlaying || status === 'completed'} className="btn-primary hover:bg-indigo-700 bg-indigo-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition-all h-10 w-36 justify-center">
             {isPlaying ? <><div className="w-2 h-2 bg-white rounded-full animate-ping"></div> {currentSecond}s</> : <><Play className="w-4 h-4"/> 开始运行</>}
          </button>
          <button onClick={resetTask} className="btn-secondary bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm transition-all h-10">
             <RotateCcw className="w-4 h-4"/> 重置
          </button>
          <button onClick={simulateFailure} disabled={status === 'idle' || status === 'completed' || status === 'failed'} className="btn-danger bg-white border border-red-200 hover:bg-red-50 text-red-600 px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition-all h-10">
             <AlertTriangle className="w-4 h-4"/> 模拟故障
          </button>
          <button onClick={skipToEnd} disabled={status === 'idle' || status === 'completed'} className="btn-secondary bg-slate-800 hover:bg-slate-900 text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition-all h-10">
             <FastForward className="w-4 h-4"/> 倍速跳过
          </button>
          <button 
            onClick={async () => {
              try {
                const res = await fetch('/demo.html');
                if (!res.ok) throw new Error('Fetch failed');
                const text = await res.text();
                const blob = new Blob([text], { type: 'text/html' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'demo.html';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
              } catch (e) {
                alert('下载失败，请稍后重试或右键“另存为”');
                console.error(e);
              }
            }} 
            className="ml-4 bg-emerald-500 hover:bg-emerald-600 border border-emerald-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm transition-all h-10 whitespace-nowrap"
          >
             <Download className="w-4 h-4"/> 下载单文件版
          </button>
        </div>
      </div>

      {/* Background Task Floating Bar (if active) */}
      {isBackground && (status !== 'idle' && status !== 'completed' && status !== 'cancelled') && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-5 py-3 rounded-full shadow-2xl z-50 flex justify-between items-center animate-in slide-in-from-bottom-8 duration-300 gap-6">
           <div className="flex items-center gap-3">
             <div className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-ping"></div>
             <span className="text-sm font-medium">任务正在后台静默执行中 ( {currentSecond}s )</span>
           </div>
           <button onClick={() => setIsBackground(false)} className="px-3 py-1 bg-slate-700 hover:bg-slate-600 text-white rounded-md text-xs font-semibold transition-colors">
              切回前台
           </button>
        </div>
      )}

      {/* Modals */}
      <ConfirmModal show={showConfirm} onConfirm={handleConfirm} onCancel={handleCancelConfirm} content="AI 即将修改 src/components/LoginForm.tsx 中的表单校验逻辑。该操作会改变登录页表单行为。修改后将运行测试验证。" />
      <QuickResultModal show={showQuickResult} onClose={() => setShowQuickResult(false)} content={currentNode?.partialResult || "当前暂无稳定的中间切片数据产生。"} />
      <AddRequirementModal show={showAddReq} onClose={() => setShowAddReq(false)} />
    </div>
  );
}
