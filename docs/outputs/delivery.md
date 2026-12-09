# 研发体系 V1.0 交付说明

本次按研发部范围完成 11 个模块的初稿，累计新增 65 份 Markdown，并补充根目录、技术规划、组件三个既有概览页，配套新增 23 份 Excalidraw 流程图。清单两表的 134 个来源条目均有对应去向，重复项合并到同一文档或章节。

根目录和 11 个一级模块均有自己的 `index.md`，包含版本号、修订人、修订时间、职责说明和快速导航。修订人尚未明确，统一保留“待确认”。

## 已完成文件

| 模块 | 新增与补充的 Markdown 文件 |
| --- | --- |
| 导航与核对（5） | [总览 index](/outputs/)、[使用与模块导航](/outputs/rd-management)、[逐项对照](/outputs/coverage)、[待确认事项](/outputs/confirmations)、本交付说明 |
| 技术规划与架构（6） | [index](/outputs/technicalPlanning/)、[roadmap](/outputs/technicalPlanning/roadmap)、[selection-standard](/outputs/technicalPlanning/selection-standard)、[architecture-review](/outputs/technicalPlanning/architecture-review)、[architecture-standard](/outputs/technicalPlanning/architecture-standard)、[templates](/outputs/technicalPlanning/templates) |
| 技术规范（5） | [index](/outputs/standards/)、[publishing](/outputs/standards/publishing)、[execution](/outputs/standards/execution)、[document-standard](/outputs/standards/document-standard)、[templates](/outputs/standards/templates) |
| 组件（3） | [index](/outputs/component/)、[version-standard](/outputs/component/version-standard)、[quality-checklist](/outputs/component/quality-checklist) |
| 项目方案（5） | [index](/outputs/solution/)、[preparation](/outputs/solution/preparation)、[review](/outputs/solution/review)、[acceptance-standard](/outputs/solution/acceptance-standard)、[templates](/outputs/solution/templates) |
| 开发（7） | [index](/outputs/development/)、[planning](/outputs/development/planning)、[estimation-standard](/outputs/development/estimation-standard)、[coding](/outputs/development/coding)、[review](/outputs/development/review)、[acceptance-standard](/outputs/development/acceptance-standard)、[templates](/outputs/development/templates) |
| 测试（7） | [index](/outputs/testing/)、[design](/outputs/testing/design)、[execution](/outputs/testing/execution)、[regression](/outputs/testing/regression)、[defect-standard](/outputs/testing/defect-standard)、[gate-standard](/outputs/testing/gate-standard)、[templates](/outputs/testing/templates) |
| 交付运维（8） | [index](/outputs/release/)、[publishing](/outputs/release/publishing)、[release-standard](/outputs/release/release-standard)、[handover](/outputs/release/handover)、[operations](/outputs/release/operations)、[incident-standard](/outputs/release/incident-standard)、[postmortem](/outputs/release/postmortem)、[templates](/outputs/release/templates) |
| 质量度量（5） | [index](/outputs/quality/)、[collection](/outputs/quality/collection)、[improvement](/outputs/quality/improvement)、[metric-standard](/outputs/quality/metric-standard)、[templates](/outputs/quality/templates) |
| 合规适配（5） | [index](/outputs/compliance/)、[rectification](/outputs/compliance/rectification)、[adaptation](/outputs/compliance/adaptation)、[acceptance-standard](/outputs/compliance/acceptance-standard)、[templates](/outputs/compliance/templates) |
| 能力预研（6） | [index](/outputs/capability/)、[assessment](/outputs/capability/assessment)、[capability-standard](/outputs/capability/capability-standard)、[research](/outputs/capability/research)、[admission-standard](/outputs/capability/admission-standard)、[templates](/outputs/capability/templates) |
| 资源结算（6） | [index](/outputs/resources/)、[allocation](/outputs/resources/allocation)、[estimation-standard](/outputs/resources/estimation-standard)、[outsourcing](/outputs/resources/outsourcing)、[settlement](/outputs/resources/settlement)、[templates](/outputs/resources/templates) |

上表链接对应所在模块下的同名 `.md`，目录链接对应 `index.md`。新增流程图与引用它的流程文档同目录、同名，继续由现有 `ExcalidrawViewer` 展示；技术路线、任务排期和两个组件流程复用原图。

## 复用文件

