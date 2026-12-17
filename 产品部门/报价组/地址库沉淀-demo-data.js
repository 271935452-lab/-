/** 地址库「等时次数」：绑定运单添加销售/渠道费用 W15·待时费 → 该地址 +1/票 */
/** 地址库「尾板次数」：出库勾选「带尾板=是」→ 该地址 +1/票 */
/** 地址库「尾板费次数」：绑定运单费用类型含「升降台费用」→ 该地址 +1/票（与出库勾选「带尾板」次数分开） */
/** 事实·尾板费/等时费：挂在签收(pod)上，金额 CNY（不写 USD） */
/** 统计时间：报价取 quoteAt（报价登记时间）；出库取 out.at（出库登记时间）；签收取 pod.at（签收登记时间） */
window.ADDR_LIB_DEMO_ROWS = [
    {
      id: "ADDR-1008", key: "US|CA|Los Angeles|123 Main St|90012",
      show: "123 Main St, Los Angeles, CA 90012", state: "CA",
      aliases: ["123 Main Street", "Main St 123 LA"],
      l1: "商业有卸货台", l2: "仓库 / 物流园有卸货台", purpose: "仓储中转收货",
      st: "done", n: 12, at: "2026-09-19",
      maxTruck: "53尺", tail: 2, wait: 2, tailFee: 2, avgDays: 9.5, window: "周一至周五 08:00-16:00",
      cust: ["无特殊"],
      dists: [
        { origin: "洛杉矶仓", product: "中美快运私人卡派(洛杉矶)", miles: 22, by: "报价员·核实" },
        { origin: "奥克兰仓", product: "中美快运私人卡派(奥克兰)", miles: 380, by: "报价员·核实" }
      ],
      photos: [
        { cat: "签收外景照", name: "LA_123Main_pod_ext.jpg", by: "港后·陈静", at: "2026-09-19" },
        { cat: "签收外景视频", name: "LA_123Main_pod.mp4", by: "港后·陈静", at: "2026-09-19" }
      ],
      tickets: [
        {
          no: "CUS-202608-221", by: "美库·张伟", at: "2026-09-19", src: "both",
          eta: "2026-09-19 14:00",
          out: { at: "2026-09-19 09:26", l1: "商业有卸货台", l2: "仓库 / 物流园有卸货台", truck: "53尺", tail: "是", window: "周一至周五 08:00-16:00" },
          pod: {
            at: "2026-09-19 15:42",
            cust: ["无特殊"], wait: "否", photos: "外景已传",
            fees: [{ name: "升降台费用", amt: "75", settleAt: "2026-09-22 11:20" }]
          },
          note: "美库出库系统回写 · 登记人须带具体操作人名"
        },
        {
          no: "CUS-202607-088", by: "美库·刘芳", at: "2026-07-22", src: "both",
          eta: "2026-07-22 11:30",
          out: { at: "2026-07-22 09:50", l1: "商业有卸货台", truck: "53尺", tail: "是" },
          pod: {
            at: "2026-07-22 17:05",
            cust: ["无特殊"], photos: "外景已传",
            waitFee: { code: "W15", name: "待时费", amt: "85" },
            fees: [
              { name: "升降台费用", amt: "75", settleAt: "2026-07-28 16:40" },
              { code: "W15", name: "待时费", amt: "85", settleAt: "2026-07-28 16:40" }
            ]
          }
        },
        {
          no: "CUS-202606-041", by: "港后·王芳", at: "2026-06-18", src: "both",
          eta: "2026-06-18 16:00",
          out: { at: "2026-06-18 10:32", l1: "商业有卸货台", truck: "26尺", tail: "否" },
          pod: { at: "2026-06-18 18:20", cust: ["需预约"], wait: "否", photos: "门头+外景" }
        },
        {
          no: "CUS-202605-019", by: "美库", at: "2026-05-09", src: "out",
          eta: "2026-05-09 10:00",
          out: { at: "2026-05-09 10:18", l1: "商业有卸货台", truck: "53尺", tail: "是" },
          pod: null,
          note: "不合规样例：仅回写「美库」，缺具体人名；无签收则无尾板费"
        },
        {
          no: "CUS-202604-007", by: "美库·陈浩", at: "2026-04-12", src: "both",
          eta: "2026-04-12 15:30",
          out: { at: "2026-04-12 11:00", l1: "商业有卸货台", truck: "53尺", tail: "是" },
          pod: {
            at: "2026-04-12 16:48",
            cust: ["无特殊"], photos: "—",
            waitFee: { code: "W15", name: "待时费", amt: "60" }
          }
        }
      ]
    },
    {
      id: "ADDR-1012", key: "US|NJ|Edison|88 Oak Ave|08817",
      show: "88 Oak Ave, Edison, NJ 08817", state: "NJ",
      aliases: ["88 Oak Avenue", "Oak Ave 88 Edison"],
      l1: "住宅", l2: "独立屋 / 单户", purpose: "私人住宅收货",
      st: "oversea", n: 3, at: "报价已核实 2026-10-06",
      maxTruck: "26尺", tail: 3, wait: 0, tailFee: 1, avgDays: "—", window: "需预约晚上",
      cust: [],
      dists: [{ origin: "纽约仓", product: "中美快运私人卡派(纽约)", miles: 28, by: "报价员·核实" }],
      photos: [],
      tickets: [
        {
          no: "CUS-202609-014", by: "报价员·核实", at: "2026-10-06", quoteAt: "2026-10-06 10:05", src: "quote",
          eta: "",
          out: { at: "2026-10-06 10:05", l1: "住宅", l2: "独立屋 / 单户", truck: "26尺" },
          pod: null, note: "待出发/签收补全"
        }
      ]
    },
    {
      id: "ADDR-1019", key: "US|TX|Houston|500 Warehouse Rd|77032",
      show: "500 Warehouse Rd, Houston, TX 77032", state: "TX",
      l1: "—", l2: "—", purpose: "—",
      st: "quote", n: 0, at: "—",
      maxTruck: "—", tail: 0, wait: 0, tailFee: 0, avgDays: "—", window: "—",
      cust: [], dists: [], photos: [], tickets: []
    },
    {
      id: "ADDR-1024", key: "US|CA|Irvine|2100 Barranca Pkwy|92606",
      show: "2100 Barranca Pkwy, Irvine, CA 92606", state: "CA",
      aliases: ["2100 Barranca Parkway", "Barranca Pkwy 2100"],
      l1: "商业无卸货台", l2: "临街商铺", purpose: "零售门店收货",
      st: "done", n: 4, at: "2026-09-28",
      maxTruck: "26尺", tail: 1, wait: 0, tailFee: 1, avgDays: 8.0, window: "工作日 09:00-17:00",
      cust: ["需预约"],
      dists: [{ origin: "洛杉矶仓", product: "中美快运私人卡派(洛杉矶)", miles: 35, by: "报价员·核实" }],
      photos: [
        { cat: "签收外景照", name: "Irvine_pod_ext.jpg", by: "港后·王芳", at: "2026-09-29" }
      ],
      tickets: [
        {
          no: "CUS-202609-201", by: "港后·王芳", at: "2026-09-29", src: "both",
          eta: "2026-09-29 13:00",
          out: { at: "2026-09-29 09:25", l1: "商业无卸货台", l2: "临街商铺", truck: "26尺", tail: "否", window: "工作日 09:00-17:00" },
          pod: {
            at: "2026-09-29 14:18",
            cust: ["需预约"], wait: "否", photos: "外景已传",
            fees: [{ name: "升降台费用", amt: "80", settleAt: "2026-10-02 09:15" }]
          }
        }
      ]
    },
    {
      id: "ADDR-1031", key: "US|NY|Brooklyn|45 Flatbush Ave|11217",
      show: "45 Flatbush Ave, Brooklyn, NY 11217", state: "NY",
      l1: "住宅", l2: "公寓 / 多层", purpose: "住户单元收货",
      st: "oversea", n: 1, at: "报价已核实 2026-10-05",
      maxTruck: "26尺", tail: 1, wait: 0, tailFee: 0, avgDays: "—", window: "需预约",
      cust: [],
      dists: [],
      photos: [],
      tickets: []
    }
];
