---
aside: false
---

<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";

const scene = JSON.parse(sceneSource);
</script>

# 研发绩效管理流程

研发绩效每周统计一次，每月汇总一次。每周从现有工作记录中归集数据，核对后保留明细；每月汇集各周数据和月度评价，按现有岗位绩效规则计分，核对结果后反馈并归档。

## 流程图

<ExcalidrawViewer :scene="scene" />
