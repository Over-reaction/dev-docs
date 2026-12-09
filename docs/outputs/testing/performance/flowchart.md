<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 性能与稳定性测试流程图

需求、技术方案或变更影响涉及性能、兼容性或持续运行时，按项目分工开展专项测试。测试执行人明确范围与验证条件，研发核对技术影响及观测数据，项目负责人按现有安排协调环境和资源。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 明确目标 | 依据需求、验收约定及目标环境，在[性能测试方案模板](/outputs/testing/performance/plan-template)列出场景、指标和适用范围 |
| 核对准备条件 | 固定候选版本、环境、依赖和数据规模，准备监测方式。环境或指标待确认时记录缺口及对预期结论的影响 |
| 执行专项测试 | 按确认的场景和参数执行，记录实际运行条件、指标、兼容组合及异常。出现超出约定的异常时按测试方案处理 |
| 判定及复测 | 按[性能、兼容性与稳定性测试标准](/outputs/testing/performance/testing-standard)核对结果。发现问题关联缺陷，修复后复测受影响场景 |
| 输出结果 | 在[性能测试报告模板](/outputs/testing/performance/report-template)记录实际版本、指标、限制和后续安排，项目需要时关联[质量门禁](/outputs/testing/regression/gate-standard) |
