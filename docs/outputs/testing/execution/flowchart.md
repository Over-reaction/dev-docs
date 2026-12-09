<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 测试执行与缺陷管理流程图

研发提交明确版本和[自测记录](/outputs/development/coding/self-test-checklist)后，测试执行人核对环境、范围及已知问题，再按用例执行。BUG 修复继续沿用[问题登记、前后端定责、研发修复及产品复测](/workflow/bug)的职责。

<ExcalidrawViewer :scene="scene" />

1. 在[测试用例表](/outputs/testing/design/case-template)记录实际结果、执行人、时间和版本。结果区分通过、失败、阻塞、未执行。
2. 失败时用[缺陷单模板](/outputs/testing/execution/defect-template)记录复现步骤、预期、实际结果及证据，登记到现有腾讯文档问题记录。
3. 按[缺陷分级与关闭标准](/outputs/testing/execution/defect-standard)分级并确定处理人，按[缺陷修复与回归时限标准](/outputs/testing/execution/timing-standard)记录处理计划。跨方问题保留当前跟进人，根因待核实时标记待确认。
4. 责任人定位修复，填写原因、修改提交、影响范围和自测结果，通知原验证方复测。
5. 原验证方在修复版本复测。通过后按[关闭标准](/outputs/testing/execution/defect-standard#关闭与重新打开)更新状态，失败则重新打开。需要回归的内容进入[回归测试清单](/outputs/testing/regression/report-template#回归测试清单)。

测试中发现新需求或业务规则变化时交产品确认，不直接按 BUG 修改已确认行为。无法复现时保留证据和待补条件；重复问题关联主单，不删除原记录。

阶段结束时汇总已执行、未执行、阻塞、未关闭问题及影响，在[测试结果与结论](/outputs/testing/regression/report-template#测试结果与结论)留存结果。
