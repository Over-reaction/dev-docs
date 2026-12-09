---
aside: false
---

<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";

const scene = JSON.parse(sceneSource);
</script>

# 任务分解与排期流程图

确认需求、技术方案与交付边界后，按[项目研发计划](/outputs/resources/project-planning/plan-template)拆分并安排工作项。已有项目计划直接作为安排依据。

<!-- 编制依据：《产品研发部四级体系清单（产品部+研发部）》“四级架构”第 126—128 行。 -->

## 流程图

<ExcalidrawViewer :scene="scene" />

| 步骤 | 负责人员 | 要完成的内容 |
| --- | --- | --- |
| 核对输入 | 研发组长、研发人员 | 明确需求和方案版本、验收标准、交付节点。缺失内容退回补充 |
| 拆分任务 | 承担实现的研发人员 | 按可验收交付物拆分，说明负责人、前置依赖、完成标准 |
| 估算工作量 | 研发人员，研发组长核对 | 按[任务颗粒度与工时估算标准](/outputs/resources/scheduling/estimation-standard)分别考虑开发、联调、自测及实际涉及的工作 |
| 核对资源 | 研发组长与项目负责人 | 按[资源调配与产能评估标准](/outputs/resources/allocation/capacity-standard)对照人员的在办工作和可用时间 |
| 确认并记录 | 项目负责人协调，研发组长核对技术安排 | 在[任务分解与排期表](/outputs/resources/scheduling/schedule-template)或原任务表记录分工、时间和依赖 |
| 跟踪变化 | 任务负责人 | 记录实际进度、阻塞和延期风险，按[项目进度与风险管理流程](/outputs/resources/progress/flowchart)同步影响和处理安排 |

评审需要调整时，修正拆分、估算、顺序或资源后重新确认。涉及需求范围或客户承诺变化时，按[需求变更管理流程](/outputs/solution/change/flowchart)确认。跨项目冲突由项目负责人协调相关人员，统一权限及延期预警阈值见[待确认事项](/outputs/confirmations)中的 C14。

排期确认后，将工作项关联至现有任务表。研发按任务补充[软件详细设计](/outputs/development/detailed-design/flowchart)，再进入[编码与自测](/outputs/development/coding/flowchart)。
