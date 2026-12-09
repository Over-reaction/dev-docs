<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 版本发布与上线流程图

需求、优化和 BUG 均沿用现有流程的测试及发布入口。本页补充发布准备、验证和异常处理，不增加客户或部门审批环节。

<ExcalidrawViewer :scene="scene" />

| 节点 | 负责人员 | 完成要求 |
| --- | --- | --- |
| 提交发布材料 | 交付研发 | 提供[发布申请单](/outputs/release/publishing/request-template)、[部署方案与回滚预案](/outputs/release/handoff/deployment-record-template#部署方案与回滚预案)、测试结果和交付产物 |
| 确认安排 | 项目负责人 | 沿用现有职责确认范围、环境、时间、执行人和业务验证人；记录结果 |
| 核对版本 | 交付研发 | 按[版本号命名与升级规范](/outputs/release/versioning/number-standard)核对 `Version.md`、发布批次、目标环境公共分支和提交 |
| 核对制品及准备条件 | 交付研发及发布执行人 | 按项目已有方式构建或取得已登记的制品，使用[上线前检查表](/outputs/release/publishing/preflight-checklist)核对版本、制品、配置和执行条件 |
| 执行发布 | 非生产由研发；生产由研发运维 | 按 `Version.md` 和部署方案执行，保存操作时间和结果 |
| 验证与通知 | 发布执行人、约定业务验证人 | 按[部署执行与验证记录表](/outputs/release/handoff/deployment-record-template)验证业务、数据和服务，通知研发与产品并更新[版本发布记录表](/outputs/release/publishing/record-template) |
| 完成交付 | 任务负责人 | 正常后闭合任务；首次上线或维护范围变化时完成[运维交接](/outputs/release/handover) |

## 发布异常

按[发布准入与回滚判定标准](/outputs/release/publishing/release-standard)停止继续扩大影响，记录现象并联系项目负责人及相关研发。按[版本回滚操作规范](/outputs/release/handoff/rollback-standard)执行已确认的回滚预案及验证。回滚仍异常时进入[事件响应](/outputs/operations/incident/flowchart)。

回滚不能替代研发修复。修复后重新自测、复测及发布验证，保留本次失败批次和恢复记录，不能覆盖成一次成功发布。

紧急发布是否允许简化既有确认、由谁授权及事后补充时限待确认；本稿不自行设置紧急豁免。
