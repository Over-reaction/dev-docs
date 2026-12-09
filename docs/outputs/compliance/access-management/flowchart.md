<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 系统账号权限管理流程图

账号开通、角色变更、成员退出、临时权限到期或定期审查时使用。适用于业务系统、代码仓库、服务器、数据库和相关管理平台。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 谁来做、做什么 |
| --- | --- |
| 发起申请或审查 | 申请人按[权限申请单](./request-template)提供内容。调岗、离职、外部人员退出或临时授权到期时，相关事项跟进人通知系统维护人处理。计划审查时填写[定期审查表](./review-checklist) |
| 核对依据和范围 | 按项目现有授权分工确认使用人、系统、环境、实际用途、角色、数据范围和有效期。信息不足时回到原记录补齐 |
| 开通、调整或回收 | 由具备该系统操作权限的人员按[账号、角色与权限管理规范](./access-standard)执行。保留所需权限，撤除原任务已不需要的授权 |
| 核对并记录 | 执行人核对系统实际授权与确认范围。存在差异时修正并复查，最终记录执行人、时间和结果 |

发现疑似未授权访问时通知系统维护人，按[运维事件响应流程](/outputs/operations/incident/flowchart)处理。各系统确认权限、统一审查周期和记录留存要求见[待确认事项](/outputs/confirmations) C24。
