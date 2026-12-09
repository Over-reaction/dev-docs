---
aside: false
---

<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";

const scene = JSON.parse(sceneSource);
</script>

# 新技术预研与引入流程

从业务需求、技术瓶颈或技术发展趋势出发，提出预研需求并明确目标，依次开展技术调研、制定预研计划、进行 PoC 验证、分析结果和技术评审。评审认为具备引入条件后进行成果沉淀；不具备时返回技术调研，调整方案并重新验证、评审。

## 流程图

<ExcalidrawViewer :scene="scene" />
