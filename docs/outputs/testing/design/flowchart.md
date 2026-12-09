<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 测试计划与用例设计流程图

需求和技术方案能够说明本次实现后开展，由本次测试执行人整理，研发提供实现影响和环境要求，产品澄清业务预期。评审可以与需求或方案讨论合并，不新增固定会议。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成什么 |
| --- | --- |
| 确定范围 | 按[测试计划模板](/outputs/testing/design/plan-template)明确需求版本、改动功能、关联旧功能、环境及执行人 |
| 设计用例 | 按[测试用例模板](/outputs/testing/design/case-template)写前提、输入、操作和可判断的预期结果 |
| 核对覆盖 | 按[测试用例覆盖率标准](/outputs/testing/design/coverage-standard)核对需求、正常及异常场景、权限、数据变化和关联流程 |
| 评审用例 | 产品核对业务预期，研发核对实现影响，用[用例评审检查表](/outputs/testing/design/review-checklist)记录遗漏及修改结果 |
| 准备执行 | 固定用例版本，准备账户、测试数据和环境，交[测试执行与缺陷管理](/outputs/testing/execution/flowchart) |

用例预期不能只写“正常”“符合要求”，应写清页面状态、返回信息或数据结果。例如“无该项目权限的账户访问详情时被拒绝，不能读到项目数据”。

没有业务依据的预期先请产品确认；环境或数据未准备好时标记阻塞，不把无法执行的用例写为通过。已有相同用例可引用，只补变化部分。
