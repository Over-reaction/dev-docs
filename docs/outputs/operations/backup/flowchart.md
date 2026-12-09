<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 数据备份与恢复流程图

按项目计划执行数据库及适用的文件、配置和业务数据备份。恢复验证关联备份来源、实际恢复点、验证环境及业务结果。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 确认备份范围和策略 | 按[数据库备份策略与保留规范](/outputs/operations/backup/retention-standard)确认对象、备份方式、周期、保留安排及负责人 |
| 执行备份与核对 | 检查任务结果、产物、可读取性和依赖链。缺失、失败或校验异常时登记影响并补做或修复 |
| 核对恢复条件 | 按项目恢复预案确认目标环境、恢复时间点、版本及备份来源。演练优先使用约定的验证环境，生产恢复按既有权限和安排执行 |
| 验证及留档 | 按[数据恢复验证与完整性标准](/outputs/operations/backup/integrity-standard)核对结构、数据和关键业务，在[数据库恢复验证记录表](/outputs/operations/backup/restore-record-template)保存结果 |
| 处理异常 | 恢复或验证失败时记录实际状态、证据及影响，修正后复验。影响业务时关联[运维事件响应](/outputs/operations/incident/flowchart) |
