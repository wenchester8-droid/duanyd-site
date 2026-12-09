import type { AIAppId } from '../types/os';

export interface AIRequest {
  appId: AIAppId;
  model: string;
  prompt: string;
  mode?: string;
}

export interface AIStreamCallbacks {
  onThinking?: (statusText: string) => void;
  onToken: (partialText: string) => void;
  onDone: (finalText: string) => void;
  onError?: (err: Error) => void;
}

export type LiveAIProvider = (
  req: AIRequest,
  callbacks: AIStreamCallbacks,
  signal: AbortSignal,
) => Promise<void>;

let activeLiveProvider: LiveAIProvider | null = null;

/**
 * 预留真实调用接口：后续确定后端代理或密钥接入方案时，
 * 调用 registerLiveProvider(...) 即可让全桌面 8 款客户端立即连通真实模型。
 */
export function registerLiveProvider(provider: LiveAIProvider | null): void {
  activeLiveProvider = provider;
}

export function hasLiveProvider(): boolean {
  return activeLiveProvider !== null;
}

const SIMULATED_RESPONSES: Record<AIAppId, (req: AIRequest) => { thinking: string; reply: string }> = {
  chatgpt: (req) => ({
    thinking: `已启用 ${req.model}（ChatGPT Pro 最高优先级推理）…`,
    reply: `针对「${req.prompt}」，已按最高档 Pro 推理深度整理方案：\n\n1. 核心结论：建议采用分层结构直接推进，先锁定关键输入，再拆成可执行步骤。\n2. 细节校验：上下文逻辑完整，未发现遗漏边界条件。\n3. 下一步：当前为 1:1 客户端仿真模式，接入你的调用接口后即可实时返回真实回答。`,
  }),
  claude: (req) => ({
    thinking: `Claude Ultra（${req.model}）正在扩展思考并生成结构化内容…`,
    reply: `我已经用 ${req.model}（Ultra 10× 额度通道）梳理了「${req.prompt}」：\n\n• 结构表达已经按照简洁自然的风格对齐，重点信息放在首段。\n• 如果需要右侧并排预览文档或代码（Artifacts），可以直接点击消息上的卡片随时展开。\n• 当前处于离线仿真客户端状态，待你给出真实接口方案后即可秒级切换真调。`,
  }),
  gemini: (req) => ({
    thinking: `Google AI Ultra · ${req.model} 正在跨源检索并汇总…`,
    reply: `已通过 ${req.model}（20× 算力池）完成「${req.prompt}」多角度推演：\n\n• 核心发现：已对比多个来源的一致性结论，重点标注了可直接落地的 3 个动作。\n• 多模态准备：支持同步结合文档、表格、图片与长视频上下文理解。\n• 说明：当前运行在前端仿真演示层，后续接通你的实际调用通道即可实时联网响应。`,
  }),
  grok: (req) => ({
    thinking: `${req.model}（Grok Ultra · 50× 倍率）正在执行多路并行验证…`,
    reply: `[${req.model} 4 路并行验证完成]\n\n针对「${req.prompt}」的直接结论：\n- 分支 A/B 已对齐事实口径，无明显冲突。\n- 实时脉冲与高并发推理通道已就绪（Ultra 最高档）。\n- 待接入你提供的调用链路后，此处将直接输出真实流式响应。`,
  }),
  perplexity: (req) => ({
    thinking: `Model Council (Max) 正在交叉核查多模型答案与引用出处…`,
    reply: `综合 Model Council 多模型交叉核验结果，关于「${req.prompt}」：\n\n已优先比对权威一手资料 [1] 与技术评测实测数据 [2]，建议按高可信度路径优先落地 [3]。当前为客户端仿真演示环境，接通真实调用后将自动渲染实时网页引用卡片。`,
  }),
  cursor: (req) => ({
    thinking: `Cursor Ultra 智能体正在索引工作区并规划改写…`,
    reply: `已为「${req.prompt}」定位相关模块并完成改动草案：\n• 保持现有类型约束与组件边界不变，无多余重复代码。\n• 可直接在中央编辑器审阅绿红 Diff 并点击 Accept 应用。\n• 当前为 1:1 仿真客户端界面，接入真实接口后可直接驱动代码流式生成。`,
  }),
  midjourney: (req) => ({
    thinking: `Midjourney Mega（60h Fast · Stealth 隐身队列）正在渲染…`,
    reply: `已在 Stealth 隐身模式生成 4 张变体：${req.prompt} --v 7 --ar 16:9`,
  }),
  runway: (req) => ({
    thinking: `Runway Max · Gen-4 正在以 4K 24fps 渲染分镜…`,
    reply: `已完成 4K 电影级镜头预览（Gen-4 Max）：${req.prompt}`,
  }),
};

export function runAIRequest(req: AIRequest, callbacks: AIStreamCallbacks): () => void {
  const controller = new AbortController();

  if (activeLiveProvider) {
    activeLiveProvider(req, callbacks, controller.signal).catch((err: unknown) => {
      if (!controller.signal.aborted) {
        callbacks.onError?.(err instanceof Error ? err : new Error(String(err)));
      }
    });
    return () => controller.abort();
  }

  const { thinking, reply } = SIMULATED_RESPONSES[req.appId](req);
  callbacks.onThinking?.(thinking);

  let timer1: number | undefined;
  let timer2: number | undefined;

  timer1 = window.setTimeout(() => {
    if (controller.signal.aborted) return;
    let idx = 0;
    const step = Math.max(2, Math.ceil(reply.length / 26));
    timer2 = window.setInterval(() => {
      if (controller.signal.aborted) {
        window.clearInterval(timer2);
        return;
      }
      idx = Math.min(reply.length, idx + step);
      callbacks.onToken(reply.slice(0, idx));
      if (idx >= reply.length) {
        window.clearInterval(timer2);
        callbacks.onDone(reply);
      }
    }, 22);
  }, 460);

  return () => {
    controller.abort();
    if (timer1) window.clearTimeout(timer1);
    if (timer2) window.clearInterval(timer2);
  };
}
