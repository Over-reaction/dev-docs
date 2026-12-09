<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 安全开发管理流程图

新增功能、调整接口权限或数据处理方式、变更依赖和部署配置时，按已有的设计、开发、评审和发布流程落实本次安全要求。

<ExcalidrawViewer :scene="scene" />

| 阶段 | 谁来做 | 完成要求 |
| --- | --- | --- |
| 设计 | 方案编写人 | 在方案中说明访问角色、数据范围、敏感数据流向和外部依赖。接口权限按[接口权限设计规范](/backend/other/api-permission-design)记录 |
| 开发与自测 | 研发人员 | 按[安全编码规范](./coding-standard)实现，在原自测记录中保存验证结果。涉及依赖变更时按[第三方依赖安全管理规范](../vulnerability-remediation/dependency-standard)核对 |
| 评审 | 评审人 | 按[安全编码检查表](./coding-checklist)查看本次改动和证据，结论记入原评审。有问题退回修改，发现漏洞按[漏洞整改流程](../vulnerability-remediation/flowchart)登记 |
| 测试与上线 | 测试执行人、研发运维 | 验证受影响的权限、数据和异常场景。环境变更由研发运维按[安全与合规职责](/responsibilities/devops#_2-6-安全与合规管理)核对账号、补丁、端口和访问策略，结果记入巡检或发布记录。生产变更按[发布流程](/outputs/release/publishing/flowchart)执行 |

未通过项修正后再进入下一环节。检查无法完成时，在原记录写清原因、待验证范围和后续安排，按项目现有合入及发布条件处理。设计、评审、自测及发布记录可作为本次安全检查的依据。
