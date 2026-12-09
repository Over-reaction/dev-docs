<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 技术方案编制流程图

[需求分析与确认](/outputs/solution/analysis/flowchart)完成后，承担实现的研发人员依据已确认范围和[技术可行性评估](/outputs/solution/feasibility/flowchart)结论编写方案。方案说明具体实现和异常处理，可引用对应版本的需求说明及验证记录。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 工作与责任 | 输出 |
| --- | --- | --- |
| 核对输入 | 研发人员核对需求版本、原型、功能清单、业务流程及验收要求；缺少业务规则时请产品补充 | 可引用的确认材料及待确认问题 |
| 设计实现 | 按[方案编制颗粒度标准](/outputs/solution/preparation/granularity-standard)说明输入、处理、输出和异常，前后端共同核对数据和权限规则 | [技术方案模板](/outputs/solution/preparation/design-template) |
| 同步接口 | 后端按[接口文档标准](/backend/other/api-standard)在 Apifox 维护唯一正式定义，前端核对调用约定 | [接口设计说明](/outputs/solution/preparation/interface-template)及正式接口链接 |
| 自查并提交 | 编写人按[方案评审检查表](/outputs/solution/review/review-checklist)自查，研发组长组织[项目技术方案评审](/outputs/solution/review/flowchart) | 可评审的方案版本 |

业务边界不明确时返回[需求确认](/outputs/solution/analysis/flowchart)。影响实现的技术假设回到[可行性评估](/outputs/solution/feasibility/flowchart)补充验证。
