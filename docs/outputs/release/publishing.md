<script setup>
import ExcalidrawViewer from "../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./publishing.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 版本发布与上线流程

需求、优化和 BUG 均沿用现有流程的测试及发布入口。本页补充发布准备、验证和异常处理，不增加客户或部门审批环节。

<ExcalidrawViewer :scene="scene" />

| 节点 | 负责人员 | 完成要求 |
| --- | --- | --- |
| 提交发布材料 | 交付研发 | 提供[发布申请](/outputs/release/templates#发布申请与安排确认)、[部署与回滚方案](/outputs/release/templates#部署方案与回滚预案)、测试结果和交付产物 |
| 确认安排 | 项目负责人 | 沿用现有职责确认范围、环境、时间、执行人和业务验证人；记录结果 |
| 核对版本 | 交付研发 | 按[版本规范](/changelog/)核对 `Version.md`、发布批次、目标环境公共分支和提交 |
| 准备产物 | 交付研发 | 按项目已有方式手动或 CI/CD 打包，核对版本、产物及配置；不要求引入新流水线 |
| 执行发布 | 非生产由研发；生产由研发运维 | 按 `Version.md` 和部署方案执行，保存操作时间和结果 |
| 验证与通知 | 发布执行人、约定业务验证人 | 按[上线前检查表](/outputs/release/templates#上线前检查表)及发布后验证项核对，通知研发和产品，记录实际版本 |
| 完成交付 | 任务负责人 | 正常后闭合任务；首次上线或维护范围变化时完成[运维交接](/outputs/release/handover) |

## 发布异常

按[发布准入与回滚标准](/outputs/release/release-standard)停止继续扩大影响，记录现象并联系项目负责人及相关研发。执行已有回滚预案后验证业务与数据；回滚仍异常时进入[事件响应](/outputs/release/operations)。

回滚不能替代研发修复。修复后重新自测、复测及发布验证，保留本次失败批次和恢复记录，不能覆盖成一次成功发布。

紧急发布是否允许简化既有确认、由谁授权及事后补充时限待确认；本稿不自行设置紧急豁免。
