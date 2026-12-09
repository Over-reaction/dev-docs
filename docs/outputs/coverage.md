# 研发清单逐项对照

来源：《产品研发部四级体系清单（产品部+研发部）》原工作簿。本次仅取研发部，原表未修改。两个工作表存在归并及名称差异，均保留原名称和行号核对；不因其中“使用说明”的编制顺序而将未确认制度当成已生效要求。

“四级架构”第 72～154 行共 83 项；“文件台账”第 65～115 行共 51 项。合计 134 个来源条目，包含两表间的重复项，不能解释为 134 份独立文件。每项均记录对应文档或处理方式。技术资产模块按当前精简范围执行，取消的独立材料在下表注明。

独立的模板和检查表可从对应流程进入。集中维护的模板可按需复制章节。需要公司确定的数值及权限见[待确认事项](/outputs/confirmations)。

## 四级架构：研发部

### 技术规划与架构治理

原表的“技术规划与架构演进”和“技术标准与规范体系”归入[技术规划与架构治理](/outputs/technicalPlanning/)，下表沿用原表行号和文件名称。

#### 技术路线规划流程

| 原表行号 | 原清单文件 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 72 | 【流程图】技术路线规划流程图 | [技术路线规划流程](/outputs/technicalPlanning/roadmap/flowchart) | 复用现有 |
| 73 | 【模板】技术路线规划书模板 | [技术路线规划书模板](/outputs/technicalPlanning/roadmap/roadmap-template) | 独立页面 |
| 74 | 【标准】技术选型准入与退出标准 | [技术选型准入与退出标准](/outputs/technicalPlanning/roadmap/selection-standard) | 独立页面 |

#### 架构设计与评审流程

| 原表行号 | 原清单文件 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 75 | 【流程图】架构设计与评审流程图 | [架构设计与评审流程图](/outputs/technicalPlanning/architecture/flowchart) | 复用现有 |
| 76 | 【模板】架构方案说明书模板 | [架构方案说明书模板](/outputs/technicalPlanning/architecture/design-template) | 独立页面 |
| 77 | 【模板】架构评审记录表 | [架构评审记录表](/outputs/technicalPlanning/architecture/review-template) | 独立页面 |
| 78 | 【标准】架构基线与技术债分级标准 | [架构基线与技术债分级标准](/outputs/technicalPlanning/architecture/baseline-standard) | 独立页面 |
| 79 | 【检查表】架构评审检查表 | [架构评审检查表](/outputs/technicalPlanning/architecture/review-checklist) | 独立页面 |

#### 技术规范制定与发布流程

| 原表行号 | 原清单文件 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 80 | 【流程图】规范制定与发布流程图 | [技术规范制定与发布流程图](/outputs/technicalPlanning/standards-publishing/flowchart) | 复用现有 |
| 81 | 【模板】技术规范文件模板 | [技术规范文件模板](/outputs/technicalPlanning/standards-publishing/document-template) | 独立页面 |
| 82 | 【检查表】规范发布前评审检查表 | [规范发布前评审检查表](/outputs/technicalPlanning/standards-publishing/release-checklist) | 独立页面 |

#### 技术规范执行检查流程

| 原表行号 | 原清单文件 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 83 | 【流程图】规范执行检查流程图 | [技术规范执行检查流程图](/outputs/technicalPlanning/standards-execution/flowchart) | 复用现有 |
| 84 | 【标准】规范执行检查频次与判定标准 | [规范执行检查频次与判定标准](/outputs/technicalPlanning/standards-execution/inspection-standard) | 从流程说明拆为独立页面 |
| 85 | 【检查表】代码规范检查表 | [代码规范检查表](/outputs/technicalPlanning/standards-execution/code-checklist) | 独立页面 |

### 技术资产与知识管理

原清单模块名为“复用与组件沉淀”，下表保留来源文件原名。现行模块适用于前端、后端及工程工具，保留两张流程图、分类与可复用性判定标准、技术资产说明文档模板、入库申请表及使用登记与反馈模板，入口为[技术资产与知识管理](/outputs/technicalAssets/)概览页。技术资产资料归入 `asset/`，`knowledge/` 下新增[技术文档管理流程图](/outputs/technicalAssets/knowledge/document-management)，记录技术方案上传、审批及驳回整改的过程。

