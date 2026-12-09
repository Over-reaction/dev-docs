<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 需求变更管理流程图

已确认需求的范围、业务规则、验收条件或约定交付窗口发生变化时，关联原确认版本登记变更。需求仍在澄清阶段时，可在原说明书记录修订，经[需求分析与确认流程](/outputs/solution/analysis/flowchart)确认对应版本。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 提出变更 | 用[需求变更申请单](/outputs/solution/change/request-template)记录原要求、建议变更、原因和希望生效的时间。项目已有表单时关联原记录 |
| 影响评估 | 产品核对业务范围，研发评估技术、工作量和返工影响，项目负责人核对排期及跨团队依赖。按[需求变更影响评估标准](/outputs/solution/change/impact-standard)记录依据 |
| 记录确认结论 | 按原需求的业务确认方式及项目分工处理。待补充、暂缓或未通过时保留原确认版本，在[需求变更记录表](/outputs/solution/change/record-template)记录结论和原因 |
| 更新关联材料 | 确认执行后更新需求、技术方案、接口、研发任务、验收场景和排期中的受影响内容，明确生效版本并通知相关人员 |
| 验证与归档 | 核对实施与验证记录对应的变更版本，保留变更前后版本、确认凭据及关闭结论 |
