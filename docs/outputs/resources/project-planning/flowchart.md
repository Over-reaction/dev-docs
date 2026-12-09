<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 项目立项与研发计划流程图

从已登记的项目或需求出发，依据项目现有立项方式确认目标、范围和负责人。已有项目计划可直接引用，并补齐研发交付、里程碑与资源安排。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 核对立项依据 | 项目负责人核对需求来源、预期目标、范围、交付窗口和确认记录。待补事项写明跟进人及其对计划的影响 |
| 编制研发计划 | 项目负责人和研发组长按[项目研发计划编制标准](/outputs/resources/project-planning/planning-standard)整理阶段交付物、验收依据、依赖和初步工作量 |
| 核对里程碑及资源 | 在[项目里程碑计划表](/outputs/resources/project-planning/milestone-template)明确节点、责任人和完成证据，结合[资源调配与产能评估标准](/outputs/resources/allocation/capacity-standard)核对主要资源和风险 |
| 确认及记录 | 按项目既有方式确认[项目研发计划表](/outputs/resources/project-planning/plan-template)和里程碑。计划需要补充或调整时记录意见、负责人和复核节点 |
| 交接后续工作 | 将确认的版本关联原项目记录并同步相关人员，按已确认范围进入[任务分解与排期](/outputs/resources/scheduling/flowchart) |
