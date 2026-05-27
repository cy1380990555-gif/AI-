import { Scenario } from './types';

export const SCENARIOS: Scenario[] = [
  {
    id: 's1',
    name: '通用对话助手',
    type: 'software',
    risk: 'low',
    themeColor: 'blue',
    taskTitle: '分析产品方案并给出改进建议',
    userInput: '帮我分析这个 AI 长任务等待态方案的优缺点，并给出可执行的改进建议。',
    aiUnderstanding: '我将从 3 个方面处理这个问题：先识别方案中的核心目标和用户痛点；再分析当前设计的优点与潜在问题；最后给出可以直接落地的优化建议。',
    stages: ['理解问题', '整理回答结构', '分析优缺点', '生成改进建议', '整理最终回答'],
    timeline: [
      { second: 0, status: 'received', activeStage: 0, dynamicText: '我已经收到任务，正在确认你需要的是方案分析，而不是单纯总结。' },
      { second: 1, status: 'understanding', activeStage: 0, dynamicText: '我会重点判断这个方案是否真的降低了用户等待焦虑。' },
      { second: 3, status: 'processing', activeStage: 1, dynamicText: '回答将包含：核心判断、优点、风险、改进建议。', partialResult: '回答结构预览：核心判断：这个方案本质是信任设计；主要优点：提升进展感和掌控感；潜在风险：过度展示可能增加认知负担；改进方向：按任务风险分级展示状态。' },
      { second: 5, status: 'processing', activeStage: 2, dynamicText: '正在比较这个方案在低风险任务和高风险任务中的适用差异。', partialResult: '初步判断：优点是能减少用户对 AI 是否卡住的怀疑；风险是如果展示的过程不真实，会形成伪透明；建议默认展示简洁状态，复杂信息按需展开。' },
      { second: 7, status: 'processing', activeStage: 4, dynamicText: '正在将分析转成可执行建议，减少空泛表述。' },
      { second: 9, status: 'completed', activeStage: 4, dynamicText: '分析完成', finalResult: '这个方案合理，但应避免展示过多过程。最佳方式是根据任务时长、风险等级和用户角色动态展示状态。', highlights: ['短任务只需轻量反馈', '长任务需要阶段进度', '高风险任务需要确认和边界说明', '中间结果必须标注为初步状态'] }
    ]
  },
  {
    id: 's2',
    name: '文档分析 AI',
    type: 'software',
    risk: 'medium',
    themeColor: 'purple',
    taskTitle: '分析 10 份财报并生成策略建议',
    userInput: '请基于上传的 10 份财报，分析收入增长质量、现金流风险和未来策略机会。',
    aiUnderstanding: '我将基于 10 份财报进行分析：提取收入、利润、费用和现金流等关键指标；比较不同公司之间的异常变化；生成策略建议，并尽量标注对应证据。',
    stages: ['读取文件', '提取指标', '比较变化', '生成策略', '整理证据'],
    timeline: [
      { second: 0, status: 'received', activeStage: 0, dynamicText: '已收到 10 份财报，正在准备读取文件。' },
      { second: 2, status: 'processing', activeStage: 0, dynamicText: '已读取 6 / 10 份文件，正在检查剩余文件格式。', partialResult: '文件读取状态：8 份 PDF 文件可正常读取；2 份扫描件正在进行文本识别；暂未发现缺失页。' },
      { second: 4, status: 'processing', activeStage: 1, dynamicText: '正在提取收入、毛利率、经营现金流和费用率。', partialResult: '已识别的分析维度：收入增长质量、利润稳定性、经营现金流表现、费用率变化、管理层解释。' },
      { second: 6, status: 'partialReady', activeStage: 2, dynamicText: '发现部分公司收入增长较快，但现金流同步性不足。', partialResult: '初步发现，正在校验中：3 家公司的收入增长明显高于样本均值；2 家公司的经营现金流与利润增长不同步；部分公司管理费用率上升，可能影响利润稳定性。', evidence: 'A 公司年报：收入结构表，第 18 页；B 公司现金流量表，第 42 页；C 公司管理层讨论，第 56 页。' },
      { second: 8, status: 'processing', activeStage: 4, dynamicText: '正在将策略建议与财报中的关键依据对应起来。' },
      { second: 10, status: 'completed', activeStage: 4, dynamicText: '报告已生成', finalResult: '整体看，样本公司收入增长存在分化。部分公司增长质量较高，但也有公司现金流表现滞后，需要谨慎评估。', highlights: ['优先关注收入与现金流同步增长的公司', '警惕利润增长但现金流弱化的公司', '费用率持续上升的公司需要进一步验证增长质量', '建议将现金流稳定性作为策略筛选条件'] }
    ]
  },
  {
    id: 's3',
    name: '创意生成 AI',
    type: 'software',
    risk: 'low',
    themeColor: 'pink',
    taskTitle: '生成赛博朋克风格产品发布海报',
    userInput: '生成一张赛博朋克风格的产品发布海报，突出速度感、科技感和未来城市氛围。',
    aiUnderstanding: '我将生成偏未来科技感的视觉方案：主体风格为赛博朋克、霓虹、未来城市；视觉重点为速度感、科技感、产品冲击力；输出方向适合产品发布会或社交媒体传播。',
    stages: ['解析风格', '生成方向', '构图草案', '细化光影', '输出高清'],
    timeline: [
      { second: 0, status: 'received', activeStage: 0, dynamicText: '已收到你的海报生成需求，正在解析视觉风格。' },
      { second: 2, status: 'understanding', activeStage: 0, dynamicText: '已识别关键词：赛博朋克、霓虹、速度、未来城市、产品发布。', partialResult: '风格关键词：赛博朋克、高对比霓虹、未来城市、高速运动轨迹、金属质感。' },
      { second: 4, status: 'processing', activeStage: 1, dynamicText: '正在尝试 3 个视觉方向，你可以稍后选择更喜欢的方向。', partialResult: '已生成 3 个方向草案：方向 A：强科技发布会风格，产品居中，背景为霓虹城市；方向 B：高速穿梭风格，突出速度线和动态光轨；方向 C：暗黑未来风格，产品从城市雾气中出现。' },
      { second: 6, status: 'partialReady', activeStage: 2, dynamicText: '已生成低清构图预览，正在细化光影和材质。', partialResult: '低清预览：主体产品位于画面中心偏下；背景为高楼、霓虹灯牌和蓝紫色光雾；前景加入速度线，增强发布感。' },
      { second: 8, status: 'processing', activeStage: 3, dynamicText: '正在提升细节清晰度，并优化产品边缘和光影层次。' },
      { second: 10, status: 'completed', activeStage: 4, dynamicText: '海报已生成', finalResult: '海报采用蓝紫霓虹主色，突出未来城市和产品速度感，适合发布会封面或社交媒体传播。', highlights: ['中心产品更加突出', '背景城市具有未来感', '速度线强化了动势', '整体色彩更偏科技发布风'] }
    ]
  },
  {
    id: 's4',
    name: '自动化 Agent',
    type: 'software',
    risk: 'high',
    themeColor: 'orange',
    taskTitle: '修复登录页表单校验错误',
    userInput: '请检查登录页表单校验问题，修复错误，并运行测试。',
    aiUnderstanding: '我将按计划执行代码修复任务：先读取错误日志和相关文件；再定位表单校验逻辑；修改前会提示你确认；修改后运行测试并输出说明。',
    stages: ['读取日志', '定位文件', '确认修改', '执行修复', '运行测试', '输出说明'],
    timeline: [
      { second: 0, status: 'received', activeStage: 0, dynamicText: '我会先检查日志，不会直接修改文件。' },
      { second: 2, status: 'processing', activeStage: 0, dynamicText: '已读取最近一次失败日志，错误集中在登录表单校验逻辑。', partialResult: '日志发现：登录表单在空密码情况下未正确阻止提交；错误可能位于 LoginForm.tsx；相关测试文件为 LoginForm.test.tsx。' },
      { second: 4, status: 'processing', activeStage: 1, dynamicText: '已定位到 LoginForm.tsx 中的 validatePassword 方法。', partialResult: '待修改位置：文件 src/components/LoginForm.tsx；方法 validatePassword；问题为空字符串和空格字符串未统一处理。' },
      { second: 6, status: 'needConfirm', activeStage: 2, dynamicText: 'Agent 即将修改 LoginForm.tsx，请确认是否继续。' },
      { second: 8, status: 'processing', activeStage: 3, dynamicText: '正在修改表单校验逻辑，并同步更新测试用例。', partialResult: '执行中：已更新 validatePassword 方法；已补充空格字符串测试；正在保存修改。' },
      { second: 10, status: 'processing', activeStage: 4, dynamicText: '正在运行 LoginForm 相关测试。', partialResult: '测试进度：LoginForm.test.tsx 运行中；AuthFlow.test.tsx 等待中；Lint 检查等待中。' },
      { second: 12, status: 'completed', activeStage: 5, dynamicText: '修复完成', finalResult: '已修复登录页表单校验问题，并通过相关测试。', highlights: ['修复空密码未正确阻止提交的问题', '补充空格字符串输入测试', 'LoginForm 相关测试通过', '未发现新的 lint 错误'] }
    ]
  },
  {
    id: 's5',
    name: '智能家居中控',
    type: 'hardware',
    risk: 'medium',
    themeColor: 'cyan',
    taskTitle: '切换客厅观影模式',
    userInput: '把客厅切换到观影模式。',
    aiUnderstanding: '我将控制多个客厅设备：关闭主灯并打开氛围灯；打开电视并切换到影音输入；关闭窗帘；将空调调整到舒适温度。',
    stages: ['识别指令', '执行设备控制', '核对设备状态', '处理异常设备', '完成场景切换'],
    timeline: [
      { second: 0, status: 'received', activeStage: 0, dynamicText: '我将把客厅切换为观影模式。', hardwareStatus: '灯光：蓝色短闪；声音：短提示音；App 通知：任务已开始。', deviceStatus: '主灯等待执行、氛围灯等待执行、电视等待执行、窗帘等待执行、空调等待执行。' },
      { second: 2, status: 'processing', activeStage: 1, dynamicText: '正在关闭主灯、打开电视，并启动窗帘。', hardwareStatus: '灯光：蓝色呼吸灯；声音：静音；App 通知：设备执行中。', deviceStatus: '主灯已关闭、氛围灯已打开、电视正在打开、窗帘正在关闭、空调等待执行。' },
      { second: 4, status: 'validating', activeStage: 2, dynamicText: '电视和窗帘已响应，正在检查空调状态。', deviceStatus: '主灯已关闭、氛围灯已打开、电视已打开、窗帘已关闭、空调无响应。' },
      { second: 6, status: 'partialReady', activeStage: 3, dynamicText: '空调暂时无响应，其余设备已完成切换。', hardwareStatus: '灯光：黄色慢闪；声音：轻提示音；App 通知：空调无响应，可重试。', partialResult: '观影模式部分完成：主灯已关闭；氛围灯已打开；电视已打开；窗帘已关闭；空调无响应。', actions: ['重试空调', '忽略并完成', '取消任务'] },
      { second: 8, status: 'completed', activeStage: 4, dynamicText: '观影模式已完成', finalResult: '客厅设备已切换为观影模式。', highlights: ['灯光已调整', '电视已打开', '窗帘已关闭', '空调已设置为 24°C'] }
    ]
  },
  {
    id: 's6',
    name: '机器人任务',
    type: 'hardware',
    risk: 'medium',
    themeColor: 'green',
    taskTitle: '清扫客厅、餐厅和卧室',
    userInput: '清扫客厅、餐厅和卧室，避开地毯和儿童玩具区域。',
    aiUnderstanding: '我将按区域执行清扫任务：优先清扫客厅和餐厅；进入卧室前重新规划路径；避开地毯和儿童玩具区域；遇到障碍物会绕行或提示你处理。',
    stages: ['扫描空间', '规划路径', '清扫客厅', '清扫卧室', '返回充电座'],
    timeline: [
      { second: 0, status: 'received', activeStage: 0, dynamicText: '机器人已启动，正在扫描空间。', hardwareStatus: '灯光：蓝色短闪；声音：启动提示音；App 通知：清扫任务已开始。', mapStatus: '当前区域：空间扫描中；待清扫区域：客厅、餐厅、卧室；障碍物：暂无。' },
      { second: 2, status: 'processing', activeStage: 1, dynamicText: '已识别客厅、餐厅和卧室，正在避开地毯区域。', mapStatus: '当前区域：路径规划；待清扫区域：客厅、餐厅、卧室；障碍物：客厅地毯、儿童玩具区。' },
      { second: 4, status: 'processing', activeStage: 2, dynamicText: '正在清扫客厅，已自动绕开地毯。', partialResult: '空间进度：当前区域：客厅；已绕开：客厅地毯；下一步：餐厅。' },
      { second: 6, status: 'processing', activeStage: 3, dynamicText: '客厅和餐厅已完成，正在进入卧室。', mapStatus: '已完成区域：客厅、餐厅；当前区域：卧室；障碍物：床边电线。', partialResult: '清扫进度：已完成客厅、餐厅；进行中卧室；检测到床边电线，已选择绕行。' },
      { second: 8, status: 'processing', activeStage: 4, dynamicText: '清扫已完成，机器人正在返回充电座。' },
      { second: 10, status: 'completed', activeStage: 4, dynamicText: '清扫完成', finalResult: '已完成客厅、餐厅和卧室清扫，并避开地毯、玩具区和床边电线。', highlights: ['完成区域：客厅、餐厅、卧室', '自动绕行：客厅地毯、床边电线', '未进入：儿童玩具区域', '机器人已返回充电座'] }
    ]
  }
];
