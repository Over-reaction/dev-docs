<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 运维事件响应流程图

监控告警、用户反馈或巡检发现异常时开展。研发运维处理运行环境问题，相关研发处理代码和业务逻辑问题；原因未明确时共同排查，不等待定责结束再恢复服务。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要做什么 |
| --- | --- |
| 登记并响应 | 在[运维事件工单](/outputs/operations/incident/ticket-template)记录首次发现、影响和联系人，沿用项目已有通知方式 |
| 初步判断 | 按[事件分级与响应时限标准](/outputs/operations/incident/response-standard)定为 P0～P4，影响变化时调整并留依据 |
| 协同处理 | 研发运维核对环境、日志、资源和近期变更；研发核对代码、接口及数据，记录实际处理人 |
| 止损与恢复 | 按已确认预案采取恢复操作，涉及数据时按[数据备份与恢复](/outputs/operations/backup/flowchart)核对恢复条件和范围。需要额外协作时按[升级与通知机制](/outputs/operations/incident/escalation-standard)处理 |
| 验证恢复 | 技术人员检查服务，业务验证人核对关键业务和数据，记录临时恢复及最终解决时间 |
| 跟进问题 | 更新工单和通知结果，遗留原因及预防措施进入[故障复盘与整改](/outputs/operations/postmortem/flowchart) |

发现信息不全时先登记已知内容。无法按现有时限推进或影响扩大时，及时同步项目负责人，说明已采取的措施和需要的支持。
