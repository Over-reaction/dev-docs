<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 需求分析与确认流程图

从已受理事项出发，由产品梳理业务目标、规则和验收条件，研发协助识别依赖及实现约束。新增需求按[需求流程](/workflow/)执行部门主管确认、研发初审和客户签字等节点。优化沿用[优化流程](/workflow/optimization)的初审、需求评审和业务规则确认安排。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 澄清目标 | 引用受理记录及原始材料，明确要解决的问题、使用角色、业务边界和不纳入本次的范围 |
| 编写需求说明 | 使用[需求分析说明书模板](/outputs/solution/analysis/analysis-template)梳理业务流程、正常及异常分支、权限、数据规则和验收场景，关联原型、功能清单及业务流程图 |
| 核对实施条件 | 按[完整性与可实施性标准](/outputs/solution/analysis/readiness-standard)核对材料。业务规则不明确时请产品补充或按现有流程向客户确认，技术未知项记录待验证事项 |
| 评审与确认 | 使用[需求确认记录表](/outputs/solution/analysis/confirmation-template)记录评审对象、结论及确认凭据。补充或修改后复核受影响的条目 |
| 交接研发 | 固定通过版本和验收条件，关联原需求记录，交给[技术可行性评估](/outputs/solution/feasibility/flowchart)。确认后调整业务范围时进入[需求变更管理](/outputs/solution/change/flowchart) |
