<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 质量数据采集与统计流程图

需要复盘项目质量、工期、投入和返工情况时使用。先从现有任务表、问题登记、日报及发布记录取数，不要求研发重复填一套日报。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 责任与工作 | 输出 |
| --- | --- | --- |
| 明确范围 | 研发组长组织，项目负责人提供范围及交付变更；明确项目、版本、周期和用途 | 本次统计说明 |
| 采集明细 | 任务和问题负责人补充原记录中的缺失字段，汇总人沿用项目分工 | [缺陷与工时数据统计表](/outputs/testing/collection/statistics-template) |
| 核对口径 | 汇总人核对[缺陷分级及去重](/outputs/testing/collection/defect-statistics-standard)和[BUG率与返工率统计标准](/outputs/testing/collection/rate-standard)，确认数据源及关联关系 | 数据差异及修正记录 |
| 固定快照 | 记录取数时间、来源链接、覆盖范围及缺口 | 可追溯统计结果 |
| 交给分析 | 研发组长组织分析实际问题 | [效能分析与改进](/outputs/testing/improvement/flowchart)输入 |

根因不明、未填工时、验收日期缺失时标记数据缺口并继续统计可核对部分，不用零填补。数据源冲突时保留双方记录并请实际负责人核对，不能只选择较好看的数值。

采集周期和固定汇总人待确认。本流程按项目复盘或实际分析需要开展，不另设每周报送任务；绩效数据仍按原绩效页面执行。
