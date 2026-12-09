import { defineConfig } from "vitepress";
import ruleBadges from "./markdown/rule-badges.js";

// 前端标准的顶部入口与侧边栏分组标题共用概览页。
const frontendStandardsPath = "/frontend/standards/";

// 前端侧边栏的开发标准与专项标准分别维护在两个列表中。
const frontendStandards = [
  { text: "HTML", link: "/frontend/standards/html" },
  { text: "CSS", link: "/frontend/standards/css" },
  { text: "JavaScript", link: "/frontend/standards/javascript" },
  { text: "Vue 3", link: "/frontend/standards/vue3" },
  { text: "微信小程序", link: "/frontend/standards/weixin" },
];

const frontendOtherStandards = [
  { text: "技术方案标准", link: "/frontend/other/technical-design" },
  { text: "自测标准", link: "/frontend/other/self-test" },
  { text: "Vue 3 项目结构标准", link: "/frontend/other/project-structure" },
];

// 后端标准的顶部入口与侧边栏分组标题共用概览页。
const backendStandardsPath = "/backend/standards/";

// 后端侧边栏的开发标准与专项标准分别维护在两个列表中。
const backendStandards = [
  { text: "编码规约", link: "/backend/standards/coding-guidelines" },
  { text: "异常日志", link: "/backend/standards/exception-logging" },
  { text: "单元测试", link: "/backend/standards/unit-testing" },
  { text: "安全规范", link: "/backend/standards/security" },
  { text: "MySQL 数据库", link: "/backend/standards/mysql" },
];

const backendOtherStandards = [
  { text: "接口文档标准", link: "/backend/other/api-standard" },
  { text: "技术方案标准", link: "/backend/other/technical-design" },
  { text: "接口权限标准", link: "/backend/other/api-permission-design" },
  {
    text: "通用项目结构标准",
    link: "/backend/other/project-structure",
    collapsed: true,
    items: [
      {
        text: "单体项目结构标准",
        link: "/backend/other/monolith-project-structure",
      },
      {
        text: "微服务项目结构标准",
        link: "/backend/other/microservice-project-structure",
      },
      {
        text: "客户端项目结构标准",
        link: "/backend/other/client-project-structure",
      },
    ],
  },
  {
    text: "服务器运维指标标准",
    link: "/backend/other/server-operations-standard",
  },
];

// 顶部「绩效考核」入口默认打开新人入职页。
const newcomerFormulaPath = "/performance/quantitativeFormula";

// 新人入职页沿用原有地址，与绩效考核页面共用侧边栏。
const performanceSidebar = [
  {
    text: "绩效考核",
    items: [
      { text: "项目对接周期估算", link: newcomerFormulaPath },
      { text: "后端绩效考核", link: "/performance/performance-backend" },
      { text: "前端绩效考核", link: "/performance/performance-frontend" },
      { text: "研发运维绩效考核", link: "/performance/performance-devops" },
    ],
  },
  {
    text: "评分依据",
    items: [
      { text: "测试缺陷等级量化标准", link: "/performance/test-defect" },
      { text: "问题清单类型合并", link: "/performance/question-list" },
    ],
  },
];

// 顶部「岗位职责」入口默认打开研发运维岗职责页。
const devopsResponsibilitiesPath = "/responsibilities/lfeline-backend";

// 顶部「文档输出」与一级模块标题均打开对应的 index.md。
const outputsPath = "/outputs/";

// 技术规划侧边栏的流程图入口。
const technicalPlanningPath = "/outputs/technicalPlanning/flowchart";

