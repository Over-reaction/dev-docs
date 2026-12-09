<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 数据库设计与评审流程图

新建数据模型、调整表结构或变更字段含义时，先对照当前数据库结构、业务规则和主要访问路径。受影响的生产数据库脚本在设计评审通过后进入[SQL审核与执行流程](/outputs/development/sql/flowchart)。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 核对模型与访问场景 | 确认实体、归属、数据关系、读写频次、现有数据特征以及数据库类型和版本 |
| 设计表结构和索引 | 按[数据库表结构设计规范](/outputs/development/database-design/schema-standard)确定字段、约束和索引，记录目标查询与索引对应关系 |
| 验证迁移和恢复 | 核对已有数据是否满足新约束，验证需要执行的回填、迁移或恢复步骤，并记录影响范围和证据 |
| 设计评审与复查 | 按[数据库设计评审检查表](/outputs/development/database-design/review-checklist)核对业务约束、性能和实施次序。修改后复核受影响的模型、查询及脚本 |
| 记录通过版本 | 更新[数据库设计说明书](/outputs/development/database-design/design-template)，关联评审记录、变更脚本和应用任务 |
