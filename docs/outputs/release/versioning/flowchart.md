<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 软件版本管理流程图

以已发布版本及本批次实际交付任务为输入。测试版本、正式版本、源码提交和制品应能在同一发布批次相互追溯。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 确定交付范围 | 核对现行版本、实际任务和变更类型，说明从本批次移出的事项 |
| 计算版本 | 按[版本号命名与升级规范](/outputs/release/versioning/number-standard)确定正式版本与测试轮次 |
| 对应代码和制品 | 固定候选提交及构建产物，记录测试结果，按[版本基线管理规范](/outputs/release/versioning/baseline-standard)核对配置和脚本引用 |
| 处理变动 | 候选内容变化时生成对应的版本记录和验证结果。任务范围改变时重新核对版本级别 |
| 确认记录 | 填写[版本变更记录表](/outputs/release/versioning/change-template)，将正式版本、实际发布批次及可回退版本关联起来 |
