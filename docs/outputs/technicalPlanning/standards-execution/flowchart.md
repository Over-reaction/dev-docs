<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 技术规范执行检查流程图

在方案评审、代码评审、联调前和提测前复用现有检查节点，不另开固定检查会议。研发人员先自查，研发组长组织相关人员检查问题项；接口文档在联调前和提测前必须核对，依据[接口文档标准](/backend/other/api-standard)。

<ExcalidrawViewer :scene="scene" />

## 检查步骤

1. 明确本次代码、接口、方案或交付文档的范围与版本。
2. 在[代码规范检查表](/outputs/technicalPlanning/standards-execution/code-checklist)列出适用规则或规则编号，复用已有评审记录。
3. 检查人按[检查频次与判定标准](/outputs/technicalPlanning/standards-execution/inspection-standard)检查，在[问题整改记录表](/outputs/technicalPlanning/standards-execution/rectification-template)记录问题位置、依据和结果。研发人员修正并附上证据。
4. 检查人复核；未修正的问题保留未通过状态，不能以“已通知”关闭。
5. 将检查结果和证据归档到原任务或评审记录。
