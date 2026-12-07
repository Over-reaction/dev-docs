---
aside: false
---

<script setup>
import FullscreenPreview from "../.vitepress/components/FullscreenPreview.vue";
import PerformanceTable from "../.vitepress/components/PerformanceTable.vue";
import { devopsPerformanceGroups } from "./data/devops-performance.js";
</script>

# 研发运维绩效考核

考核范围依据[研发运维岗职责标准](/responsibilities/devops)，涵盖运维职责和分配的研发任务。考核周期、触发时点和完成时限见[绩效指标时限与执行周期](/responsibilities/devops#五、绩效指标时限与执行周期)，按项目过程记录取证。

运维指标从 100 分起扣，最低 0 分。同一违规事项涉及多条运维扣分规则时，按最高分值扣一次。

研发工作参评时，月度得分为运维指标加权得分加上研发工作折算得分。仅运维指标参评时，月度得分为运维指标加权得分除以运维权重合计。

例如后端绩效最终得分为 110 分，研发工作按 20% 折算为 22 分。运维指标加权得分为 80 分时，月度得分为 102 分。

<FullscreenPreview title="研发运维绩效考核">
  <PerformanceTable :groups="devopsPerformanceGroups" label="研发运维绩效考核指标" />
</FullscreenPreview>
