<script setup>
import ExcalidrawViewer from "../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./improvement.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 效能分析与改进流程

出现重复缺陷、交付延迟、投入偏差或返工集中时开展。研发组长组织相关任务负责人分析，项目负责人协调涉及范围、资源和交付承诺的调整。

<ExcalidrawViewer :scene="scene" />

1. 选取范围、人员投入和统计口径可比较的数据；差异较大时分组列示，不能直接比较总数认定个人能力。
2. 回到具体任务和问题样本，核对是需求变化、方案遗漏、开发错误、测试遗漏、外部等待还是其他原因；没有证据时保留待验证。
3. 只针对有依据的问题提出措施，例如补充一种用例、提前确认接口或调整依赖顺序。写明负责人、计划和验证方法。
4. 在约定复核点用同口径数据核对，并检查是否带来新的问题；目标未达成时分析原因，修改或停止措施。
5. 在[效能分析报告](/outputs/quality/templates#效能分析报告)保留依据、结论及后续安排。需要变更规范的进入[规范制定流程](/outputs/technicalPlanning/standards-publishing/flowchart)。

## 改进怎样判定

先记录基线范围、数据和期望解决的问题，再约定验证条件。措施完成不等于效果达成；没有可比样本时写“待观察”，不能写“提升明显”。

统一指标基线、目标值、观察周期和偏差阈值待确认。本稿不承诺提升比例，也不将分析结论直接转为新的扣分项。已有绩效规则继续引用[前端](/performance/performance-frontend)、[后端](/performance/performance-backend)及[研发运维](/performance/performance-devops)页面。
