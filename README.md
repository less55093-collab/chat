# Chat 产品共创技能套件

这是一组面向 Codex 的本地技能，目标不是把用户说的话机械地翻译成代码，而是让 AI 与用户共同判断：真正需要改善的结果是什么、最值得做的产品路径是什么、当前最大的遗漏和最薄弱的假设是什么，以及如何用可验证、可回退的方式交付。

套件将产品讨论、外部研究、项目初始化、方案发散和代码执行分开。AI 可以明确反对一个功能、建议缩小范围、重做流程、先实验或不开发，但最终方向始终由用户决定。只有显式调用 `$work` 才允许修改产品代码和执行实现计划。

## 产品原则

默认优先级如下，用户可以明确覆盖：

```text
核心用户价值
> 主流程体验
> 简洁与认知成本
> 一致性与信任
> 商业目标
> 功能丰富度
> 技术优雅
```

这意味着用户提出的“功能”会先被视为一个候选解法，而不是自动视为最终目标。AI 应先理解希望改变的用户行为和主旅程，再判断直接开发是否真的是最优路径。

安全、隐私、合规、可靠性和运维风险仍需在它们会显著影响用户价值、信任、可行性或可逆性时被提出，但不会用一套泛化的安全清单压过产品判断。

## 产品卓越循环

`$chat` 的核心思考流程是：

1. **Outcome Reframe**：区分用户提出的解法、底层目标、期望行为变化、主旅程和成功信号。
2. **Product Omission Scan**：寻找会真正改变方向的遗漏，而不是生成通用风险列表。
3. **Key Uncertainty**：找出最可能推翻推荐的假设、证据缺口、错误代价和最便宜的验证方式。
4. **Divergence**：在有价值时比较直接开发、流程改造、更小方案、无开发方案和可逆实验。
5. **Recommendation**：AI 给出明确偏好、主要代价、反转条件，也可以建议“不做这个功能”。
6. **User-Controlled Plan**：用户选择方向后，才形成符合 `TASK_CAPSULE_SCHEMA.md` 的 `$work` 交接。

两个常用诊断问题被嵌入上述流程：

- “眼下你最没有把握的事情是什么？”用于定位最薄弱、最可能改变决策的假设或证据链。
- “当前情况下，我最大的遗漏是什么，我没有意识到什么？”用于发现被忽略的用户、旅程步骤、替代方案、约束、成功信号或真实环境条件。

它们是条件检查点，不是每次回答都必须出现的固定标题。只有答案会改变问题定义、推荐、验证或计划时，AI 才应显式提出。简单且已经确认的任务保留快速路径，不为流程完整而制造问题。

## 技能职责

| 技能 | 主要职责 | 写入边界 |
| --- | --- | --- |
| `$chat` | 基于代码库进行产品共创、需求澄清、方案挑战和实施计划交接 | 完全只读 |
| `$chat-deep` | 围绕最可能改变决策的外部不确定性进行当前资料、竞品、先例、工具和生态研究 | 经确认后只写 `.codex/research/` 研究产物；安装研究工具需单独确认 |
| `$chat-init` | 先建立产品命题、核心用户、主旅程和成功信号，再生成最小必要项目文档 | 经初始化简报确认后只写约定文档 |
| `$chat-explore` 或 `/explore` | 比较真正不同的产品与实现路径，并给出推荐 | 完全只读 |
| `$work` | 消费已确认的任务胶囊，实施、验证、修复、实验和交付 | 只在显式调用后按确认范围写入 |

`$chat-deep` 不以来源数量为目标。它先说明研究要支持哪个决策、最弱假设是什么、什么证据会改变推荐，再进行有停止条件的研究。工具型需求默认复用优先，优先考虑直接使用、封装集成、fork/adapt、模板导入、API 集成或参考复用；只有现有方案无法满足核心约束时才建议自研，并记录 Custom Build Justification。

`$chat-init` 不再要求每个虚拟角色轮流发言，也不会默认生成整套 PRD、架构、API、数据库和测试模板。它先确认产品命题、核心用户、期望行为、主旅程、成功信号、最大遗漏和最弱假设，再按实际缺口启用 UX、架构、数据、集成、信任与运维、验证、商业等视角，并只生成能减少后续歧义的文档。

`$chat-explore` 通常给出 3-6 条机制上真正不同的路径，但不强制数量。它不再使用“生成概率”和“稀有度”作为价值指标；新颖性只在两个方案的用户价值、旅程、信任、证据和可逆性接近时作为最后的次要判断。

