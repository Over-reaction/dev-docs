<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 项目进度与风险管理流程图

按项目约定的节奏核对实际进展、预测完成日期和关键依赖。发现可能影响里程碑或交付的问题时，记录影响并及时同步相关人员。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 收集进展 | 任务负责人在[项目进度跟踪表](/outputs/resources/progress/progress-template)更新已完成成果、证据、剩余工作和预计完成时间 |
| 对照计划 | 项目负责人对照已确认的计划版本及里程碑，按[项目进度偏差与预警标准](/outputs/resources/progress/warning-standard)核对日期偏差、依赖和资源影响 |
| 记录风险与问题 | 在[项目风险与问题跟踪表](/outputs/resources/progress/risk-template)登记触发条件或已发生现象、受影响事项、负责人和复核节点 |
| 协调处理 | 研发组长核对技术和人力措施，项目负责人协调范围、顺序、交付或资源。变更已确认的需求范围时按[需求变更管理流程](/outputs/solution/change/flowchart)确认并同步 |
| 持续跟进 | 复核处理证据并更新预测。措施已验证或风险条件解除时更新结论，保留变更记录和原计划版本 |
