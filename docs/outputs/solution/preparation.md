<script setup>
import ExcalidrawViewer from "../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./preparation.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 技术方案编制流程

需求按[现有流程](/workflow/)完成确认并进入技术评审后，由承担实现的研发人员编写。方案说明“准备怎么实现”，不重复需求说明书，也不预填自测结果。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 工作与责任 | 输出 |
| --- | --- | --- |
| 核对输入 | 研发人员核对需求版本、原型、功能清单、业务流程及验收要求；缺少业务规则时请产品补充 | 可引用的确认材料及待确认问题 |
| 设计实现 | 前后端分别说明输入、处理、输出和异常；涉及共同数据或权限时一起确认 | [技术方案](/outputs/solution/templates#技术方案模板) |
| 同步接口 | 后端按[接口文档标准](/backend/other/api-standard)在 Apifox 维护唯一正式定义，前端核对调用约定 | [接口设计说明](/outputs/solution/templates#接口设计说明模板)及正式接口链接 |
| 自查并提交 | 编写人按[方案检查表](/outputs/solution/templates#技术方案评审检查表)自查，研发组长组织[评审](/outputs/solution/review) | 可评审的方案版本 |

业务边界不明确时返回需求确认；技术不确定项先做针对性验证。不得把未确认的业务规则写成研发自行决定的默认行为。

## 技术方案编制颗粒度标准

按可以独立实现和验收的功能编写，例如“合同管理—合同列表—新增/编辑合同—合同方更新”。同一功能的前后端方案可放在一份文档，不按每个按钮、每个方法拆文档。

- 每个功能写清功能说明、输入条件、处理规则、输出结果、异常处理，沿用[前端](/frontend/other/technical-design)和[后端](/backend/other/technical-design)标准。
- 涉及数据变更时说明字段、关联、事务及存量数据；涉及权限时链接到实际鉴权方式和数据范围。
- 涉及跨模块、第三方调用或部署变更时补充影响、失败处理和恢复；不涉及的部分省略或注明不适用。
- 复杂交互、技术难点按实际需要补充；已有接口字段和架构图只引用原件。

只有需求复述、缺少关键处理分支，或把多个无法一起验收的功能混写时，不符合颗粒度要求，补充或拆分后再评审。
