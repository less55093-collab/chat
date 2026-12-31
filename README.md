# Chat — 通用需求梳理与受控执行技能套件

一套遵循开放 **Agent Skills（`SKILL.md`）标准** 的通用需求对齐与交付技能套件，原生适配任意支持 `SKILL.md` 的 AI Agent 客户端与开发环境（无论是桌面端 Agent、IDE 插件还是终端 CLI）。

它不局限于互联网产品经理场景，而是覆盖 **软件与脚本开发、前端与视觉设计（官网 / UI / 海报 / PPT）、文案与调研文档、业务流程与运营策略** 等所有“先想清楚再动手”的任务。核心设计目标是：**说大白话、只抓致命重点、用微缩小样和原生选择题降低人的决策负担，并与环境里已安装的专业领域 Skill（如前端/设计 Skill）无冲突协同工作。**

---

## 核心设计理念

### 1. 说人话 + 15 秒注意力漏斗
- **第一行亮结论**：直接给出明确态度（建议做、缩小做、换方案、先看风格小样、还是别做），不端架子、不打太极。
- **零方法论黑话**：严禁把“底层目标 / 最大遗漏 / 最弱假设 / 认知负担 / 护栏指标”等提示词黑话外漏给用户，全部转化为具体的人、场景与后果。
- **未拍板前禁铺细节**：方向或审美未确认前，绝不提前刷屏几十行规则表、字段清单或实验参数，把人的注意力集中在眼下最关键的 1–2 个决策点上。

### 2. 渐进式披露（Progressive Disclosure）
触发 `chat` 时，AI 只加载约 90 行的轻量总入口 [`SKILL.md`](SKILL.md)，再根据需求类型按需加载**唯一匹配**的细分模块，避免一次性塞爆上下文：

```text
SKILL.md（轻量总入口：人话铁律 + 原生选择题协议 + 专业 Skill 共载仲裁 + 路由表）
  ├── references/visual-and-frontend.md     # 视觉 / 前端 / 官网 / 海报 / PPT（给 2-3 个具象方向 + 询问是否先出小样）
  ├── references/software-and-automation.md # 软件功能 / 脚本 / 接口 / 自动化（输入输出样表 + 复用优先 + 异常兜底）
  ├── references/content-and-docs.md        # 文案 / 报告 / 调研 / 脚本（写 2-3 段腔调样句试味 + 零编造事实红线）
  ├── references/strategy-and-ops.md        # 业务规则 / SOP / 运营 / 小步试点（讨论期两句话讲清试点，拍板后锁胶囊）
  └── TASK_CAPSULE_SCHEMA.md                # 仅在方向确认后按需读取：生成“人看白话摘要 + work 执行胶囊”
```

### 3. 与外部专业领域 Skill 无冲突同时加载（Skill Co-Loading）
当你让 AI 做前端、官网、PPT 或专项创作时，AI 会自动从当前会话的可用技能列表中匹配对应的**专业领域 Skill** 一同加载，并按阶段分工：
- **在 `chat`（对齐阶段）**：由 `chat` 管住对话节奏与项目只读红线（自动挂起专业 Skill 里“立即改写正式源码/直接部署”的指令），同时借用专业 Skill 的审美体系、质量底线与反 AI 塑料感禁令，给出高水准的风格方向或临时预览小样。
- **在 `work`（执行阶段）**：交接胶囊通过 `Mounted specialist skills` 将该专业 Skill 显式传递给 `work`，正式解锁其完整工艺标准、设计令牌（如 `DESIGN.md`）与真机/浏览器渲染自检。

### 4. 原生选择题工具优先（Harness-Agnostic Choice Protocol）
只要当前运行的 Agent Harness 暴露了结构化提问/选择题工具（如 `ask_question`、`AskUserQuestion`、`request_user_input` 或同类交互式选择组件），AI 会优先弹出选项卡片而非纯文字问答题：
- 每轮只问 **1–2 个决定走向的问题**（硬上限 3 个）；
- **推荐默认项置顶**并标注 `（推荐）` / `(Recommended)`，方便一键拍板；
- 正文只写精炼结论与背景，绝不在正文里重复抄题；
- 若运行在无交互工具的纯文本或批处理环境，自动回退为末尾紧凑的 `A（推荐） / B / C` 选项。

### 5. 人机分层交接与“必停点（Checkpoints）”契约
方向敲定后产出的交接分为两层：
- **上层（给人看，4–6 行白话）**：做什么 / 不做什么、已锁定风格或基准、**中途必停点**（例如：*“先出 3 版首屏样稿停下等你挑；整站做完上线前再停一次，中间不打扰”*）、怎么算成。
- **下层（给 `work` 看，紧凑胶囊）**：读写边界、挂载的专业 Skill、验证方式与诚实的交付真值（`Delivery truth`）。普通的“可以 / 按这个做”只确认计划，只有显式调用 **`work`**（`/work` 或 `$work`）才会改动正式项目。

---

## 套件组成

