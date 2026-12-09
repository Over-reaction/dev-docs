<script setup>
import ExcalidrawViewer from "../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./execution.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 技术规范执行检查流程

在方案评审、代码评审、联调前和提测前复用现有检查节点，不另开固定检查会议。研发人员先自查，研发组长组织相关人员检查问题项；接口文档在联调前和提测前必须核对，依据[接口文档标准](/backend/other/api-standard)。

<ExcalidrawViewer :scene="scene" />

## 频次与范围

本稿按每次变更检查受影响部分。周期性抽查的频次、比例、覆盖范围待确认，不能自行写成每周或每月强制要求。既有规范已明确时点的，按原规范执行。

1. 明确本次代码、接口、方案或交付文档的范围与版本。
2. 在[标准符合性检查表](/outputs/standards/templates#代码规范与标准符合性检查表)列出适用规则或规则编号，复用已有评审记录。
3. 检查人记录问题位置、依据和结果；研发人员修正，写明证据。
4. 检查人复核；未修正的问题保留未通过状态，不能以“已通知”关闭。

## 怎么判定

违反已有强制要求为未通过；满足要求且有证据为通过；不涉及的条目标记不适用并说明原因。推荐项未采用时说明项目原因，不直接升级为强制不合格。

影响权限、数据正确性、核心流程或构建运行的问题，在交付前修正；其他问题记录处理计划。是否允许例外及例外确认权限待确认，本稿不授予豁免权。规则本身不适用时返回[规范制定流程](/outputs/standards/publishing)，不能由检查人临时改口径。