| 既有资料 | 复用方式 |
| --- | --- |
| [需求](/workflow/)、[优化](/workflow/optimization)、[BUG](/workflow/bug)流程 | 保留需求确认、产品与客户测试、任务和问题登记及发布分工 |
| [技术路线流程图](/outputs/technicalPlanning/flowchart)、[任务分解与排期图](/outputs/development/flowchart) | 新稿补充责任、操作及表单，不重复画原图 |
| [组件识别图](/outputs/component/identification/flowchart)、[组件说明模板](/outputs/component/identification/template)、[可复用判定](/outputs/component/identification/standard) | 直接复用组件识别、层级及 R1～R7 要求 |
| [组件入库图](/outputs/component/repository/flowchart)、[入库申请](/outputs/component/repository/entryTemplate) | 沿用材料、Owner、上架及维护记录，补版本和准入检查 |
| [HTML](/frontend/standards/html)、[CSS](/frontend/standards/css)、[JavaScript](/frontend/standards/javascript)、[Vue 3](/frontend/standards/vue3)、[微信小程序](/frontend/standards/weixin) | 编码规范按实际技术栈引用，不重写 |
| [后端编码](/backend/standards/coding-guidelines)、[异常日志](/backend/standards/exception-logging)、[单元测试](/backend/standards/unit-testing)、[安全](/backend/standards/security)、[MySQL](/backend/standards/mysql) | 直接沿用强制、推荐及参考要求 |
| [前端技术方案](/frontend/other/technical-design)、[后端技术方案](/backend/other/technical-design)、[接口文档](/backend/other/api-standard)、[接口权限](/backend/other/api-permission-design) | 沿用功能命名、实现内容和 Apifox 管理方式 |
| [前端项目结构](/frontend/other/project-structure)、[后端通用结构](/backend/other/project-structure)、[单体](/backend/other/monolith-project-structure)、[微服务](/backend/other/microservice-project-structure)、[客户端](/backend/other/client-project-structure) | 架构及代码检查按实际项目选择引用 |
| [前端自测](/frontend/other/self-test) | 保留原完整 / 轻量表入口，补本次版本与执行结果记录 |
| [测试缺陷等级](/performance/test-defect)、[问题分类](/performance/question-list) | 沿用 S0～S3 与 Q1～Q9，不新增扣分规则 |
| [前端绩效](/performance/performance-frontend)、[后端绩效](/performance/performance-backend)、[运维绩效](/performance/performance-devops) | 质量分析与正式计分各按来源执行，不改权重和规则 |
| [版本规范](/changelog/)、[运维职责](/responsibilities/devops)、[服务器指标](/backend/other/server-operations-standard) | 沿用版本算法、生产部署分工、P0～P4 时限及运行指标 |
| [前端生命线](/responsibilities/lfeline-frontend)、[后端生命线](/responsibilities/lfeline-backend)、[项目对接估算](/performance/quantitativeFormula) | 引用交接和能力证据；熟悉工时不转用为开发定额 |

## 菜单与保留范围

顶部“文档输出”进入根目录 `index.md`；侧边栏每个一级标题均可点击，进入自己的 `index.md`，右侧箭头单独展开或收起子菜单。顺序为：体系说明、技术规划、技术规范、组件、项目方案、开发、测试、交付运维、质量度量、合规适配、能力预研、资源结算。

按补充要求完善了根目录、技术规划和组件三个既有概览页，并将技术规划页原有的组件链接改为本模块导航。其他原有正文、流程图、目录及地址保持不变，未改依赖和组件。菜单保留原流程入口，组件入库下的未完成占位文件仍保留。

## 待确认和未完成内容

[待确认清单](/outputs/confirmations)有 21 组事项，主要包括确认权限、技术职级、工时及单价、量化门槛、外包规则和 SLA 计时。确认前不能把这些初稿内容作为正式定级、奖惩或结算依据。

研发清单范围内没有未提供去向的条目。未完成的是公司制度确认、真实项目数据与人员信息填入、项目实操试用及正式发布；产品部文档不在本次范围。等保正式测评、适配证书及项目验收也需实际项目另行完成，不能由模板代替。

## 验证情况

- 覆盖检查：两表 83 + 51 个研发条目均已对应到文档或章节，无遗漏；未扩展产品部范围。
- 菜单检查：新增文档及 12 个根目录、一级模块概览均有菜单入口，按工作顺序分组，保留原流程入口。
- 链接检查：体系文档的站内链接目标及章节锚点通过校验；23 份新增流程图均被对应文档引用。
- 构建检查：`pnpm docs:build` 通过。存在第三方组件的 `use client` 和大包提示，未关闭链接检查或修改依赖。
- 页面预览：已查看总览、架构流程图及其全屏展示、测试表单和章节跳转；已修正表单下划线被 Markdown 解析导致填写位置不清的问题。根目录及 11 个一级模块的标题点击跳转已逐一验证，均进入各自概览并显示版本、修订信息、职责及快速导航。
- 保留检查：本次原有文件变更限于导航配置和用户要求补充的三个概览，原有工作流程、技术标准及工作区开发流程文件保留。

验证覆盖文档及站点呈现；公司制度确认、项目实际数据验证和流程试用仍按上方未完成事项处理。
