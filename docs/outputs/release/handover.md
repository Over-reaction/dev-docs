<script setup>
import ExcalidrawViewer from "../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./handover.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 运维交接流程

首次上线、维护人员变化或部署和运维方式变化时开展。交付研发整理应用及数据资料，研发运维核验部署、监控、备份和恢复内容；接收人按实际维护范围确认。

<ExcalidrawViewer :scene="scene" />

1. 项目负责人明确移交范围、移交人、接收人及时间，日常发布只补本次变化。
2. 移交人按[软件交付移交清单](/outputs/release/handoff/handoff-checklist)提供代码版本、部署、配置来源、接口和依赖、监控、备份恢复及遗留问题。
3. 接收人核对资料可访问，按项目条件验证构建 / 部署、启停、日志、健康检查及恢复方法。无法在生产演练的操作，记录验证环境及限制，不写为已完成生产验证。
4. 资料缺失或验证失败时记录处理人、计划及影响；影响实际接手维护的缺口补齐后再确认交接完成。
5. 在原记录中确认接收结果，更新维护人和资料入口；账号权限按现有受控方式交接，表单只记录获取方式。

输出为一份交接清单及可使用的[运维手册](/outputs/release/operations-manual-template)。已有后端、前端生命线中的交接说明和[运维职责](/responsibilities/devops)直接复用，不另造一套离职或人员审批制度。
