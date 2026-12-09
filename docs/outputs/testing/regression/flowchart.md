<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 回归测试与质量门禁流程图

缺陷修复后及移交上线前开展。研发说明改动影响，测试执行人确定回归范围，产品按[现有流程](/workflow/)组织客户上线前测试。

<ExcalidrawViewer :scene="scene" />

| 节点 | 完成要求 |
| --- | --- |
| 确定回归版本 | 固定提交 / 产物与环境，不能混用不同版本的结果 |
| 列明范围 | 使用[回归测试清单](/outputs/testing/regression/report-template#回归测试清单)，包含原缺陷、修改影响的旧功能及关键业务流程 |
| 执行与修复 | 记录结果和证据；失败回研发修复，再复测相关范围 |
| 核对门禁 | 按[质量门禁指标标准](/outputs/testing/regression/gate-standard)及[上线前测试检查表](/outputs/testing/regression/release-checklist)核对适用要求 |
| 输出结论 | 在[回归测试报告](/outputs/testing/regression/report-template)记录测试结论、未决问题和客户测试依据，移交[发布流程](/outputs/release/publishing/flowchart) |

客户测试未完成、关键问题未关闭、必测项阻塞或结果不可定位时，记录具体缺口及跟进人，不提交“符合上线条件”的结论。

变更版本后，根据实际差异确认原结果是否仍适用；影响范围不清时由研发先说明，再补回归。紧急修复也要保留本次验证结果，紧急授权及补测安排的公司统一规则待确认。
