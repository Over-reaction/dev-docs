# 软件模块与代码结构设计规范

按业务边界划分模块，每个模块明确职责、数据归属、可调用的接口和依赖方向。优先在原职责层使用或调整已有逻辑，新增公共组件前核对现有实现和实际复用场景。

| 范围 | 设计要求 |
| --- | --- |
| 前端 | 按[Vue 3 项目结构标准](/frontend/other/project-structure)组织页面、组件及 API。说明公共组件和业务组件的边界、状态归属及交互约定 |
| 后端 | 按实际架构选择[单体](/backend/other/monolith-project-structure)、[微服务](/backend/other/microservice-project-structure)或[客户端](/backend/other/client-project-structure)项目结构 |
| 后端分层 | Controller 接收及校验请求，Service 组织业务规则和事务，Mapper 负责数据读写与数据库查询条件。批量场景在数据访问层明确批量操作，避免循环查询造成 N+1 SQL |
| 模块依赖 | 说明跨模块调用、数据维护方及失败处理。启动或部署先后有依赖时记录在[软件详细设计说明书](/outputs/development/detailed-design/design-template) |

涉及模块边界、数据归属或部署方式变化时，关联[架构设计与评审流程](/outputs/technicalPlanning/architecture/flowchart)。代码命名、注释及具体实现沿用项目适用的[前端](/frontend/standards/)与[后端](/backend/standards/)编码标准。