// 技术资产与知识管理分组默认进入模块概览页。
const technicalAssetsAndKnowledgePath = "/outputs/technicalAssets/";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  // 站点的默认语言、标题和描述。
  lang: "zh-CN",
  title: "研发规范",
  description: "技术开发指南",
  // 暂时下线测试岗职责页，保留 Markdown 源文件。
  srcExclude: ["responsibilities/testing.md"],
  markdown: {
    config(md) {
      md.use(ruleBadges);
    },
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    // 顶部导航的 link 是点击后的跳转地址，activeMatch 用正则匹配栏目内应高亮该入口的页面。
    nav: [
      { text: "首页", link: "/" },
      {
        text: "工作流程",
        activeMatch: "^/workflow/",
        link: "/workflow/",
      },
      {
        text: "后端标准",
        activeMatch: "^/backend/",
        link: backendStandardsPath,
      },
      {
        text: "前端标准",
        activeMatch: "^/frontend/",
        link: frontendStandardsPath,
      },
      {
        text: "文档输出",
        activeMatch: "^/outputs/",
        link: outputsPath,
      },
      {
        text: "岗位职责",
        activeMatch: "^/responsibilities/",
        link: devopsResponsibilitiesPath,
      },
      { text: "版本号规范", link: "/changelog/" },
      {
        text: "绩效考核",
        activeMatch: "^/(performance|quantitativeFormula)/",
        link: newcomerFormulaPath,
      },
    ],

    // 按页面路径前缀选择侧边栏，每个前缀下可以配置多个分组。
    sidebar: {
      "/frontend/": [
        {
          text: "前端开发标准",
          link: frontendStandardsPath,
          items: frontendStandards,
        },
        { text: "专项标准", items: frontendOtherStandards },
        // 暂时隐藏工时评估入口，保留页面。
        // { text: "工时评估", link: "/frontend/effort-estimation" },
      ],
      "/backend/": [
        {
          text: "后端开发标准",
          link: backendStandardsPath,
          items: backendStandards,
        },
        { text: "专项标准", items: backendOtherStandards },
      ],
      "/outputs/": [
        {
          text: "研发体系 V1.0",
          link: outputsPath,
          collapsed: false,
          items: [
            { text: "使用与模块导航", link: "/outputs/rd-management" },
            { text: "清单逐项对照", link: "/outputs/coverage" },
            { text: "待确认事项", link: "/outputs/confirmations" },
            { text: "交付说明", link: "/outputs/delivery" },
          ],
        },
        {
          text: "技术规划与架构治理",
          link: "/outputs/technicalPlanning/",
          collapsed: true,
          items: [
            {
              text: "技术路线规划流程",
              collapsed: true,
              items: [
                { text: "技术路线规划流程图", link: "/outputs/technicalPlanning/roadmap/flowchart" },
                { text: "技术路线规划书模板", link: "/outputs/technicalPlanning/roadmap/roadmap-template" },
                { text: "技术选型准入与退出标准", link: "/outputs/technicalPlanning/roadmap/selection-standard" },
                { text: "技术路线评估与调整标准", link: "/outputs/technicalPlanning/roadmap/evaluation-standard" },
              ],
            },
            {
              text: "架构设计与评审流程",
              collapsed: true,
              items: [
                { text: "架构设计与评审流程图", link: "/outputs/technicalPlanning/architecture/flowchart" },
                { text: "架构方案说明书模板", link: "/outputs/technicalPlanning/architecture/design-template" },
                { text: "架构评审记录表", link: "/outputs/technicalPlanning/architecture/review-template" },
                { text: "架构基线与技术债分级标准", link: "/outputs/technicalPlanning/architecture/baseline-standard" },
                { text: "技术债登记与整改计划表", link: "/outputs/technicalPlanning/architecture/debt-template" },
                { text: "架构评审检查表", link: "/outputs/technicalPlanning/architecture/review-checklist" },
              ],
            },
            {
              text: "技术规范制定与发布流程",
              collapsed: true,
              items: [
                { text: "技术规范制定与发布流程图", link: "/outputs/technicalPlanning/standards-publishing/flowchart" },
                { text: "技术规范文件模板", link: "/outputs/technicalPlanning/standards-publishing/document-template" },
                { text: "规范发布前评审检查表", link: "/outputs/technicalPlanning/standards-publishing/release-checklist" },
                { text: "技术规范版本管理与废止标准", link: "/outputs/technicalPlanning/standards-publishing/version-standard" },
              ],
            },
            {
              text: "技术规范执行检查流程",
              collapsed: true,
              items: [
                { text: "技术规范执行检查流程图", link: "/outputs/technicalPlanning/standards-execution/flowchart" },
                { text: "规范执行检查频次与判定标准", link: "/outputs/technicalPlanning/standards-execution/inspection-standard" },
                { text: "代码规范检查表", link: "/outputs/technicalPlanning/standards-execution/code-checklist" },
                { text: "规范执行问题整改记录表", link: "/outputs/technicalPlanning/standards-execution/rectification-template" },
              ],
            },
          ],
        },
        {
          text: "需求分析与技术方案",
          link: "/outputs/solution/",
          collapsed: true,
          items: [
            {
              text: "需求受理与分级流程",
              collapsed: true,
              items: [
                { text: "需求受理与分级流程图", link: "/outputs/solution/intake/flowchart" },
                { text: "需求登记与受理单", link: "/outputs/solution/intake/intake-template" },
                { text: "需求分类与优先级判定标准", link: "/outputs/solution/intake/priority-standard" },
                { text: "需求受理检查表", link: "/outputs/solution/intake/intake-checklist" },
              ],
            },
            {
              text: "需求分析与确认流程",
              collapsed: true,
              items: [
                { text: "需求分析与确认流程图", link: "/outputs/solution/analysis/flowchart" },
                { text: "需求分析说明书模板", link: "/outputs/solution/analysis/analysis-template" },
                { text: "需求确认记录表", link: "/outputs/solution/analysis/confirmation-template" },
                { text: "需求完整性与可实施性标准", link: "/outputs/solution/analysis/readiness-standard" },
              ],
            },
            {
              text: "需求变更管理流程",
              collapsed: true,
              items: [
                { text: "需求变更管理流程图", link: "/outputs/solution/change/flowchart" },
                { text: "需求变更申请单", link: "/outputs/solution/change/request-template" },
                { text: "需求变更影响评估标准", link: "/outputs/solution/change/impact-standard" },
                { text: "需求变更记录表", link: "/outputs/solution/change/record-template" },
              ],
            },
            {
              text: "技术可行性评估流程",
              collapsed: true,
              items: [
                { text: "技术可行性评估流程图", link: "/outputs/solution/feasibility/flowchart" },
                { text: "技术可行性评估报告", link: "/outputs/solution/feasibility/report-template" },
                { text: "技术风险评估与判定标准", link: "/outputs/solution/feasibility/risk-standard" },
              ],
            },
            {
              text: "技术方案编制流程",
              collapsed: true,
              items: [
                { text: "技术方案编制流程图", link: "/outputs/solution/preparation/flowchart" },
                { text: "技术方案模板", link: "/outputs/solution/preparation/design-template" },
                { text: "接口设计说明模板", link: "/outputs/solution/preparation/interface-template" },
                { text: "技术方案编制颗粒度标准", link: "/outputs/solution/preparation/granularity-standard" },
              ],
            },
            {
              text: "项目技术方案评审流程",
              collapsed: true,
              items: [
                { text: "项目技术方案评审流程图", link: "/outputs/solution/review/flowchart" },
                { text: "方案评审记录表", link: "/outputs/solution/review/record-template" },
                { text: "方案评审通过与整改闭环标准", link: "/outputs/solution/review/acceptance-standard" },
                { text: "技术方案评审检查表", link: "/outputs/solution/review/review-checklist" },
              ],
            },
          ],
        },
        {
          text: "软件设计与研发实现",
          link: "/outputs/development/",
          collapsed: true,
          items: [
            {
              text: "软件详细设计流程",
              collapsed: true,
              items: [
                { text: "软件详细设计流程图", link: "/outputs/development/detailed-design/flowchart" },
                { text: "软件详细设计说明书", link: "/outputs/development/detailed-design/design-template" },
                { text: "软件模块与代码结构设计规范", link: "/outputs/development/detailed-design/structure-standard" },
                { text: "接口开发与异常处理规范", link: "/outputs/development/detailed-design/interface-standard" },
              ],
            },
            {
              text: "数据库设计与评审流程",
              collapsed: true,
              items: [
                { text: "数据库设计与评审流程图", link: "/outputs/development/database-design/flowchart" },
                { text: "数据库设计说明书", link: "/outputs/development/database-design/design-template" },
                { text: "数据库表结构设计规范", link: "/outputs/development/database-design/schema-standard" },
                { text: "数据库设计评审检查表", link: "/outputs/development/database-design/review-checklist" },
              ],
            },
            {
              text: "编码与自测流程",
              collapsed: true,
              items: [
                { text: "编码与自测流程图", link: "/outputs/development/coding/flowchart" },
                { text: "提交前自测检查表", link: "/outputs/development/coding/self-test-checklist" },
                { text: "自测通过判定标准", link: "/outputs/development/coding/self-test-standard" },
                { text: "单元测试编写规范", link: "/outputs/development/coding/unit-testing-standard" },
              ],
            },
            {
              text: "代码评审与合入流程",
              collapsed: true,
              items: [
                { text: "代码评审与合入流程图", link: "/outputs/development/review/flowchart" },
                { text: "评审意见记录模板", link: "/outputs/development/review/record-template" },
                { text: "代码评审通过与合入标准", link: "/outputs/development/review/merge-standard" },
                { text: "代码评审检查表", link: "/outputs/development/review/review-checklist" },
              ],
            },
            {
              text: "SQL审核与执行流程",
              collapsed: true,
              items: [
                { text: "SQL审核与执行流程图", link: "/outputs/development/sql/flowchart" },
                { text: "数据库变更SQL申请单", link: "/outputs/development/sql/change-request-template" },
                { text: "SQL编写与性能优化规范", link: "/outputs/development/sql/performance-standard" },
                { text: "SQL上线前检查表", link: "/outputs/development/sql/release-checklist" },
              ],
            },
            {
              text: "软件集成与联调流程",
              collapsed: true,
              items: [
                { text: "软件集成与联调流程图", link: "/outputs/development/integration/flowchart" },
                { text: "系统集成联调记录表", link: "/outputs/development/integration/record-template" },
                { text: "接口联调与集成通过标准", link: "/outputs/development/integration/acceptance-standard" },
                { text: "系统集成检查表", link: "/outputs/development/integration/integration-checklist" },
              ],
            },
          ],
        },
        {
          text: "项目研发与进度管理",
          link: "/outputs/resources/",
          collapsed: true,
          items: [
            {
              text: "项目立项与研发计划流程",
              collapsed: true,
              items: [
                { text: "项目立项与研发计划流程图", link: "/outputs/resources/project-planning/flowchart" },
                { text: "项目研发计划表", link: "/outputs/resources/project-planning/plan-template" },
                { text: "项目里程碑计划表", link: "/outputs/resources/project-planning/milestone-template" },
                { text: "项目研发计划编制标准", link: "/outputs/resources/project-planning/planning-standard" },
              ],
            },
            {
              text: "任务分解与排期流程",
              collapsed: true,
              items: [
                { text: "任务分解与排期流程图", link: "/outputs/resources/scheduling/flowchart" },
                { text: "任务分解与排期表", link: "/outputs/resources/scheduling/schedule-template" },
                { text: "任务颗粒度与工时估算标准", link: "/outputs/resources/scheduling/estimation-standard" },
              ],
            },
            {
              text: "人月测算与资源调配流程",
              collapsed: true,
              items: [
                { text: "人月测算与资源调配流程图", link: "/outputs/resources/allocation/flowchart" },
                { text: "人月测算表", link: "/outputs/resources/allocation/effort-template" },
                { text: "人月单价与工时定额标准", link: "/outputs/resources/allocation/rate-standard" },
                { text: "研发人员资源分配表", link: "/outputs/resources/allocation/allocation-template" },
                { text: "资源调配与产能评估标准", link: "/outputs/resources/allocation/capacity-standard" },
              ],
            },
            {
              text: "项目进度与风险管理流程",
              collapsed: true,
              items: [
                { text: "项目进度与风险管理流程图", link: "/outputs/resources/progress/flowchart" },
                { text: "项目进度跟踪表", link: "/outputs/resources/progress/progress-template" },
                { text: "项目风险与问题跟踪表", link: "/outputs/resources/progress/risk-template" },
                { text: "项目进度偏差与预警标准", link: "/outputs/resources/progress/warning-standard" },
              ],
            },
            {
              text: "项目结算评价流程",
              collapsed: true,
              items: [
                { text: "项目结算评价流程图", link: "/outputs/resources/settlement/flowchart" },
                { text: "项目结算单", link: "/outputs/resources/settlement/settlement-template" },
                { text: "结算评价与偏差判定标准", link: "/outputs/resources/settlement/variance-standard" },
                { text: "项目研发成本分析表", link: "/outputs/resources/settlement/cost-template" },
              ],
            },
            {
              text: "项目验收与关闭流程",
              collapsed: true,
              items: [
                { text: "项目验收与关闭流程图", link: "/outputs/resources/closure/flowchart" },
                { text: "项目验收确认单", link: "/outputs/resources/closure/acceptance-template" },
                { text: "项目结项报告", link: "/outputs/resources/closure/closeout-template" },
                { text: "项目验收与结项判定标准", link: "/outputs/resources/closure/closure-standard" },
              ],
            },
          ],
        },
        {
          text: "技术资产与知识管理",
          link: technicalAssetsAndKnowledgePath,
          collapsed: true,
          items: [
            {
              text: "技术文档管理流程",
              link: "/outputs/technicalAssets/knowledge/document-management",
              collapsed: false,
              items: [
                {
                  text: "技术文档管理流程图",
                  link: "/outputs/technicalAssets/knowledge/document-management",
                },
                {
                  text: "技术文档规范",
                  link: "/outputs/technicalAssets/knowledge/standard",
                },
              ],
            },
            {
              text: "技术知识沉淀流程",
              link: "/outputs/technicalAssets/asset/identification/flowchart",
              collapsed: false,
              items: [
                {
                  text: "技术资产识别流程图",
                  link: "/outputs/technicalAssets/asset/identification/flowchart",
                },
                {
                  text: "技术资产入库与复用流程图",
                  link: "/outputs/technicalAssets/asset/repository/flowchart",
                },
                {
                  text: "分类与可复用性判定标准",
                  link: "/outputs/technicalAssets/asset/identification/standard",
                },
                {
                  text: "技术资产说明文档模板",
                  link: "/outputs/technicalAssets/asset/identification/description-template",
                },
                {
                  text: "技术资产入库申请表",
                  link: "/outputs/technicalAssets/asset/repository/entry-template",
                },
                {
                  text: "技术资产使用登记与反馈模板",
                  link: "/outputs/technicalAssets/asset/repository/usage-feedback-template",
                },
              ],
            },
          ],
        },
        {
          text: "团队建设与技术创新",
          link: "/outputs/teamAndInnovation/",
          collapsed: true,
          items: [
            {
              text: "技术人员分级评定流程",
              link: "/outputs/teamAndInnovation/grade/flowchart",
              collapsed: false,
              items: [
                {
                  text: "分级评定流程图",
                  link: "/outputs/teamAndInnovation/grade/flowchart",
                },
                {
                  text: "技术等级评定表",
                  link: "/outputs/teamAndInnovation/grade/evaluation-template",
                },
                {
                  text: "技术等级能力标准",
                  link: "/outputs/teamAndInnovation/grade/capability-standard",
                },
              ],
            },
            {
              text: "研发绩效管理流程",
              link: "/outputs/teamAndInnovation/performance/flowchart",
              collapsed: false,
              items: [
                {
                  text: "研发绩效管理流程图",
                  link: "/outputs/teamAndInnovation/performance/flowchart",
                },
                {
                  text: "研发人员绩效考核标准",
                  link: "/outputs/teamAndInnovation/performance/standard",
                },
              ],
            },
            {
              text: "新技术预研与引入流程",
              link: "/outputs/teamAndInnovation/preResearch/flowchart",
              collapsed: false,
              items: [
                {
                  text: "新技术预研与引入流程图",
                  link: "/outputs/teamAndInnovation/preResearch/flowchart",
                },
                {
                  text: "预研评估报告模板",
                  link: "/outputs/teamAndInnovation/preResearch/evaluation-report-template",
                },
                {
                  text: "技术引入准入门槛",
                  link: "/outputs/teamAndInnovation/preResearch/admission-standard",
                },
              ],
            },
          ],
        },
        {
          text: "项目技术方案",
          link: "/outputs/solution/",
          collapsed: true,
          items: [
            { text: "方案编制与颗粒度", link: "/outputs/solution/preparation" },
            { text: "方案评审流程", link: "/outputs/solution/review" },
            {
              text: "通过与整改闭环标准",
              link: "/outputs/solution/acceptance-standard",
            },
            { text: "方案模板与检查表", link: "/outputs/solution/templates" },
          ],
        },
        {
          text: "开发实现",
          link: "/outputs/development/",
          collapsed: true,
          items: [
            {
              text: "任务分解与排期流程",
              link: "/outputs/development/planning",
            },
            {
              text: "任务分解与排期流程图（已有）",
              link: "/outputs/development/flowchart",
            },
            {
              text: "任务颗粒度与工时估算",
              link: "/outputs/development/estimation-standard",
            },
            {
              text: "编码、自测与单元测试",
              link: "/outputs/development/coding",
            },
            { text: "代码评审与合入流程", link: "/outputs/development/review" },
            {
              text: "自测与合入判定标准",
              link: "/outputs/development/acceptance-standard",
            },
            {
              text: "任务、自测与评审表",
              link: "/outputs/development/templates",
            },
          ],
        },
        {
          text: "测试与质量保障",
          link: "/outputs/testing/",
          collapsed: true,
          items: [
            { text: "测试设计与用例评审", link: "/outputs/testing/design" },
            { text: "测试执行与缺陷管理", link: "/outputs/testing/execution" },
            { text: "回归测试与质量门禁", link: "/outputs/testing/regression" },
            {
              text: "缺陷分级与关闭标准",
              link: "/outputs/testing/defect-standard",
            },
            { text: "质量门禁标准", link: "/outputs/testing/gate-standard" },
            { text: "测试表单与检查表", link: "/outputs/testing/templates" },
          ],
        },
        {
          text: "交付上线与运维响应",
          link: "/outputs/release/",
          collapsed: true,
          items: [
            { text: "版本发布与上线流程", link: "/outputs/release/publishing" },
            {
              text: "发布准入与回滚标准",
              link: "/outputs/release/release-standard",
            },
            { text: "运维交接流程", link: "/outputs/release/handover" },
            { text: "运维事件响应流程", link: "/outputs/release/operations" },
            {
              text: "事件等级与响应时限",
              link: "/outputs/release/incident-standard",
            },
            { text: "故障复盘与整改流程", link: "/outputs/release/postmortem" },
            {
              text: "发布、交接与故障表单",
              link: "/outputs/release/templates",
            },
          ],
        },
        {
          text: "质量与效能度量",
          link: "/outputs/quality/",
          collapsed: true,
          items: [
            { text: "质量数据采集与统计", link: "/outputs/quality/collection" },
            { text: "效能分析与改进", link: "/outputs/quality/improvement" },
            {
              text: "缺陷、工期、投入与返工口径",
              link: "/outputs/quality/metric-standard",
            },
            { text: "统计与改进模板", link: "/outputs/quality/templates" },
          ],
        },
        {
          text: "信息安全与技术合规",
          link: "/outputs/compliance/",
          collapsed: true,
          items: [
            {
              text: "安全开发规范",
              link: "/outputs/compliance/secure-development",
            },
            {
              text: "漏洞检测与整改流程",
              link: "/outputs/compliance/vulnerability-remediation",
            },
            {
              text: "账号与权限管理规范",
              link: "/outputs/compliance/access-management",
            },
            {
              text: "数据安全管理规范",
              link: "/outputs/compliance/data-security",
            },
            {
              text: "等保测评与整改流程",
              link: "/outputs/compliance/rectification",
            },
            {
              text: "信创适配验证流程",
              link: "/outputs/compliance/adaptation",
            },
          ],
        },
        {
          text: "能力建设与新技术",
          link: "/outputs/capability/",
          collapsed: true,
          items: [
            {
              text: "技术人员分级评定流程",
              link: "/outputs/capability/assessment",
            },
            {
              text: "技术等级能力标准",
              link: "/outputs/capability/capability-standard",
            },
            {
              text: "新技术预研与引入流程",
              link: "/outputs/capability/research",
            },
            {
              text: "技术引入准入门槛",
              link: "/outputs/capability/admission-standard",
            },
            { text: "能力与预研模板", link: "/outputs/capability/templates" },
          ],
        },
      ],
      "/responsibilities/": [
        {
          text: "岗位职责",
          items: [
            {
              text: "后端研发岗位生命线",
              link: "/responsibilities/lfeline-backend",
            },
            {
              text: "前端研发岗位生命线",
              link: "/responsibilities/lfeline-frontend",
            },
            {
              text: "研发运维岗",
              link: "/responsibilities/devops",
              collapsed: false,
              items: [
                {
                  text: "专业术语说明",
                  link: "/responsibilities/devops-glossary",
                },
              ],
            },
          ],
        },
      ],
      "/performance/": performanceSidebar,
    },

    // 在顶部导航显示指向项目仓库的 GitHub 图标。
    socialLinks: [
      { icon: "github", link: "https://github.com/Over-reaction/dev-docs" },
    ],
  },
});
