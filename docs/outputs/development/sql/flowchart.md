<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# SQL审核与执行流程图

应用中的查询和更新 SQL 随[代码评审](/outputs/development/review/flowchart)检查。需随发布执行的结构变更、数据迁移或订正脚本，沿用[版本发布与上线流程](/outputs/release/publishing/flowchart)的确认和执行分工。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 提交 SQL | 交付研发填写[数据库变更SQL申请单](/outputs/development/sql/change-request-template)，记录脚本版本、目标库、执行次序、预计影响和恢复步骤。涉及结构调整时关联已评审的数据库设计 |
| 检查及验证 | 相关研发按[SQL编写与性能优化规范](/outputs/development/sql/performance-standard)核对语句，在验证环境演练执行和验证步骤，记录影响行数、耗时及已知差异 |
| 上线前核对 | 按[SQL上线前检查表](/outputs/development/sql/release-checklist)核对脚本、环境、备份和应用版本。随发布维护时，将脚本、次序和验证方法关联项目 `Version.md` 与部署方案 |
| 按安排执行 | 非生产由研发执行，生产由研发运维按已确认的发布安排和权限执行。逐步记录实际脚本、目标库、影响及结果 |
| 验证与归档 | 核对数据、结构和关联业务，保留执行及验证结果。如出现错误或影响超出预期，停止剩余步骤，记录已执行范围，按[发布准入与回滚判定标准](/outputs/release/publishing/release-standard)处理 |