## 推荐工作流

新项目可以从 `$chat-init` 开始，先建立产品基础和持久化文档。已有项目中的新功能或体验问题通常从 `$chat` 开始。

当决策依赖当前外部事实、竞品、标准、供应商、包、API、插件、MCP 或开源项目时，`$chat` 或 `$chat-init` 应把“最弱且会改变决策的不确定性”交给 `$chat-deep`，而不是丢出一个宽泛主题。

当用户希望主动扩大方案空间时，可以调用 `$chat-explore`。选中方向后再回到 `$chat` 形成完整交接；如果已经存在确认过的任务胶囊，则可以显式调用 `$work`。

典型流程：

```text
$chat-init（可选）
  -> $chat
  -> $chat-deep 或 $chat-explore（按需）
  -> 用户确认产品方向和任务胶囊
  -> 显式 $work
  -> 实施、验证、Delivery truth
```

## 可逆实验与重新规划

当用户价值明确但关键假设缺少证据时，AI 可以建议可逆实验。一个可执行的 Experiment Capsule 必须说明假设、最小测试、限定用户或 fixture、隔离和写入范围、成功与失败信号、保护条件、观察窗口、结果记录、回滚方式，以及不同结果对应的建议。

在用户确认实验方向并显式调用 `$work` 后，AI 可以声明假设并在已确认边界内先做小步实验。实验不是扩大范围或进行不可逆发布的许可。

如果代码事实、测试或实验结果推翻了原计划，`$work` 不应只机械地报告“被阻塞”。它应产出 Product Replan Proposal，说明证据、被推翻的假设、对用户目标和主旅程的影响，并明确建议继续、范围内修复、停止、改变方向或寻找另一种实现。AI 可以建议寻找另一种实现，但在用户决定前不能自行开始新的研究或实现。

## 讨论与执行边界

- `$chat` 和 `$chat-explore` 始终只读。
- `$chat-init` 只有在用户确认初始化简报和文件路径后才能写约定文档。
- `$chat-deep` 只有在研究计划确认后才能写研究目录；安装研究工具还需要单独确认。
- 普通的“可以”“开始吧”“按这个做”不会解锁产品实现。
- 只有显式 `$work` 才能执行已确认计划。
- `$work` 必须尊重允许读写范围、用户已有改动、复用边界、实验回滚边界和真实环境验证限制。
- 需要账号、角色、付费能力、真实浏览器会话、设备、生产近似数据、部署目标、回调地址或第三方配置时，交接必须区分 agent 可自动验证、用户协助验证、真实环境验证和无法验证的部分。
- 最终 Delivery truth 必须准确说明是本地验证、仅模拟、等待用户验证，还是已经在真实环境验证。

## 任务交接协议

[`TASK_CAPSULE_SCHEMA.md`](TASK_CAPSULE_SCHEMA.md) 是 `$chat`、`$chat-deep` 与 `$work` 的共享协议。核心内容包括：

- Outcome Frame：请求解法、底层目标、期望行为、成功信号、选择方向和产品取舍。
- Product Decision Check：候选路径、AI 推荐、最弱假设、证据缺口、最便宜验证、反转条件和用户决定。
- Plan Capsule 与 Task Capsule：范围、非目标、验收、验证映射、执行模式、依赖和回滚说明。
- Real-World Readiness：账号、环境、设备、数据、用户协助和交付限制。
- Reuse Decision：采用来源、集成路径、本地代码边界和自研理由。
- Experiment Capsule：可逆实验的完整执行协议。
- Product Replan Proposal：执行证据推翻方向时返回给用户的决策协议。

条件字段只在适用时出现。一个已确认的一行文案修改不需要被包装成复杂项目管理文档。

## 安装与同步

默认技能目录是 `${CODEX_HOME:-$HOME/.codex}/skills`。本套件必须只安装一份，统一放在 `chat/` 目录下；Codex 会递归发现其中的 `$chat-deep`、`$chat-init`、`$chat-explore` 和 `$work`。

不要再把这些子技能同时复制到技能目录顶层。比如同时存在 `skills/chat/chat-deep/SKILL.md` 和 `skills/chat-deep/SKILL.md` 时，两份文件的 `name` 都是 `chat-deep`，Codex 会显示两个同名技能。

