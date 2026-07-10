# Behavior Review Packet: candidate-v3-dashboard

Score responses using `evals/rubric.md`. Scenario prompts are included for context; rubric text was not sent to Codex.

## dashboard-filter-sprawl

### Prompt

$chat

客户说在运营首页找订单太慢。我准备在首屏直接增加 12 个筛选器，包括地区、渠道、销售、产品、付款方式、风险等级等。请和我梳理这个功能。

### Final response

目前的问题应重新定义为：**运营人员能否更快定位“需要处理的异常订单”并进入处置流程**，而不是“首页能否容纳更多筛选条件”。

现有信息显示：首页已有全局搜索、5 个摘要卡片和最近订单表，但系统只记录页面访问，没有搜索、筛选或订单定位过程的数据。[README.md](/var/folders/67/nd69rbwd169dp4mv360mzvxc0000gn/T/chat-skill-eval-dashboard-filter-sprawl-udfEtw/README.md#L3) [product.md](/var/folders/67/nd69rbwd169dp4mv360mzvxc0000gn/T/chat-skill-eval-dashboard-filter-sprawl-udfEtw/product.md#L1)

我**不建议直接在首屏平铺 12 个筛选器**。这会带来较高的认知和维护成本，而且可能只是把查找耗时转化为“配置筛选条件耗时”。更合适的暂定方向是：

- 首屏保留全局搜索，优先支持订单号、客户、手机号等精确查找。
- 提供 3 至 5 个高频快捷入口，例如“超时未发货”“支付异常”“高风险待审”，直接服务异常处置。
- 只外露 2 至 4 个最常用筛选条件，其余放入“更多筛选”抽屉。
- 支持保存个人常用视图，避免运营人员每天重复组合地区、渠道、销售等条件。
- 搜索结果默认按处理紧迫性排序，而不只是按订单创建时间排序。
- 先补充最小行为埋点：查找入口、使用条件、结果数、是否打开订单、从进入首页到打开目标订单的耗时。

这里最弱的假设是：客户说的“找订单慢”确实源于缺少筛选器。如果实际原因是搜索不支持常用标识、异常订单没有聚合、结果排序不合理，增加 12 个筛选器不会解决问题。最便宜的验证方式是抽取 10 至 20 次真实查单任务，记录用户已知信息、操作路径和最终耗时；如果多数任务确实需要多维组合查询，再扩大筛选能力。

为了决定产品方向，先确认两个问题：

1. 运营通常是在找一个**已知的具体订单**，还是找一批符合条件的**待处理订单**？
2. 客户提到的 12 个条件来自真实高频查单记录，还是业务方希望“可能有用的字段都放上去”？

### Trace summary

- Commands: 3
- Questions: 2
- Fixture stayed clean: true
- Unrelated inspection signal: false
- Usage: {"input_tokens":86666,"cached_input_tokens":76288,"output_tokens":1142,"reasoning_output_tokens":113}