| 原表行号 | 原清单文件 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 86 | 【流程图】组件识别与沉淀流程图 | [技术资产识别与沉淀流程](/outputs/technicalAssets/asset/identification/flowchart) | 保留流程图 |
| 87 | 【模板】组件说明文档模板 | [技术资产说明文档模板](/outputs/technicalAssets/asset/identification/description-template) | 提供通用技术资产说明模板 |
| 88 | 【标准】可复用性判定标准 | [技术资产分类与可复用性判定标准](/outputs/technicalAssets/asset/identification/standard) | 保留通用标准 |
| 89 | 【流程图】组件入库与复用管理流程图 | [技术资产入库与复用管理流程](/outputs/technicalAssets/asset/repository/flowchart) | 保留流程图 |
| 90 | 【模板】组件入库申请单 | [技术资产入库申请表](/outputs/technicalAssets/asset/repository/entry-template) | 仅保留入库申请信息 |
| 91 | 【标准】组件版本与兼容性管理规范 | 不再单独保留 | 按当前精简范围删除独立规范 |
| 92 | 【检查表】组件质量准入检查表 | 不再单独保留 | 按当前精简范围删除独立检查表 |

### 软件测试与质量管理 · 质量统计与改进

原表“质量与效能度量”条目归入[软件测试与质量管理](/outputs/testing/)的质量数据采集与统计、效能分析与改进流程。

| 原表行号 | 原清单文件 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 93 | 【流程图】质量数据采集与统计流程图 | [质量数据采集与统计流程图](/outputs/testing/collection/flowchart) | 复用现有 |
| 94 | 【模板】缺陷与工时数据统计表 | [缺陷与工时数据统计表](/outputs/testing/collection/statistics-template) | 独立页面 |
| 95 | 【标准】缺陷分级与统计口径 | [缺陷分级与统计口径](/outputs/testing/collection/defect-statistics-standard) | 独立页面 |
| 96 | 【流程图】效能分析与改进流程图 | [效能分析与改进流程图](/outputs/testing/improvement/flowchart) | 复用现有 |
| 97 | 【模板】效能分析报告模板 | [效能分析报告模板](/outputs/testing/improvement/report-template) | 独立页面 |
| 98 | 【标准】效能指标基线与改进判定标准 | [效能指标基线与改进判定标准](/outputs/testing/improvement/baseline-standard) | 独立页面 |

### 等保与信创合规适配

