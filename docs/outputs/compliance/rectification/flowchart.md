<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 等保测评与整改流程图

项目明确有等保测评、安全整改或政务云接入要求时使用。项目负责人收集适用范围、正式要求及问题清单，研发组长协调应用整改，研发运维处理环境配置，按项目已有对接方式提交证据。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的内容 |
| --- | --- |
| 确认依据 | 取得项目等级、系统边界、适用要求和测评问题；未知内容记待确认，不预设二级或三级 |
| 对照自查 | 用[测评项自查表](./assessment-checklist)逐条关联正式要求及证据；公司内部安全规范可作应用检查依据 |
| 安排整改 | 使用[整改方案模板](./plan-template)，按[整改优先级与闭环判定标准](./closure-standard)确定顺序、责任人及复查方法 |
| 实施验证 | 研发或研发运维按范围修改；生产变更走[发布流程](/outputs/release/publishing/flowchart)，保存修改及复查证据 |
| 提交复核 | 项目负责人组织向原问题提出方提交材料，按[闭环判定标准](./closure-standard)记录复核结论；未通过项继续跟进 |

内部自查参考[应用安全](/backend/standards/security)、[接口权限](/backend/other/api-permission-design)和[运维职责](/responsibilities/devops)。它们不能代替项目的完整测评项或正式测评结论。

标准信息可在[国家标准公开系统：GB/T 22239-2019](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=BAFB47E8874764186BDB7865E8344DAF)核对；项目实际适用标准、版本、等级和检查项仍需取得确认，不据此自行确定项目等级。

遇到不适用或无法整改项，记录依据、影响及需要确认的处理方式；没有正式确认时不能写“已豁免”或“测评通过”。输出为整改方案、自查和复核证据。