| 技能名 | 常见触发方式 | 核心职责 | 写入边界 |
| :--- | :--- | :--- | :--- |
| **`chat`** | `/chat` · `$chat` | 通用需求梳理、抓最大返工隐患、看样点菜对齐风格/口径、生成双层交接 | 正式项目零改动（经同意可在临时区出一次性预览小样） |
| **`chat-explore`** | `/explore` · `/chat-explore` · `$chat-explore` | 横跨功能机制、视觉风格、内容切角、业务路径给出 3–5 个差异化方案对比 | 完全只读 |
| **`chat-deep`** | `/chat-deep` · `$chat-deep` | 围绕改变决策的关键外部未知项搜集参考标杆、现成开源轮子或一手数据 | 计划确认后仅写 `.research/` |
| **`chat-init`** | `/chat-init` · `$chat-init` | 新项目/新课题立项对齐，按需生成 1–3 份极简核心文档（如 `PROJECT_BRIEF.md`、`DESIGN.md`） | 确认后仅写约定文档，不生成业务代码 |
| **`work`** | 显式 `/work` · `$work` | 消费确认胶囊、激活挂载的专业 Skill、按必停点受控执行与验证，遇反证停下提 Replan | 仅在显式调用后按确认范围写入 |

---

## 安装与更新

提供零依赖通用安装脚本 [`scripts/install.sh`](scripts/install.sh)，支持任意遵循 Agent Skills 标准的全局或项目级目录。

### 1. 安装到通用标准目录（默认推荐，一次安装多端生效）

默认以标准扁平结构安装到 `~/.agents/skills/`（五个技能各自作为独立一级目录）。主流支持开放 Agent Skills 标准的客户端（包括桌面端 Agent、IDE 与 CLI，例如同时扫描 `~/.agents/skills` 的客户端）可直接共用这一份，无需在各客户端私有目录重复安装：

```bash
bash scripts/install.sh
```

> **自动防重机制**：由于部分客户端会同时扫描 `~/.agents/skills` 和 `~/.codex/skills`，默认安装到 `~/.agents/skills` 时，脚本会自动将 `~/.codex/skills` 下的同名旧副本归档移至 `~/.codex/skill-backups/`，避免技能面板出现双份重复条目（如需跳过可传 `--no-dedupe`）。

也可以安装到指定项目级目录或仅扫描私有目录的客户端（如 `~/.claude/skills`）：

```bash
# 安装到当前项目的 .agents/skills/
bash scripts/install.sh --dir /path/to/project/.agents/skills

# 安装到仅读取自身私有目录的客户端
bash scripts/install.sh --dir ~/.your-agent/skills
```

### 2. 单目录嵌套布局安装（可选）

如果目标客户端支持递归扫描子目录并希望统一收敛在单个 `chat/` 文件夹下，可使用 `--layout nested`：

```bash
bash scripts/install.sh --dir ~/.your-agent/skills --layout nested
```

> **注意**：子技能会自动兼容扁平同级路径（`../chat/TASK_CAPSULE_SCHEMA.md`）与嵌套路径（`../TASK_CAPSULE_SCHEMA.md`）。在同一个技能根目录下请选择其中一种布局，避免同时安装扁平和嵌套两份副本导致同名技能重复显示。

---

## 行为回归评测

`evals/` 包含一套脱离提示词字面匹配的真实场景评测集与评分标准（[`evals/rubric.md`](evals/rubric.md)），用于检验需求重构、关键隐患识别、通俗表达、提问收敛度以及反证重规划行为。详见 [`evals/README.md`](evals/README.md)。

---

## 目录结构

```text
.
├── SKILL.md                              # 主入口技能（chat）
├── references/                           # 按需渐进加载的四大领域指南
│   ├── visual-and-frontend.md
│   ├── software-and-automation.md
│   ├── content-and-docs.md
│   └── strategy-and-ops.md
├── TASK_CAPSULE_SCHEMA.md                # 人机双层交接与重规划契约
├── scripts/
│   └── install.sh                        # 跨平台通用安装/同步脚本
├── work/SKILL.md                         # 受控执行与必停点验收技能
├── chat-deep/SKILL.md                    # 决策驱动的外部调研与参考搜集技能
├── chat-explore/SKILL.md                 # 多路径/多风格发散对比技能
├── chat-init/SKILL.md                    # 极简项目立项与核心文档生成技能
├── agents/ & */agents/openai.yaml        # 可选的客户端 UI 展示元数据（其他平台自动忽略）
└── evals/                                # 真实场景行为评测集与评分标准
```

---

## 延伸阅读与配套教程

更多关于 AI 编程工作流、Skill / MCP 机制与终端编程工具配置的免费实战教程，整理在 **[石头星球（Stone Planet）](https://yf-mail.com/planet/)**：

- [怎么用 AI 做项目：每一步都问它](https://yf-mail.com/planet/a/askai/)
- [什么是 Skill，什么是 MCP](https://yf-mail.com/planet/a/skill/)
- [什么是 Harness：为什么同一个模型，装进不同工具像换了个人](https://yf-mail.com/planet/a/harness/)
- [Claude Code 安装配置教程](https://yf-mail.com/planet/a/claudecode/) · [Codex 安装配置教程](https://yf-mail.com/planet/a/connect/)
