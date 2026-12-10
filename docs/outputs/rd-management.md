# 研发部管理体系 V1.0 初稿

本次只覆盖《产品研发部四级体系清单（产品部+研发部）》中的研发部内容。日常工作继续使用现有需求池、任务表、问题登记和 Apifox；本目录提供缺少的操作说明和可复制表单。

这是待内部确认的初稿。已有制度按原文执行；新增操作方法供试用，标记“待确认”的岗位权限、频次、金额和指标不能作为正式考核或结算依据。清单只是编制范围，不表示其中的制度已经生效。

## 按工作顺序查找

| 顺序 | 模块 | 先看什么 | 常用材料 |
| --- | --- | --- | --- |
| 1 | [技术规划与架构治理](/outputs/technicalPlanning/) | [技术路线规划](/outputs/technicalPlanning/roadmap/flowchart)、[架构设计与评审](/outputs/technicalPlanning/architecture/flowchart)、[技术规范制定与发布](/outputs/technicalPlanning/standards-publishing/flowchart)、[技术规范执行检查](/outputs/technicalPlanning/standards-execution/flowchart) | [技术路线规划书](/outputs/technicalPlanning/roadmap/roadmap-template)、[架构评审记录表](/outputs/technicalPlanning/architecture/review-template)、[技术规范文件模板](/outputs/technicalPlanning/standards-publishing/document-template)、[规范执行问题整改记录表](/outputs/technicalPlanning/standards-execution/rectification-template) |
| 2 | [需求分析与技术方案](/outputs/solution/) | [受理与分级](/outputs/solution/intake/flowchart)、[分析与确认](/outputs/solution/analysis/flowchart)、[需求变更](/outputs/solution/change/flowchart)、[可行性评估](/outputs/solution/feasibility/flowchart)、[方案编制](/outputs/solution/preparation/flowchart)、[方案评审](/outputs/solution/review/flowchart) | [需求分析说明书模板](/outputs/solution/analysis/analysis-template)、[技术方案模板](/outputs/solution/preparation/design-template)、[方案评审记录表](/outputs/solution/review/record-template) |
| 3 | [软件设计与研发实现](/outputs/development/) | [软件详细设计](/outputs/development/detailed-design/flowchart)、[数据库设计与评审](/outputs/development/database-design/flowchart)、[编码与自测](/outputs/development/coding/flowchart)、[代码评审与合入](/outputs/development/review/flowchart)、[SQL审核与执行](/outputs/development/sql/flowchart)、[软件集成与联调](/outputs/development/integration/flowchart) | [软件详细设计说明书](/outputs/development/detailed-design/design-template)、[提交前自测检查表](/outputs/development/coding/self-test-checklist)、[系统集成联调记录表](/outputs/development/integration/record-template) |
| 4 | [项目研发与进度管理](/outputs/resources/) | [项目立项与研发计划](/outputs/resources/project-planning/flowchart)、[任务分解与排期](/outputs/resources/scheduling/flowchart)、[资源调配](/outputs/resources/allocation/flowchart)、[进度与风险管理](/outputs/resources/progress/flowchart)、[项目结算评价](/outputs/resources/settlement/flowchart)、[项目验收与关闭](/outputs/resources/closure/flowchart) | [项目研发计划表](/outputs/resources/project-planning/plan-template)、[项目进度跟踪表](/outputs/resources/progress/progress-template)、[项目验收确认单](/outputs/resources/closure/acceptance-template) |
| 5 | [软件测试与质量管理](/outputs/testing/) | [计划与用例设计](/outputs/testing/design/flowchart)、[测试与缺陷处理](/outputs/testing/execution/flowchart)、[回归与门禁](/outputs/testing/regression/flowchart)、[性能与稳定性测试](/outputs/testing/performance/flowchart)、[质量数据采集](/outputs/testing/collection/flowchart)、[效能改进](/outputs/testing/improvement/flowchart) | [测试计划模板](/outputs/testing/design/plan-template)、[回归测试报告模板](/outputs/testing/regression/report-template)、[缺陷与工时数据统计表](/outputs/testing/collection/statistics-template) |
| 6 | [软件交付与版本管理](/outputs/release/) | [Git分支管理](/outputs/release/git/flowchart)、[软件版本管理](/outputs/release/versioning/flowchart)、[构建与制品](/outputs/release/artifacts/flowchart)、[环境配置](/outputs/release/environments/flowchart)、[CI/CD流水线](/outputs/release/pipeline/flowchart)、[发布上线](/outputs/release/publishing/flowchart)、[交付与回滚](/outputs/release/handoff/flowchart) | [版本变更记录表](/outputs/release/versioning/change-template)、[发布申请单](/outputs/release/publishing/request-template)、[部署执行与验证记录表](/outputs/release/handoff/deployment-record-template) |
| 7 | [系统运维与运行保障](/outputs/operations/) | [监控告警](/outputs/operations/monitoring/flowchart)、[日常巡检](/outputs/operations/inspection/flowchart)、[事件响应](/outputs/operations/incident/flowchart)、[故障复盘](/outputs/operations/postmortem/flowchart)、[备份恢复](/outputs/operations/backup/flowchart)、[应急演练](/outputs/operations/disaster-recovery/flowchart)、[容量管理](/outputs/operations/capacity/flowchart) | [监控告警记录表](/outputs/operations/monitoring/alert-record-template)、[运维事件工单](/outputs/operations/incident/ticket-template)、[容灾演练记录表](/outputs/operations/disaster-recovery/drill-record-template) |
| 8 | [技术资产与知识管理](/outputs/technicalAssets/) | [资产识别与沉淀](/outputs/technicalAssets/asset/identification/flowchart)、[资产入库与复用](/outputs/technicalAssets/asset/repository/flowchart)、[技术文档管理流程图](/outputs/technicalAssets/knowledge/document-management) | [分类与可复用性判定标准](/outputs/technicalAssets/asset/identification/standard)、[技术资产说明文档模板](/outputs/technicalAssets/asset/identification/description-template)、[入库申请表](/outputs/technicalAssets/asset/repository/entry-template)、[技术资产使用登记与反馈模板](/outputs/technicalAssets/asset/repository/usage-feedback-template) |
| 9 | [信息安全与技术合规](/outputs/compliance/) | [安全开发](/outputs/compliance/secure-development/flowchart)、[漏洞整改](/outputs/compliance/vulnerability-remediation/flowchart)、[账号权限](/outputs/compliance/access-management/flowchart)、[数据安全](/outputs/compliance/data-security/flowchart)，项目有要求时查看[等保整改](/outputs/compliance/rectification/flowchart)和[信创验证](/outputs/compliance/adaptation/flowchart) | [漏洞整改记录](/outputs/compliance/vulnerability-remediation/remediation-template)、[数据安全检查表](/outputs/compliance/data-security/security-checklist)、[等保整改方案](/outputs/compliance/rectification/plan-template)和[信创适配测试报告](/outputs/compliance/adaptation/test-report-template) |
| 10 | [团队建设与技术创新](/outputs/teamAndInnovation/) | [技术人员分级评定](/outputs/teamAndInnovation/grade/flowchart)、[研发绩效管理](/outputs/teamAndInnovation/performance/flowchart)、[新技术预研与引入](/outputs/teamAndInnovation/preResearch/flowchart) | [技术等级评定表](/outputs/teamAndInnovation/grade/evaluation-template)、[预研评估报告模板](/outputs/teamAndInnovation/preResearch/evaluation-report-template) |

## 使用约定

- 需求、优化、BUG 的入口及客户确认继续按[现有工作流程](/workflow/)执行，本目录补充研发节点的具体做法。
- 研发组长组织技术问题确认；项目负责人协调范围、排期及发布安排；研发人员完成方案、开发和自测；生产部署由研发运维执行。具体人员沿用项目分工，不新增岗位。
- 本文中的“测试执行人”表示本次实际承担测试的人，不预设独立测试岗。现有 BUG 流程由产品复测；其他测试任务在项目中明确到人，测试岗职责页目前未开放，不作为本稿岗位依据。
- 表单可复制到现有腾讯文档或项目资料中。已有记录能包含所需字段时直接补充、链接，不重复填表；示例不代表公司已确定的任务或指标。
- 检查结果使用“通过 / 未通过 / 不适用”，不适用写明原因；缺少验证结果不能填“通过”。

<!-- 暂时隐藏编制与核对入口。
[清单逐项对照](/outputs/coverage)记录两个工作表中当前保留的研发部条目去向；[待确认事项](/outputs/confirmations)集中记录制度缺口；[交付说明](/outputs/delivery)汇总新增、复用及验证情况。
-->