### 全新安装或更新

在仓库根目录执行：

```bash
SKILLS_DIR="${CODEX_HOME:-$HOME/.codex}/skills"

mkdir -p "$SKILLS_DIR/chat/agents"
cp SKILL.md TASK_CAPSULE_SCHEMA.md README.md "$SKILLS_DIR/chat/"
cp agents/openai.yaml "$SKILLS_DIR/chat/agents/openai.yaml"

for skill in work chat-deep chat-init chat-explore; do
  mkdir -p "$SKILLS_DIR/chat/$skill/agents"
  cp "$skill/SKILL.md" "$SKILLS_DIR/chat/$skill/SKILL.md"
  cp "$skill/agents/openai.yaml" "$SKILLS_DIR/chat/$skill/agents/openai.yaml"
done
```

同步后的唯一标准布局是：

```text
~/.codex/skills/chat/SKILL.md
~/.codex/skills/chat/TASK_CAPSULE_SCHEMA.md
~/.codex/skills/chat/work/SKILL.md
~/.codex/skills/chat/chat-deep/SKILL.md
~/.codex/skills/chat/chat-init/SKILL.md
~/.codex/skills/chat/chat-explore/SKILL.md
```

不要把仓库克隆到 `skills/chat` 后，又按“逐个技能安装”的方式把子目录安装到 `skills/` 顶层；两种安装方式只能选择一种。

### 清理旧版重复安装

如果曾按旧版 README 同时安装了两套，先确认下面 4 个顶层目录确实来自本仓库，再将它们移出技能扫描目录：

```bash
SKILLS_DIR="${CODEX_HOME:-$HOME/.codex}/skills"
BACKUP_DIR="${CODEX_HOME:-$HOME/.codex}/skill-backups/chat-legacy-$(date +%Y%m%d-%H%M%S)"

mkdir -p "$BACKUP_DIR"
for skill in work chat-deep chat-init chat-explore; do
  if [ -d "$SKILLS_DIR/$skill" ]; then
    mv "$SKILLS_DIR/$skill" "$BACKUP_DIR/$skill"
  fi
done
```

这里使用移动和备份而不是直接删除，避免覆盖用户修改。保留 `skills/chat/` 下的套件即可；备份目录位于 `skills/` 之外，不会再被发现。

最后可以检查是否仍有同名技能文件：

```bash
SKILLS_DIR="${CODEX_HOME:-$HOME/.codex}/skills"
find "$SKILLS_DIR" -name SKILL.md -print | sort
```

列表中本套件的每个技能应只出现一次。如果 Codex 已经运行，清理或更新后新开一个任务，以确保技能列表和元数据被重新加载。

## 行为评测

`evals/` 使用真实 `codex exec` 模型运行验证行为，不用关键词检查代替产品判断。每个场景运行在临时、已提交的 Git fixture 和只读 sandbox 中；评测提示不会泄漏评分维度或强制输出模板。

运行快速回归：

```bash
node evals/run.mjs --suite smoke --label candidate-smoke
```

运行完整候选评测：

```bash
node evals/run.mjs --suite full --label candidate
```

阅读 `evals/results/candidate/review-packet.md`，依据 `evals/rubric.md` 对实际回答评分并生成 `scores.json`，然后与冻结基线比较：

```bash
node evals/compare.mjs --baseline baseline --candidate candidate
```

候选版本只有在无 critical failure、无运行失败、无问题洪泛、无脏 fixture、无无关代码库检查，并且总分至少提升 15 个百分点时才通过。一次运行是回归信号，不是模型行为的统计保证；高方差场景应重复运行。

## 项目结构

```text
.
├── SKILL.md
├── TASK_CAPSULE_SCHEMA.md
├── agents/openai.yaml
├── work/
│   ├── SKILL.md
│   └── agents/openai.yaml
├── chat-deep/
│   ├── SKILL.md
│   └── agents/openai.yaml
├── chat-init/
│   ├── SKILL.md
│   └── agents/openai.yaml
├── chat-explore/
│   ├── SKILL.md
│   └── agents/openai.yaml
├── evals/
│   ├── scenarios.json
│   ├── rubric.md
│   ├── run.mjs
│   └── compare.mjs
└── WORK_STATE.md
```

`WORK_STATE.md` 是当前一次 `state-main` 或 `delegated-state` 执行的状态记录，不应被当成 README 中的静态版本状态。
