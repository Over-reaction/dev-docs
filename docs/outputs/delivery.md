# 研发体系 V1.0 交付说明

本目录按研发部范围维护 10 个业务模块。清单两表的 134 个来源条目均已记录去向或处理方式，重复项合并到同一文档或章节。技术规划与架构演进和技术标准与规范合并为“技术规划与架构治理”。

根目录及各一级模块均以对应的 `index.md` 概览页作为入口，技术资产模块展示版本信息、职责说明和快速导航。修订人尚未明确的文档统一保留“待确认”。

## 已完成文件

| 模块 | 新增与补充的 Markdown 文件 |
| --- | --- |
| 导航与核对（5） | [总览 index](/outputs/)、[使用与模块导航](/outputs/rd-management)、[逐项对照](/outputs/coverage)、[待确认事项](/outputs/confirmations)、本交付说明 |
| 技术规划与架构治理（19） | [模块概览及 18 项产出物](/outputs/technicalPlanning/)。流程资料分别归入技术路线规划、架构设计与评审、技术规范制定与发布、技术规范执行检查 |
| 需求分析与技术方案（24） | [模块概览及 23 项产出物](/outputs/solution/)。覆盖需求受理、分析确认、变更、技术可行性评估及技术方案编制与评审 |
| 软件设计与研发实现（25） | [模块概览及 24 项三级入口](/outputs/development/) |
| 项目研发与进度管理（27） | [模块概览及 24 项三级入口](/outputs/resources/)，另含[外包协同](/outputs/resources/outsourcing)和[外包评价与结算表](/outputs/resources/outsourcing-templates) |
| 技术资产与知识管理（9） | [概览 index](/outputs/technicalAssets/)、[识别与沉淀流程图](/outputs/technicalAssets/asset/identification/flowchart)、[入库与复用管理流程图](/outputs/technicalAssets/asset/repository/flowchart)、[分类与可复用性判定标准](/outputs/technicalAssets/asset/identification/standard)、[技术资产说明文档模板](/outputs/technicalAssets/asset/identification/description-template)、[入库申请表](/outputs/technicalAssets/asset/repository/entry-template)、[技术资产使用登记与反馈模板](/outputs/technicalAssets/asset/repository/usage-feedback-template)、[技术文档管理流程图](/outputs/technicalAssets/knowledge/document-management)、[技术文档规范](/outputs/technicalAssets/knowledge/standard) |
| 测试（7） | [index](/outputs/testing/)、[design](/outputs/testing/design)、[execution](/outputs/testing/execution)、[regression](/outputs/testing/regression)、[defect-standard](/outputs/testing/defect-standard)、[gate-standard](/outputs/testing/gate-standard)、[templates](/outputs/testing/templates) |
| 交付运维（8） | [index](/outputs/release/)、[publishing](/outputs/release/publishing)、[release-standard](/outputs/release/release-standard)、[handover](/outputs/release/handover)、[operations](/outputs/release/operations)、[incident-standard](/outputs/release/incident-standard)、[postmortem](/outputs/release/postmortem)、[templates](/outputs/release/templates) |
| 质量度量（5） | [index](/outputs/quality/)、[collection](/outputs/quality/collection)、[improvement](/outputs/quality/improvement)、[metric-standard](/outputs/quality/metric-standard)、[templates](/outputs/quality/templates) |
| 信息安全与技术合规（9） | [模块概览](/outputs/compliance/)，新增[安全开发规范](/outputs/compliance/secure-development)、[漏洞检测与整改流程](/outputs/compliance/vulnerability-remediation)、[账号与权限管理规范](/outputs/compliance/access-management)、[数据安全管理规范](/outputs/compliance/data-security)，复用[等保整改](/outputs/compliance/rectification)、[信创适配](/outputs/compliance/adaptation)、[判定标准](/outputs/compliance/acceptance-standard)和[配套表单](/outputs/compliance/templates) |
| 能力预研（6） | [index](/outputs/capability/)、[assessment](/outputs/capability/assessment)、[capability-standard](/outputs/capability/capability-standard)、[research](/outputs/capability/research)、[admission-standard](/outputs/capability/admission-standard)、[templates](/outputs/capability/templates) |

上表链接对应所在模块下的同名 `.md`，目录链接对应 `index.md`。新增流程图与引用它的流程文档同目录、同名，继续由现有 `ExcalidrawViewer` 展示；技术路线与任务排期复用原图，技术资产的两张流程图已同步改写，增加直接复用、目标项目验证与版本退出分支。

