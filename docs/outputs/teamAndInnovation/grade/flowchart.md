---
aside: false
---

<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";

const scene = JSON.parse(sceneSource);
</script>

# 技术人员分级评定流程

由个人申请或负责人推荐，明确目标职级和评定依据，完成资格审核、自评、能力评估及综合评审。审核通过后反馈结果，处理异议，再确认最终结果、更新职级及能力档案，并明确后续提升计划。

## 流程图

<ExcalidrawViewer :scene="scene" />

## 执行说明

- 未达到目标职级时，记录能力差距，对照已确认的标准核对实际匹配职级，再提交审核；证据不足时保留待评定，不直接调整现有职级。
- 研发部门负责人审核未通过时，按退回意见重新综合评审；本人对反馈结果有异议时，提交异议说明及补充证据，复核后重新评审、审核和反馈。
- 资格条件、正式职级及对应标准、评定周期、专业技术评估与综合评审参与人、审核权限、异议及复核时限、结果公布范围待确认。正式标准和权限确认前，先按现有要求做能力盘点，正式职级结论保留“待确认”。

## 配套资料

| 文档 | 用途 |
| --- | --- |
| [现有能力评定要求](/outputs/capability/assessment) | 核对工作证据、记录分歧及后续实践复核 |
| [技术等级能力标准](/outputs/teamAndInnovation/grade/capability-standard) | 核对能力表现、掌握程度和工作证据；正式职级对应关系待确认 |
| [技术等级评定表](/outputs/teamAndInnovation/grade/evaluation-template) | 记录自评、能力评估、审核、反馈复核及提升安排 |
| [个人能力档案](/outputs/capability/templates#个人能力档案) | 更新能力记录、提升计划及复核结果 |
