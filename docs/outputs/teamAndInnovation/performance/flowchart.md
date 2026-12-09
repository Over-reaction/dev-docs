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

## 执行说明

- 周统计沿用现有任务表、问题清单、测试记录、代码扫描报告、技术方案评审及运维记录，不要求员工重复填写工作记录。
- 月度从明细按各指标规则汇总，补充月度互评、月度加分等按月评价的内容，不直接累加或平均每周分数。
- 同一事项跨周出现时，关联原记录，按对应指标的去重和持续计分规则核对，避免重复计分或漏计。
- 缺少依据或责任归属不清的事项单列为“待确认”，已核实部分继续统计。核实后更新明细和受影响的结果，保留修正原因及依据。
- 对月度结果有差异时，回到原始记录核实，修正后重新计分。反馈时说明计分依据，记录需要改进的事项，在后续周统计中跟进。

## 现有评分依据

| 适用岗位或事项 | 引用文档 |
| --- | --- |
| 前端研发 | [前端绩效考核](/performance/performance-frontend) |
| 后端研发 | [后端绩效考核](/performance/performance-backend) |
| 研发运维 | [研发运维绩效考核](/performance/performance-devops) |
| 测试缺陷分级 | [测试缺陷等级量化标准](/performance/test-defect) |
| 生产问题分类 | [问题清单类型合并](/performance/question-list) |

统计人、月度结果核对及差异处理人、周统计与月度汇总的具体截止时间、跨月周数据归属待确认。本图为流程初稿，不新增评分指标、权重或审批节点。