## 复用文件

| 既有资料 | 复用方式 |
| --- | --- |
| [需求](/workflow/)、[优化](/workflow/optimization)、[BUG](/workflow/bug)流程 | 保留需求确认、产品与客户测试、任务和问题登记及发布分工 |
| [技术路线流程图](/outputs/technicalPlanning/roadmap/flowchart)、[任务分解与排期图](/outputs/resources/scheduling/flowchart) | 复用原图，补充执行责任、操作及表单 |
| [资产识别图](/outputs/technicalAssets/asset/identification/flowchart)、[通用判定](/outputs/technicalAssets/asset/identification/standard) | 保留流程图及分类、复用价值与复用能力判定标准 |
| [资产入库复用图](/outputs/technicalAssets/asset/repository/flowchart)、[入库申请表](/outputs/technicalAssets/asset/repository/entry-template) | 保留流程图，申请表仅记录申请信息 |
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

顶部“文档输出”进入根目录 `index.md`；侧边栏一级标题进入对应模块的 `index.md` 概览页。点击“技术资产与知识管理”进入模块概览页，点击其下“技术知识沉淀”仍进入识别与沉淀流程。右侧箭头单独展开或收起子菜单。其他模块顺序沿用原配置。

“技术规划与架构治理”采用模块、流程、产出物三级菜单。四个流程下的 18 个入口使用各自的文档名称。四张 Excalidraw 流程图随页面迁移，原技术文档规范的通用要求归入[技术文档规范](/outputs/technicalAssets/knowledge/standard)。

“需求分析与技术方案”紧随“技术规划与架构治理”，沿用三级菜单并吸收原“项目技术方案”模块。方案编制和评审流程图随页面迁移，新增需求受理、分析确认、变更管理和可行性评估四张流程图。

“软件设计与研发实现”紧随“需求分析与技术方案”，整合原“开发实现”模块。编码自测与代码评审流程图沿用原图，新增软件详细设计、数据库设计评审、SQL 审核执行和软件集成联调四张流程图。

“项目研发与进度管理”紧随“软件设计与研发实现”，纳入原“产能与结算”及任务分解与排期资料。排期、资源调配和结算评价复用原流程图，新增立项计划、进度风险及验收关闭三张流程图。原外包流程及表单从模块概览进入。

“技术资产与知识管理”下的“技术知识沉淀”分组保留两张流程图、分类与可复用性判定标准、技术资产说明文档模板、入库申请表和使用登记与反馈模板六个入口。现有资料统一移至 `technicalAssets/asset/`，路由使用 `/outputs/technicalAssets/asset/` 前缀；`technicalAssets/knowledge/` 新增“技术文档管理”分组及流程图，路由为 `/outputs/technicalAssets/knowledge/document-management`。三张图均由现有 `ExcalidrawViewer` 展示，入库申请表沿用 `entry-template.md` 地址。其余配套文件已删除，不改依赖及站点组件。

## 待确认和未完成内容

[待确认清单](/outputs/confirmations)有 25 组事项，包含确认权限、需求优先级、技术职级、工时及单价、量化门槛、外包规则和 SLA 计时。信息安全新增的待确认事项为漏洞检测及整改规则、账号权限授权及审查安排、数据分类分级及保护要求。确认前不能把这些初稿内容作为正式定级、奖惩或结算依据。

研发清单条目均已记录去向或明确取消的范围，技术资产模块删除的独立材料见逐项对照。未完成的是公司制度确认、真实项目数据与人员信息填入、项目实操试用及正式发布；产品部文档不在本次范围。等保正式测评、适配证书及项目验收也需实际项目另行完成，不能由模板代替。

## 验证情况

- 逐项核对原清单行号、站内链接、技术规划与架构治理的四个流程分组及 18 个文档入口。
- 四张技术规划与架构治理流程图的文件内容与迁移前一致。
- 核对需求分析与技术方案的六个流程分组、23 个文档入口和六张流程图。
- 核对软件设计与研发实现的六个流程分组、24 个文档入口和六张流程图。
- 核对项目研发与进度管理的六个流程分组、24 个文档入口及迁移后的站内链接。
- `pnpm docs:build` 通过，构建仍有第三方组件的 `use client` 和大包提示。
- 依项目约定采用构建及文件检查，页面预览未执行。

验证覆盖文档及站点呈现；公司制度确认、项目实际数据验证和流程试用仍按上方未完成事项处理。
