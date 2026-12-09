---
aside: false
---

<script setup>
import ExcalidrawViewer from "../../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";

const scene = JSON.parse(sceneSource);
</script>

# 技术资产入库与复用管理流程

技术资产完成识别与沉淀后，填写[技术资产入库申请表](/outputs/technicalAssets/asset/repository/entry-template)，按流程完成评审、上架、复用和维护。已有可用资产可直接进入复用接入环节。

## 流程图

<ExcalidrawViewer :scene="scene" />

使用情况和反馈可记录在[技术资产使用登记与反馈模板](/outputs/technicalAssets/asset/repository/usage-feedback-template)中。
