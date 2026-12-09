---
aside: false
---

<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./document-management.excalidraw?raw";

const scene = JSON.parse(sceneSource);
</script>

# 技术文档管理流程图

研发技术评审会后输出技术方案并上传附件，由研发组长审批。不通过时登记技术方案驳回记录，按驳回意见整改后重新上传附件；审批通过后完成。

## 流程图

<ExcalidrawViewer :scene="scene" />
