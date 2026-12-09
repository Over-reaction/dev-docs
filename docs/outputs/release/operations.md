<script setup>
import ExcalidrawViewer from "../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./operations.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 运维事件响应流程

监控告警、用户反馈或巡检发现异常时开展。研发运维处理运行环境问题，相关研发处理代码和业务逻辑问题；原因未明确时共同排查，不等待定责结束再恢复服务。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要做什么 |
| --- | --- |
| 登记并响应 | 在[事件工单](/outputs/release/templates#运维事件工单)记录首次发现、影响和联系人，沿用项目已有通知方式 |
| 初步判断 | 按[现有故障等级](/responsibilities/devops)定为 P0～P4；影响变化时调整并留依据 |
| 协同处理 | 研发运维核对环境、日志、资源和近期变更；研发核对代码、接口及数据，记录实际处理人 |
| 止损与恢复 | 按已确认预案采取恢复操作，涉及变更保留步骤与结果；权限不足时联系具备原有权限的人员 |
| 验证恢复 | 技术人员检查服务，业务验证人核对关键业务和数据，记录临时恢复及最终解决时间 |
| 跟进问题 | 更新工单和通知结果；遗留原因及预防措施进入[故障复盘](/outputs/release/postmortem) |

发现信息不全时先登记已知内容再补充；无法按现有时限推进、影响扩大或需要其他资源时，向项目负责人说明影响、已尝试操作和需要的支持。统一升级联系人、值班安排和升级时限待确认，不虚构值班组或全天候承诺。

原故障时限和计时口径见[事件标准](/outputs/release/incident-standard)。数据恢复前核对备份和操作范围，不凭未经验证的命令修改生产数据。
