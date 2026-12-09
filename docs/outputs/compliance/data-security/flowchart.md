<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 数据安全管理流程图

新增或变更数据采集、查询、展示、导出、共享、存储、备份或测试使用时执行，记录可放在现有设计、自测及测试资料中。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 谁来做、做什么 |
| --- | --- |
| 梳理分类和用途 | 研发人员列出数据来源、用途、使用角色、存放位置和共享对象，按[分类分级规范](./classification-standard)核对已有级别和处理依据 |
| 确定保护方式 | 方案编写人说明访问限制、脱敏、加密、共享和清理方式，区分生产与测试数据。有待确认事项时先保留现有访问限制，明确跟进安排 |
| 落实保护措施 | 研发人员按[脱敏与加密规范](./protection-standard)实现，研发运维负责现有分工内的生产存储与备份配置 |
| 检查和复查 | 研发及测试执行人按[数据安全检查表](./security-checklist)记录结果。问题进入原任务，处理后复查；级别或关键验证缺失时保留待确认或待验证状态 |
| 记录与交接 | 记录实际保护方式和检查结果。后续数据用途结束或达到已确认的留存期限时，按项目安排归档或清理并留记录 |

发生疑似数据泄露、未授权访问或数据丢失时，按[运维事件响应流程](/outputs/operations/incident/flowchart)处理。