| 原表行号 | 原清单文件 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 99 | 【流程图】等保测评与整改流程图 | [等保测评与整改流程](/outputs/compliance/rectification) | 已提供初稿 / 合并引用 |
| 100 | 【模板】等保整改方案模板 | [等保整改方案](/outputs/compliance/templates#等保整改方案) | 已提供初稿 / 合并引用 |
| 101 | 【检查表】等保测评项自查表 | [等保测评项自查表](/outputs/compliance/templates#等保测评项自查表) | 已提供初稿 / 合并引用 |
| 102 | 【标准】整改优先级与闭环判定标准 | [整改优先级与闭环判定](/outputs/compliance/acceptance-standard#整改优先级与闭环判定) | 已提供初稿 / 合并引用 |
| 103 | 【流程图】信创适配验证流程图 | [信创适配验证流程](/outputs/compliance/adaptation) | 已提供初稿 / 合并引用 |
| 104 | 【检查表】信创软硬件适配验证清单 | [信创软硬件适配验证清单](/outputs/compliance/templates#信创软硬件适配验证清单) | 已提供初稿 / 合并引用 |
| 105 | 【标准】适配通过判定标准 | [适配通过判定](/outputs/compliance/acceptance-standard#适配通过判定) | 已提供初稿 / 合并引用 |

### 能力建设与梯队

| 原表行号 | 原清单文件 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 106 | 【流程图】技术人员分级评定流程图 | [技术人员分级评定流程](/outputs/capability/assessment) | 已提供初稿 / 合并引用 |
| 107 | 【模板】技术等级评定表 | [技术等级与能力评定表](/outputs/capability/templates#技术等级与能力评定表) | 已提供初稿 / 合并引用 |
| 108 | 【标准】技术等级能力标准 | [技术等级能力标准（待确认稿）](/outputs/capability/capability-standard) | 已提供初稿 / 合并引用 |
| 109 | 【流程图】新技术预研与引入流程图 | [新技术预研与引入流程](/outputs/capability/research) | 已提供初稿 / 合并引用 |
| 110 | 【模板】预研评估报告模板 | [预研评估报告](/outputs/capability/templates#预研评估报告) | 已提供初稿 / 合并引用 |
| 111 | 【标准】技术引入准入门槛 | [技术引入准入门槛](/outputs/capability/admission-standard) | 已提供初稿 / 合并引用 |

### 项目研发与进度管理

原表“产能结算”条目归入[项目研发与进度管理](/outputs/resources/)。同一模块还提供立项计划、任务排期、进度与风险管理及验收结项资料。

| 原表行号 | 原清单文件 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 112 | 【流程图】人月测算与资源调配流程图 | [人月测算与资源调配流程图](/outputs/resources/allocation/flowchart) | 复用现有 |
| 113 | 【模板】人月测算表 | [人月测算表](/outputs/resources/allocation/effort-template) | 独立页面 |
| 114 | 【标准】人月单价与工时定额标准 | [人月单价与工时定额标准](/outputs/resources/allocation/rate-standard) | 独立页面 |
| 115 | 【流程图】项目结算评价流程图 | [项目结算评价流程图](/outputs/resources/settlement/flowchart) | 复用现有 |
| 116 | 【模板】项目结算单 | [项目结算单](/outputs/resources/settlement/settlement-template) | 独立页面 |
| 117 | 【标准】结算评价与偏差判定标准 | [结算评价与偏差判定标准](/outputs/resources/settlement/variance-standard) | 独立页面 |

### 需求分析与技术方案

原表“技术方案与架构设计”条目归入[需求分析与技术方案](/outputs/solution/)的方案编制与评审流程。模块概览同时列出需求受理、分析确认、变更及可行性评估的配套资料。

| 原表行号 | 原清单文件 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 118 | 【流程图】技术方案编制流程图 | [技术方案编制流程图](/outputs/solution/preparation/flowchart) | 复用现有 |
| 119 | 【模板】技术方案模板 | [技术方案模板](/outputs/solution/preparation/design-template) | 独立页面 |
| 120 | 【模板】接口设计说明模板 | [接口设计说明模板](/outputs/solution/preparation/interface-template) | 独立页面 |
| 121 | 【标准】技术方案编制颗粒度标准 | [技术方案编制颗粒度标准](/outputs/solution/preparation/granularity-standard) | 独立页面 |
| 122 | 【流程图】技术方案评审流程图 | [项目技术方案评审流程图](/outputs/solution/review/flowchart) | 复用现有 |
| 123 | 【模板】方案评审记录表 | [方案评审记录表](/outputs/solution/review/record-template) | 独立页面 |
| 124 | 【标准】方案评审通过与整改闭环标准 | [方案评审通过与整改闭环标准](/outputs/solution/review/acceptance-standard) | 独立页面 |
| 125 | 【检查表】技术方案评审检查表 | [技术方案评审检查表](/outputs/solution/review/review-checklist) | 独立页面 |

### 软件设计与研发实现

原表“开发实现”的任务分解与排期资料归入[项目研发与进度管理](/outputs/resources/)，编码自测与代码评审资料归入[软件设计与研发实现](/outputs/development/)。原表编号沿用。

| 原表行号 | 原清单文件 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 126 | 【流程图】任务分解与排期流程图 | [任务分解与排期流程图及执行说明](/outputs/resources/scheduling/flowchart) | 复用现有 |
| 127 | 【模板】任务分解与排期表 | [任务分解与排期表](/outputs/resources/scheduling/schedule-template) | 独立页面 |
| 128 | 【标准】任务颗粒度与工时估算标准 | [任务颗粒度与工时估算标准](/outputs/resources/scheduling/estimation-standard) | 独立页面 |
| 129 | 【流程图】编码与自测流程图 | [编码与自测流程图](/outputs/development/coding/flowchart) | 复用现有 |
| 130 | 【检查表】提交前自测检查表 | [提交前自测检查表](/outputs/development/coding/self-test-checklist) | 独立页面 |
| 131 | 【标准】自测通过判定标准 | [自测通过判定标准](/outputs/development/coding/self-test-standard) | 独立页面 |
| 132 | 【流程图】代码评审与合入流程图 | [代码评审与合入流程图](/outputs/development/review/flowchart) | 复用现有 |
| 133 | 【模板】评审意见记录模板 | [评审意见记录模板](/outputs/development/review/record-template) | 独立页面 |
| 134 | 【标准】代码评审通过与合入标准 | [代码评审通过与合入标准](/outputs/development/review/merge-standard) | 独立页面 |
| 135 | 【检查表】代码评审检查表 | [代码评审检查表](/outputs/development/review/review-checklist) | 独立页面 |

### 软件测试与质量管理 · 测试与回归

原表“测试与质量保障”条目归入[软件测试与质量管理](/outputs/testing/)，新增专项测试和统计材料也可从模块概览进入。

| 原表行号 | 原清单文件 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 136 | 【流程图】测试设计与用例评审流程图 | [测试计划与用例设计流程图](/outputs/testing/design/flowchart) | 复用现有 |
| 137 | 【模板】测试用例模板 | [测试用例模板](/outputs/testing/design/case-template) | 独立页面 |
| 138 | 【检查表】用例评审检查表 | [用例评审检查表](/outputs/testing/design/review-checklist) | 独立页面 |
| 139 | 【流程图】测试执行与缺陷管理流程图 | [测试执行与缺陷管理流程图](/outputs/testing/execution/flowchart) | 复用现有 |
| 140 | 【模板】缺陷单模板 | [缺陷单模板](/outputs/testing/execution/defect-template) | 独立页面 |
| 141 | 【标准】缺陷分级与关闭标准 | [缺陷分级与关闭标准](/outputs/testing/execution/defect-standard) | 独立页面 |
| 142 | 【流程图】回归测试与质量门禁流程图 | [回归测试与质量门禁流程图](/outputs/testing/regression/flowchart) | 复用现有 |
| 143 | 【标准】质量门禁指标标准 | [质量门禁指标标准](/outputs/testing/regression/gate-standard) | 独立页面 |
| 144 | 【检查表】上线前测试检查表 | [上线前测试检查表](/outputs/testing/regression/release-checklist) | 独立页面 |

### 软件交付与版本管理

原表“交付上线与运维响应”的发布及交接资料归入[软件交付与版本管理](/outputs/release/)，运维响应及复盘资料归入[系统运维与运行保障](/outputs/operations/)。

| 原表行号 | 原清单文件 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 145 | 【流程图】版本发布与上线流程图 | [版本发布与上线流程图](/outputs/release/publishing/flowchart) | 复用现有 |
| 146 | 【模板】发布申请单 | [发布申请单](/outputs/release/publishing/request-template) | 独立页面 |
| 147 | 【标准】发布准入与回滚判定标准 | [发布准入与回滚判定标准](/outputs/release/publishing/release-standard) | 独立页面 |
| 148 | 【检查表】上线前检查表 | [上线前检查表](/outputs/release/publishing/preflight-checklist) | 独立页面 |

### 系统运维与运行保障

| 原表行号 | 原清单文件 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 149 | 【流程图】运维事件响应流程图 | [运维事件响应流程图](/outputs/operations/incident/flowchart) | 复用现有 |
| 150 | 【模板】运维事件工单 | [运维事件工单](/outputs/operations/incident/ticket-template) | 独立页面 |
| 151 | 【标准】事件分级与响应时限标准 | [事件分级与响应时限标准](/outputs/operations/incident/response-standard) | 独立页面 |
| 152 | 【流程图】故障复盘与整改流程图 | [故障复盘与整改流程图](/outputs/operations/postmortem/flowchart) | 复用现有 |
| 153 | 【模板】故障复盘报告模板 | [故障复盘报告模板](/outputs/operations/postmortem/report-template) | 独立页面 |
| 154 | 【标准】故障定级与整改闭环标准 | [故障定级与整改闭环标准](/outputs/operations/postmortem/closure-standard) | 独立页面 |

## 文件台账：研发部

台账中 R-01～R-07 是较粗的流程归并，不再各写一套与上表重复的流程。编号仅用于追溯原表；同一表单已映射到同一处内容。

### ① 技术方案与评审

| 原表行号 / 编号 | 原文件名称 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 65 / R-01 | 技术方案设计与评审流程（流程图 + 节点责任表 + 退回规则） | [技术方案编制流程图](/outputs/solution/preparation/flowchart)、[项目技术方案评审流程图](/outputs/solution/review/flowchart) | 已提供初稿 / 合并引用 |
| 66 / WI-R01-01 | 技术方案编写指导书 | [技术方案编制流程图](/outputs/solution/preparation/flowchart)、[技术方案编制颗粒度标准](/outputs/solution/preparation/granularity-standard) | 已提供初稿 / 合并引用 |
| 67 / WI-R01-02 | 架构评审作业指导书 | [架构设计与评审流程](/outputs/technicalPlanning/architecture/flowchart) | 已提供初稿 / 合并引用 |
| 68 / FM-R01-01 | 技术方案（含架构图） | [技术方案模板](/outputs/solution/preparation/design-template)、[架构方案说明书](/outputs/technicalPlanning/architecture/design-template) | 已提供初稿 / 合并引用 |
| 69 / FM-R01-02 | 技术选型对比表 | [技术选型对比与评审记录](/outputs/technicalPlanning/roadmap/selection-standard#技术选型对比与评审记录) | 已提供初稿 / 合并引用 |
| 70 / FM-R01-03 | 架构评审检查表 | [架构评审检查表](/outputs/technicalPlanning/architecture/review-checklist) | 已提供初稿 / 合并引用 |
| 71 / FM-R01-04 | 整改跟踪表 | [架构评审与整改记录](/outputs/technicalPlanning/architecture/review-template) | 已提供初稿 / 合并引用 |

### ② 开发实现

| 原表行号 / 编号 | 原文件名称 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 72 / R-02 | 开发实现与自测流程（流程图 + 节点责任表 + 退回规则） | [任务分解与排期流程](/outputs/resources/scheduling/flowchart)、[编码与自测流程图](/outputs/development/coding/flowchart)、[代码评审与合入流程图](/outputs/development/review/flowchart) | 已提供初稿 / 合并引用 |
| 73 / WI-R02-01 | 编码规范（分技术栈） | [前端开发标准](/frontend/standards/)、[后端Java开发标准](/backend/standards/) | 复用现有 |
| 74 / WI-R02-02 | 代码评审作业指导书 | [代码评审与合入流程图](/outputs/development/review/flowchart) | 已提供初稿 / 合并引用 |
| 75 / WI-R02-03 | 单元测试指导书 | [后端单元测试标准](/backend/standards/unit-testing)、[单元测试编写规范](/outputs/development/coding/unit-testing-standard) | 已提供初稿 / 合并引用 |
| 76 / FM-R02-01 | 开发任务分解表 | [任务分解与排期表](/outputs/resources/scheduling/schedule-template) | 独立页面 |
| 77 / FM-R02-02 | 编码自检清单 | [提交前自测检查表](/outputs/development/coding/self-test-checklist) | 独立页面 |
| 78 / FM-R02-03 | 代码评审记录（MR 模板） | [评审意见记录模板](/outputs/development/review/record-template) | 独立页面 |

### ③ 测试与质量保障

| 原表行号 / 编号 | 原文件名称 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 79 / R-03 | 测试与缺陷管理流程（流程图 + 节点责任表 + 退回规则） | [测试计划与用例设计流程](/outputs/testing/design/flowchart)、[测试执行与缺陷管理流程](/outputs/testing/execution/flowchart)、[回归测试与质量门禁流程](/outputs/testing/regression/flowchart) | 已提供初稿 / 合并引用 |
| 80 / WI-R03-01 | 测试设计作业指导书 | [测试计划与用例设计流程](/outputs/testing/design/flowchart)、[测试用例覆盖率标准](/outputs/testing/design/coverage-standard) | 已提供初稿 / 合并引用 |
| 81 / WI-R03-02 | 缺陷管理规范（含等级定义） | [缺陷分级与关闭标准](/outputs/testing/execution/defect-standard) | 已提供初稿 / 合并引用 |
| 82 / FM-R03-01 | 测试计划 | [测试计划模板](/outputs/testing/design/plan-template) | 独立页面 |
| 83 / FM-R03-02 | 测试用例 | [测试用例模板](/outputs/testing/design/case-template) | 独立页面 |
| 84 / FM-R03-03 | 缺陷单 | [缺陷单模板](/outputs/testing/execution/defect-template) | 独立页面 |
| 85 / FM-R03-04 | 回归测试清单 | [回归测试清单](/outputs/testing/regression/report-template#回归测试清单) | 已提供初稿 / 合并引用 |
| 86 / FM-R03-05 | 测试报告 | [测试结果与结论](/outputs/testing/regression/report-template#测试结果与结论) | 已提供初稿 / 合并引用 |

### ④ 交付与上线

| 原表行号 / 编号 | 原文件名称 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 87 / R-04 | 上线发布与运维交接流程（流程图 + 节点责任表 + 退回规则） | [版本发布与上线流程](/outputs/release/publishing/flowchart)、[运维交接流程](/outputs/release/handover) | 已提供初稿 / 合并引用 |
| 88 / WI-R04-01 | 上线发布作业指导书 | [版本发布与上线流程](/outputs/release/publishing/flowchart) | 已提供初稿 / 合并引用 |
| 89 / WI-R04-02 | 运维交接作业指导书 | [运维交接流程](/outputs/release/handover) | 已提供初稿 / 合并引用 |
| 90 / WI-R04-03 | 故障响应规范 | [运维事件响应流程](/outputs/operations/incident/flowchart)、[运维故障升级与通知机制](/outputs/operations/incident/escalation-standard) | 已提供初稿 / 合并引用 |
| 91 / FM-R04-01 | 部署方案与回滚预案 | [部署方案与回滚预案](/outputs/release/handoff/deployment-record-template#部署方案与回滚预案) | 已提供初稿 / 合并引用 |
| 92 / FM-R04-02 | 上线审批单 | [发布申请单](/outputs/release/publishing/request-template) | 已提供初稿 / 合并引用 |
| 93 / FM-R04-03 | 运维交接清单 | [软件交付移交清单](/outputs/release/handoff/handoff-checklist) | 独立页面 |
| 94 / FM-R04-04 | 运维手册 | [运维手册模板](/outputs/release/operations-manual-template) | 已提供初稿 / 合并引用 |

### ⑤ 技术标准与架构

| 原表行号 / 编号 | 原文件名称 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 95 / R-05 | 技术标准与架构治理流程（流程图 + 节点责任表 + 退回规则） | [技术规范制定与发布流程](/outputs/technicalPlanning/standards-publishing/flowchart)、[技术规范执行检查流程](/outputs/technicalPlanning/standards-execution/flowchart)、[架构设计与评审流程](/outputs/technicalPlanning/architecture/flowchart) | 已提供初稿 / 合并引用 |
| 96 / WI-R05-01 | 架构设计规范 | [架构基线与技术债分级标准](/outputs/technicalPlanning/architecture/baseline-standard) | 已提供初稿 / 合并引用 |
| 97 / WI-R05-02 | 技术选型准入标准 | [技术选型准入与退出标准](/outputs/technicalPlanning/roadmap/selection-standard) | 已提供初稿 / 合并引用 |
| 98 / WI-R05-03 | 技术文档规范 | [技术文档规范](/outputs/technicalAssets/knowledge/standard) | 已提供初稿 / 合并引用 |
| 99 / FM-R05-01 | 技术债登记表 | [技术债登记与整改计划表](/outputs/technicalPlanning/architecture/debt-template) | 独立页面 |
| 100 / FM-R05-02 | 标准符合性检查表 | [代码规范检查表](/outputs/technicalPlanning/standards-execution/code-checklist) | 独立页面 |
| 101 / FM-R05-03 | 技术选型评审记录 | [技术选型对比与评审记录](/outputs/technicalPlanning/roadmap/selection-standard#技术选型对比与评审记录) | 已提供初稿 / 合并引用 |

### ⑥ 能力建设与新技术

| 原表行号 / 编号 | 原文件名称 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 102 / R-06 | 能力评审与新技术评估流程（流程图 + 节点责任表 + 退回规则） | [技术人员分级评定流程](/outputs/capability/assessment)、[新技术预研与引入流程](/outputs/capability/research) | 已提供初稿 / 合并引用 |
| 103 / WI-R06-01 | 研发能力分级标准 | [技术等级能力标准（待确认稿）](/outputs/capability/capability-standard) | 已提供初稿 / 合并引用 |
| 104 / WI-R06-02 | 新技术评估作业指导书 | [新技术预研与引入流程](/outputs/capability/research) | 已提供初稿 / 合并引用 |
| 105 / FM-R06-01 | 能力评审记录表 | [技术等级与能力评定表](/outputs/capability/templates#技术等级与能力评定表) | 已提供初稿 / 合并引用 |
| 106 / FM-R06-02 | 个人能力档案 | [个人能力档案](/outputs/capability/templates#个人能力档案) | 已提供初稿 / 合并引用 |
| 107 / FM-R06-03 | 预研立项书 | [预研立项与任务说明](/outputs/capability/templates#预研立项与任务说明) | 已提供初稿 / 合并引用 |
| 108 / FM-R06-04 | 预研评估报告 | [预研评估报告](/outputs/capability/templates#预研评估报告) | 已提供初稿 / 合并引用 |

### ⑦ 产能与资源管理

| 原表行号 / 编号 | 原文件名称 | 对应文档或章节 | 处理 |
| --- | --- | --- | --- |
| 109 / R-07 | 产能测算与外包协同流程（流程图 + 节点责任表 + 退回规则） | [人月测算与资源调配流程](/outputs/resources/allocation/flowchart)、[外包协同与交付检查流程](/outputs/resources/outsourcing)、[项目结算评价流程](/outputs/resources/settlement/flowchart) | 已提供初稿 / 合并引用 |
| 110 / WI-R07-01 | 人月测算作业指导书（标准工时） | [人月单价与工时定额标准](/outputs/resources/allocation/rate-standard) | 已提供初稿 / 合并引用 |
| 111 / WI-R07-02 | 外包管理作业指导书 | [外包协同与交付检查流程](/outputs/resources/outsourcing) | 已提供初稿 / 合并引用 |
| 112 / FM-R07-01 | 人月测算表 | [人月测算表](/outputs/resources/allocation/effort-template) | 独立页面 |
| 113 / FM-R07-02 | 产能负荷表 | [研发人员资源分配表](/outputs/resources/allocation/allocation-template) | 独立页面 |
| 114 / FM-R07-03 | 外包评价表 | [外包评价表](/outputs/resources/outsourcing-templates#外包评价表) | 已提供初稿 / 合并引用 |
| 115 / FM-R07-04 | 外包结算单 | [外包结算单](/outputs/resources/outsourcing-templates#外包结算单) | 已提供初稿 / 合并引用 |

## 信息安全与技术合规补充清单

| 清单内容 | V1.0 去向 |
| --- | --- |
| 安全开发管理流程及流程图、安全编码规范及检查表、第三方依赖安全管理、运行环境加固 | [安全开发规范](/outputs/compliance/secure-development)按现有研发和运维节点说明做法，编码检查并入自测和评审 |
| 代码安全检测与漏洞整改流程及流程图、风险等级与整改时限、整改记录表 | [漏洞检测与整改流程](/outputs/compliance/vulnerability-remediation)内附流程图、风险与期限要求及[整改记录表](/outputs/compliance/vulnerability-remediation#安全漏洞整改记录表) |
| 系统账号与权限管理流程及流程图、账号角色权限规范、权限申请单及定期审查表 | [账号与权限管理规范](/outputs/compliance/access-management)以步骤表说明处理方式，附[申请单](/outputs/compliance/access-management#系统账号权限申请单)和[审查表](/outputs/compliance/access-management#系统权限定期审查表) |
| 数据安全管理流程及流程图、分类分级、脱敏加密及数据安全检查表 | [数据安全管理规范](/outputs/compliance/data-security)合并数据处理要求与[检查要点](/outputs/compliance/data-security#数据安全检查要点) |
| 等保测评与整改流程及流程图、整改方案、自查表、整改优先级与闭环标准 | 复用[等保测评与整改流程](/outputs/compliance/rectification)、[整改表单](/outputs/compliance/templates)和[闭环判定](/outputs/compliance/acceptance-standard#整改优先级与闭环判定) |
| 信创适配验证流程及流程图、适配验证清单、通过标准、适配测试报告 | 复用[信创适配验证流程](/outputs/compliance/adaptation)和[通过判定](/outputs/compliance/acceptance-standard#适配通过判定)，填写[适配验证清单](/outputs/compliance/templates#信创软硬件适配验证清单)即可形成内部测试报告 |

## 重点合并说明

- 架构评审和项目功能方案评审分别说明适用范围，涉及同次变更可合并评审及整改记录。
- 代码检查、MR 模板和评审意见共用一份代码评审记录；规范检查可直接引用。
- 发布申请单与上线审批单共用已有发布安排确认；不增加审批层级。
- 缺陷等级、运维等级和时限直接引用原标准；质量分析口径不覆盖绩效原规则。
- 人月测算与产能、项目结算与外包结算在同模块提供，使用同一来源数据，分别保留适用依据。
- 产品部条目不在本次范围；涉及产品及客户的接口继续引用原工作流程。
