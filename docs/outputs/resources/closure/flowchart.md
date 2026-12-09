<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 项目验收与关闭流程图

达到约定验收节点时，由项目负责人协调相关人员核对实际交付。分批验收时，结论关联本批范围、实际版本和对应的确认凭据。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 确认验收范围 | 引用已确认需求、变更记录和验收条件，核对交付物与验收批次 |
| 验证并记录结论 | 按[项目验收与结项判定标准](/outputs/resources/closure/closure-standard)核对实际版本、测试证据和交付材料。由约定的验收方确认后填写[项目验收确认单](/outputs/resources/closure/acceptance-template) |
| 整改与复验 | 对未通过或待补项记录影响、负责人及复验时间，整改后以实际验证版本更新结论 |
| 交接及核对待办 | 按[运维交接流程](/outputs/release/handover)完成适用的交接，关联现有结算或其他待办记录，明确剩余事项的接手人及复核节点 |
| 确认关闭并归档 | 填写[项目结项报告](/outputs/resources/closure/closeout-template)，按项目既有方式记录结项结果，归档验收、交接、变更及经验材料 |
