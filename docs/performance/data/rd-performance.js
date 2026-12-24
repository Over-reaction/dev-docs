export const rdPerformanceGroups = [
  {
    code: "A",
    name: "工作执行得分",
    weight: 10,
    indicators: [
      {
        code: "A1",
        name: "任务逾期",
        weight: 70,
        scoring: "出现一个扣20分，单条任务只计算一次",
        period: "周",
      },
      {
        code: "A2",
        name: "日报及时性",
        weight: 30,
        scoring: "超21点未提交/迟交记0分",
        period: "日",
      },
    ],
  },
  {
    code: "B",
    name: "工作量得分",
    weight: 40,
    indicators: [
      {
        code: "B1",
        name: "工时饱和度",
        weight: 100,
        scoring:
          '日工时标准为 9.6 小时，周工时标准为 48 小时。\n根据<a href="/performance/work-hours-coefficient.html">工时系数</a>进行得分',
        period: "日",
      },
    ],
  },
  {
    code: "C",
    name: "工作质量得分",
    weight: 30,
    indicators: [
      {
        code: "C1",
        name: "返工率",
        weight: 40,
        scoring:
          '产品测试出的问题导致的返工：\n本人责任导致的提测后返工实际工时÷对应任务的实际开发总工时（包含这部分返工）。\n根据<a href="/performance/rework-rate.html">返工率系数</a>进行得分。',
        period: "周",
      },
      {
        code: "C2",
        name: "bug处理",
        weight: 60,
        scoring:
          '生产环境Bug：\n根据<a href="/performance/production-defect.html">生产环境缺陷</a>进行扣分',
        period: "日",
      },
    ],
  },
  {
    code: "D",
    name: "管理人员评价",
    weight: 20,
    indicators: [
      {
        code: "D1",
        name: "管理人员评价",
        weight: 100,
        scoring:
          '根据<a href="/performance/management-evaluation.html">管理人员评价</a>进行得分。',
        period: "周",
      },
    ],
  },
];
