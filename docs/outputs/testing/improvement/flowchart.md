<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 效能分析与改进流程图

出现重复缺陷、交付延迟、投入偏差或返工集中时开展。研发组长组织相关任务负责人分析，项目负责人协调涉及范围、资源和交付承诺的调整。

<ExcalidrawViewer :scene="scene" />

1. 按[效能指标基线与改进判定标准](/outputs/testing/improvement/baseline-standard)选取范围、人员投入及统计口径可比的数据。差异较大时分组列示并注明影响。
2. 回到具体任务和问题样本，核对是需求变化、方案遗漏、开发错误、测试遗漏、外部等待还是其他原因；没有证据时保留待验证。
3. 在[效能分析报告](/outputs/testing/improvement/report-template)记录有证据的改进方向，例如补充一种用例、提前确认接口或调整依赖顺序。写明负责人、计划和验证方法。
4. 在约定复核点按同口径核对结果，用[质量改进跟踪记录表](/outputs/testing/improvement/tracking-template)记录变化和新增问题。目标未达成时分析原因并调整措施。
5. 将复核结论关联原报告和改进任务。需要更新规范时进入[规范制定流程](/outputs/technicalPlanning/standards-publishing/flowchart)。
