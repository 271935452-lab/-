window.OPS_CENTER_FORMULAS = (function () {
  const items = [
    { key: 'source', group: '基础口径', name: '数据来源', formula: '业务数据统计财务_2026年1-12月总表（429,844 行）× 客户资料（14,632 家，含开户时间、客户等级、业务部门）。', source: '口径说明', status: '底表采用' },
    { key: 'match', group: '基础口径', name: '客户匹配', formula: '取客户管理对应的字段。其中，开户时间和末单日是需要在客户管理新增的字段。客户、客户代码按客户管理对应字段取值。', source: '客户管理', status: '按客户管理取值' },
    { key: 'asOf', group: '基础口径', name: '观察截止日', formula: '总览展示日、口径说明截止日、周期预警基准仍分列。当前总览展示 2026-12-13；口径说明写 2026-12-31；周期预警基准写 2026-11-30。三套日期未选定，见 Q01 / Q09。流失起算点已定为当前月份最后一天，见 F90。观察截止规则写在 PRD，客户经营配置页不再维护该组。', source: 'as_of_date', status: '待确认 Q01 / Q09' },
    { key: 'churnBase', group: '基础口径', name: '流失起算点', formula: '流失起算点按当前月份最后一天。未下单天数 = 当前月份最后一天 − 末单日。当前原型按 2026-12 展示，当前月份最后一天为 2026-12-31。当前月份按系统当天、数据截至日，还是所选统计年份对应月份，见 Q21。当前总览和清单数字仍为底表原值，未按本起算点重算。', source: '当前月份最后一天、末单日', status: 'F90 已定；Q21 待确认；数字未重算' },
    { key: 'churnMonth', group: '基础口径', name: '当前月份取哪一天', formula: '流失起算点已定为当前月份最后一天。当前月份按系统当天、数据截至日，还是所选统计年份对应月份，尚未选定，见 Q21。当前原型按 2026-12 展示。', source: '系统当天、数据截至日、统计年份', status: '待确认 Q21' },
    { key: 'orderTime', group: '基础口径', name: '下单时间', formula: '下单月取总表「月份」（业务所属月）；底表下单日取「签入时间」；锁账时间不用于下单判定。本次提出散货用签入时间、整柜用放舱时间，尚未确认，见 Q08。', source: '月份、签入时间、放舱时间、锁账时间', status: '底表采用；Q08 待确认' },
    { key: 'lastOrder', group: '基础口径', name: '末次下单 / 末单日', formula: '取客户管理对应的字段。末单日是需要在客户管理新增的字段。已提出去掉作废、取消运单后再取末次，见 F28；作废、取消的系统状态值未核对，见 I02。客户管理末单日字段名和写入时机未核对，见 I03。当前清单仍展示底表原值，未重算。', source: '客户管理末单日', status: 'F29 同类新增；F28 未重算；I03 待核对' },
    { key: 'statusRule', group: '基础口径', name: '活跃 / 沉默 / 流失', formula: '未下单天数 = 当前月份最后一天 − 末单日。流失起算点按当前月份最后一天。＜90 天为活跃，90–179 天为沉默，≥180 天为流失。当前原型按 2026-12 展示，当前月份最后一天为 2026-12-31。当前月份按系统当天、数据截至日，还是所选统计年份对应月份，见 Q21。当前总览和清单数字仍为底表原值，未按本起算点重算。', source: '末单日、当前月份最后一天', status: 'F90 已定；Q21 待确认；数字未重算' },
    { key: 'amount', group: '基础口径', name: '应收金额', formula: '应收 = 总表「总应收」求和，单位万元。不把应收等同于实收或核销。不剔除四部、产品部等部门。', source: '总应收', status: '底表采用' },
    { key: 'decLock', group: '基础口径', name: '12 月数据', formula: '2026-12 账单锁账未完成。月度下单客户 1,850 家，低于常态约 2,850 家，会小幅高估流失率。', source: '锁账状态、月度下单客户数', status: '底表采用' },
    { key: 'neverOrder', group: '基础口径', name: '从未下单', formula: '档案中有开户但 2026 年整年无任何订单，共 6,607 家。口径说明写其中 6,137 家为 2025 年开户。总表无 2025 年数据，本表不做同比。', source: '客户资料、2026 年订单', status: '底表采用' },
    { key: 'openDate', group: '基础口径', name: '开户时间', formula: '取客户管理对应的字段。开户时间是需要在客户管理新增的字段，见 F29。客户管理当前资料未见该列。取开户完成时间还是建档时间、缺失如何处理，见 Q10。', source: '客户管理开户时间', status: 'F29 已提出；Q10 待确认' },
    { key: 'newCust', group: '基础口径', name: '新客', formula: '当年开户并在本期下单，共 3,430 家。状态仍按统一的末单日规则计算。', source: '开户时间、首单月、末单日', status: '底表采用' },
    { key: 'once', group: '基础口径', name: '一次即走', formula: '新客且下单月数 = 1，共 1,617 家，占新客 47.1%。', source: '下单月数', status: '底表采用' },
    { key: 'recover', group: '基础口径', name: '可挽回等级', formula: '仅对流失客户划分：A 为 2026 应收 ≥30 万，B 为 10–30 万，C 为 ＜10 万。A 类 7 日内回访并主管陪访，B 类电话回访，C 类批量触达。', source: '2026应收、流失状态', status: '底表采用' },
    { key: 'opsRules', group: '客户经营配置', name: '自动化运营规则', formula: '客户经营配置页已去掉自动化运营规则。原文案仍记在 PRD：开户后第 7 天做首单体验确认；未下单满 90 天进入沉默池；未下单满 151 天升级负责人；周期预测逾期后按月均应收排序，48 小时内完成触达。这些是原型建议动作，底表未给出运营闭环规则，也不在总览看板展示。', source: 'PRD', status: '配置页已去掉；原型建议，底表未给出' },
    { key: 'periodRule', group: '客户经营配置', name: '周期类型', formula: '客户经营配置页维护周期类型。入名录默认下单月数 ≥9，当前底表 1,302 家。日频间隔天数 ≤3，周频 4–9，双周 10–16，月频 25–35，双月 45–70。超 1.5 倍间隔无单标「中断预警」。配置页已去掉间隔 CV、周期阈值方案、预警文案待选、间隔基数和月均应收分母。间隔落在 17–24、36–44、大于 70 天，以及底表「高频但不规律 / 月度连续(不规律)」如何归类，见 Q24。去掉 CV 配置后是否仍按 CV 判定规律，见 Q25。间隔基数、月均应收分母仍见 Q11、Q12。本页修改不重算总览和名录数字。当前图表和名录仍展示底表原分类。', source: '下单月数、下单日、间隔', status: 'F108 已定天数阈值与中断预警；Q11 / Q12 / Q24 / Q25 待确认' },
    { key: 'gapBase', group: '基础口径', name: '间隔基数', formula: '底表现用相邻下单日间隔中位数。本次提出改为下单跨越天数 ÷ 下单天数，一天有多个运单算一天，待姚总确认，见 Q11。', source: '下单日、下单天数', status: '待确认 Q11' },
    { key: 'gapRound', group: '基础口径', name: '间隔天数进位', formula: '留一位小数。小数部分不足 0.5 去掉，等于 0.5 记为 0.5，超过 0.5 进 1。见 F31。当前名录仍展示底表原值，未重算。', source: '平均间隔(天)', status: 'F31 已提出，未重算' },
    { key: 'avgAmt', group: '基础口径', name: '月均应收', formula: '底表 1,302 家全部等于 2026应收 ÷ 下单月数。按实际月度，还是整年 ÷ 实际月，尚未拍板，见 Q12。', source: '2026应收、下单月数', status: '待确认 Q12' },
    { key: 'nextOrder', group: '基础口径', name: '预计下次下单', formula: '底表为末单日 + 间隔中位数。末单日取客户管理新增字段。超 1.5 倍间隔无单标「中断预警」。判定基准仍见 Q01。', source: '客户管理末单日、间隔中位数', status: 'F108 已定中断预警；Q01 待确认' },
    { key: 'horizon', group: '基础口径', name: '未来窗口', formula: '流失客户清单和周期性下单名录的查询条件已去掉未来窗口。客户经营配置页不再维护清单权限组，也不再维护 30 / 60 / 180 天窗口。周期性下单名录改为周期性下单时长。流失清单仍可用「未下单天数 ≥」筛选。原窗口含义见 Q13，清单权限见 P01。当前清单页和配置页不再展示这些条件。', source: '未下单天数', status: '清单条件已去掉；Q13 不再挂在清单页' },
    { key: 'cycleMonthsFilter', group: '周期性下单名录', name: '周期性下单时长', formula: '周期性下单名录的搜索条件，选项为全部或 1 至 12 月，对照底表下单月数。选中后按等于还是大于等于，见 Q17。当前原型暂按下单月数等于所选月份筛选，便于演示。本名单入选要求下单月数 ≥9，底表只有 9、10、11、12 月，选 1 至 8 月结果为空。', source: '下单月数', status: '原型暂按等于；Q17 待确认' },
    { key: 'profileCount', group: '总览指标', name: '档案客户', formula: 'COUNT(客户资料客户代码) = 14,632。其中 2026 年有下单 8,025 家，从未下单 6,607 家。', source: '客户资料', status: '底表采用' },
    { key: 'orderedCount', group: '总览指标', name: '有下单客户', formula: 'COUNT(DISTINCT 客户代码) WHERE 2026 年存在下单 = 8,025。活跃、沉默、流失占比的分母都是这 8,025 家。', source: '业务总表、客户代码', status: '底表采用' },
    { key: 'active', group: '总览指标', name: '活跃客户', formula: 'COUNT(DISTINCT 客户代码) WHERE 未下单天数 ＜ 90。未下单天数按当前月份最后一天减末单日。当前展示 4,086 家，占有下单客户 50.9%，应收 130,805 万。当前数字仍为底表原值，未按本起算点重算。当前月份取哪一天见 Q21。', source: '末单日、当前月份最后一天', status: 'F90 已定；数字未重算；Q21' },
    { key: 'silent', group: '总览指标', name: '沉默客户', formula: 'COUNT(DISTINCT 客户代码) WHERE 90 ≤ 未下单天数 ＜ 180。未下单天数按当前月份最后一天减末单日。当前展示 1,565 家，占 19.5%，应收 15,430 万。当前数字仍为底表原值，未按本起算点重算。', source: '末单日、当前月份最后一天', status: 'F90 已定；数字未重算；Q21' },
    { key: 'churn', group: '总览指标', name: '流失客户', formula: 'COUNT(DISTINCT 客户代码) WHERE 未下单天数 ≥ 180。未下单天数按当前月份最后一天减末单日。当前展示 2,374 家，占 29.6%，应收 8,216 万。当前数字仍为底表原值，未按本起算点重算。', source: '末单日、当前月份最后一天', status: 'F90 已定；数字未重算；Q21' },
    { key: 'activeRate', group: '总览指标', name: '活跃率', formula: '活跃客户数 ÷ 2026 年有下单客户数 × 100% = 4,086 ÷ 8,025 = 50.9%。', source: '活跃客户、有下单客户', status: '底表采用' },
    { key: 'silentRate', group: '总览指标', name: '沉默率', formula: '沉默客户数 ÷ 2026 年有下单客户数 × 100% = 1,565 ÷ 8,025 = 19.5%。', source: '沉默客户、有下单客户', status: '底表采用' },
    { key: 'churnRate', group: '总览指标', name: '流失率', formula: '流失客户数 ÷ 2026 年有下单客户数 × 100% = 2,374 ÷ 8,025 = 29.6%。', source: '流失客户、有下单客户', status: '底表采用' },
    { key: 'avgSpend', group: '总览指标', name: '平均年消费', formula: '流失客户平均年消费 3.46 万元/家；活跃客户平均年消费 32.0 万元/家。按对应状态客户的 2026 应收合计 ÷ 家数。', source: '2026应收、客户状态', status: '底表采用' },
    { key: 'warnCount', group: '总览指标', name: '周期中断预警', formula: 'COUNT(DISTINCT 客户代码) WHERE 下单月数≥9 AND 预计下次下单早于判定基准 AND 未产生新单。当前展示 156 家，月均应收风险 392 万。预警文案已定为「中断预警」。判定基准见 Q01。', source: '周期性下单名录', status: '底表采用；Q01' },
    { key: 'newCount', group: '总览指标', name: '新客数', formula: '当年开户并在本期下单 = 3,430 家。新客流失率 28.8%。', source: '新客存活', status: '底表采用' },
    { key: 'newKeep', group: '总览指标', name: '新客留存率', formula: '本期新客中状态为活跃或沉默的客户数 ÷ 本期新客总数 × 100% = 2,443 ÷ 3,430 = 71.2%。', source: '新客存活', status: '底表采用' },
    { key: 'newChurnRate', group: '总览指标', name: '新客流失率', formula: '本期新客中状态为流失的客户数 ÷ 本期新客总数 × 100% = 28.8%。', source: '新客存活', status: '底表采用' },
    { key: 'onceCount', group: '总览指标', name: '一次性下单新客', formula: 'COUNT(DISTINCT 客户代码) WHERE 新客 AND 下单月数 = 1 = 1,617 家。', source: '新客存活', status: '底表采用' },
    { key: 'statusStruct', group: '总览指标', name: '客户状态结构', formula: '活跃 / 沉默 / 流失客户数 ÷ 2026 年有下单客户数；新客留存 = 新客中活跃或沉默 ÷ 新客总数。', source: '客户状态、新客状态', status: '底表采用' },
    { key: 'actionRank', group: '总览指标', name: '行动优先级', formula: '原型按金额和时效排列今日动作。底表未给出「预计月均应收 × 时效权重 × 客户价值权重」的权重值，该排序公式不作为已确认口径。', source: '原型建议动作', status: '待确认，底表未给出权重' },
    { key: 'warnAmt', group: '总览指标', name: '预警金额', formula: 'SUM(2026 应收) WHERE 状态 = 中断预警 AND 部门 = 当前部门。当前销售二部展示 626.7 万、17 家。', source: '周期性下单名录', status: '底表采用' },
    { key: 'recoverAAmt', group: '总览指标', name: 'A 类流失金额', formula: 'SUM(2026 应收) WHERE 流失状态 AND 可挽回等级 = A。当前 47 家，3,949.7 万。', source: '流失客户清单', status: '底表采用' },
    { key: 'silentHigh', group: '总览指标', name: '高危沉默名单', formula: '151 ≤ 未下单天数 ＜ 180 的客户明细。当前总览写名单待补，底表未给出该窗口家数。', source: '末单日', status: '名单待补' },
    { key: 'tierAll', group: '应收分档', name: '该档全部客户', formula: '该应收区间内 2026 年有下单客户。分档：≥100万、30–100万、10–30万、3–10万、＜3万。', source: '2026应收', status: '底表采用' },
    { key: 'tierKeep', group: '应收分档', name: '其中未流失', formula: '该档全部客户 − 该档流失客户。未流失含活跃和沉默，不是新的状态枚举。底表未单列，按原表客户数减流失数推导。', source: '客户数、流失数', status: '由底表推导' },
    { key: 'tierLost', group: '应收分档', name: '其中流失', formula: '该档内未下单天数 ≥180 天的客户数。取底表原「流失数」。', source: '流失数', status: '底表采用' },
    { key: 'tierRate', group: '应收分档', name: '分档流失率', formula: '该档流失客户 ÷ 该档全部客户 × 100%。', source: '流失数、客户数', status: '底表采用' },
    { key: 'tierAmt', group: '应收分档', name: '该档全部客户应收', formula: '该档全部有下单客户的 2026 应收合计，取底表原「该档应收」，不是只算流失客户。', source: '该档应收', status: '底表采用' },
    { key: 'tierKeepAmt', group: '应收分档', name: '其中未流失客户应收', formula: '该档全部客户应收 − 该档流失客户应收。底表未单列，按原表推导。', source: '该档应收、流失客户应收', status: '由底表推导' },
    { key: 'tierLostAmt', group: '应收分档', name: '其中流失客户应收', formula: '该档流失客户的 2026 应收合计，取底表原「流失客户应收」。', source: '流失客户应收', status: '底表采用' },
    { key: 'tierLostShare', group: '应收分档', name: '流失应收占该档', formula: '该档流失客户应收 ÷ 该档全部客户应收。底表原「金额占比」分母是全年应收，和这里不是同一个口径。', source: '流失客户应收、该档应收', status: '由底表推导' },
    { key: 'tierCompose', group: '应收分档', name: '应收分档构成', formula: '该档全部客户 = 其中未流失 + 其中流失；该档全部客户应收 = 其中未流失客户应收 + 其中流失客户应收；流失率 = 流失客户 ÷ 该档全部客户。', source: '流失总览应收分档', status: '底表采用，构成列由原表推导' },
    { key: 'deptCount', group: '部门', name: '部门客户数', formula: '按总表「部门对照」COUNT(DISTINCT 客户代码)。分母是该部门 2026 年有下单客户。', source: '部门对照', status: '底表采用' },
    { key: 'deptChurnCount', group: '部门', name: '部门流失数', formula: '该部门未下单天数 ≥180 天的客户数。', source: '部门、末单日', status: '底表采用' },
    { key: 'deptRate', group: '部门', name: '部门流失率', formula: '部门流失客户数 ÷ 部门有下单客户数 × 100%。', source: '流失数、客户数', status: '底表采用' },
    { key: 'deptSilent', group: '部门', name: '部门沉默数', formula: '该部门 90 ≤ 未下单天数 ＜ 180 的客户数。', source: '部门、末单日', status: '底表采用' },
    { key: 'deptSilentRate', group: '部门', name: '部门沉默率', formula: '部门沉默客户数 ÷ 部门有下单客户数 × 100%。', source: '沉默数、客户数', status: '底表采用' },
    { key: 'deptAmt', group: '部门', name: '部门 2026 应收', formula: '该部门客户 2026 年总应收求和，单位万元。', source: '总应收、部门对照', status: '底表采用' },
    { key: 'deptChurnAmt', group: '部门', name: '部门流失应收', formula: 'SUM(2026 应收) WHERE 流失状态 GROUP BY 部门。', source: '流失客户应收', status: '底表采用' },
    { key: 'deptAmtShare', group: '部门', name: '流失金额占比', formula: '部门流失客户应收 ÷ 部门 2026 应收。', source: '流失客户应收、2026应收', status: '底表采用' },
    { key: 'deptWarn', group: '部门', name: '部门中断预警数', formula: 'COUNT(DISTINCT 客户代码) WHERE 状态=中断预警 GROUP BY 部门。', source: '周期性下单名录', status: '底表采用' },
    { key: 'deptDetail', group: '部门', name: '部门经营明细', formula: '四象限气泡：横轴为部门流失率，纵轴为部门流失客户应收，气泡大小为部门客户数。竖线为全体流失率 29.6%，横线为 20 个部门流失应收中位数 353.6 万。红色为流失率≥30%，橙色为沉默率≥20%且流失率＜30%，其余为青绿；这是原型着色，不是底表新规则。中断预警数来自周期性下单名录。业务员整体流失率缺少客户资料全量分母，见 Q07。', source: '流失总览部门表、周期性下单名录', status: '底表采用；Q07 待确认' },
    { key: 'ownerRate', group: '部门', name: '业务员整体流失率', formula: '业务员流失客户数 ÷ 该业务员名下有下单或档案客户数。客户资料全量未接入总览，当前不能计算，见 Q07。', source: '客户资料、业务员', status: '待确认 Q07' },
    { key: 'monthCount', group: '月度下单', name: '月度下单客户数', formula: 'COUNT(DISTINCT 客户代码) GROUP BY 业务所属月。当月锁账未完成时标记为预警值。', source: '业务所属月、客户代码', status: '底表采用' },
    { key: 'monthMom', group: '月度下单', name: '月度环比', formula: '本月下单客户数 ÷ 上月下单客户数 − 1。2026-01 无上月，环比为空。', source: '月度下单客户数', status: '底表采用' },
    { key: 'cycleCount', group: '周期结构', name: '周期类型家数', formula: '下单月数≥9 的客户按周期类型计数。当前日频 360、高频不规律 682、月度连续 258、周频 1、月频 1。配置阈值已定为日频 ≤3 天、周频 4–9、双周 10–16、月频 25–35、双月 45–70。当前图表仍是底表原分类，未重算。', source: '周期性下单名录', status: '底表采用；Q24' },
    { key: 'cycleAmt', group: '周期结构', name: '周期类型应收', formula: '该周期类型客户 2026 应收求和，单位万元。', source: '2026应收、周期类型', status: '底表采用' },
    { key: 'cycleShare', group: '周期结构', name: '占全年应收', formula: '该周期类型应收 ÷ 全年应收。全年应收按有下单客户 2026 应收合计。', source: '周期类型应收、全年应收', status: '底表采用' },
    { key: 'cycleWarn', group: '周期结构', name: '周期中断预警数', formula: '该周期类型中状态为中断预警的家数。', source: '周期性下单名录状态', status: '底表采用' },
    { key: 'cycleStruct', group: '周期结构', name: '周期性客户结构', formula: '下单月数≥9 的客户按周期类型汇总家数、应收和中断预警数。共 1,302 家。配置阈值已定，当前图表仍是底表原分类，未重算。', source: '流失总览周期结构', status: '底表采用；Q24' },
    { key: 'cohortCount', group: '新客队列', name: '首单月新客数', formula: '该首单月新客家数。', source: '新客存活、首单月', status: '底表采用' },
    { key: 'cohortRate', group: '新客队列', name: '新客首单月流失率', formula: '该首单月状态为流失的新客数 ÷ 该首单月新客数 × 100%。2026-07 起观察期不足 180 天，流失率会偏低，见 T04。', source: '新客存活', status: '底表采用；T04' },
    { key: 'churnMix', group: '流失构成', name: '流失客户构成', formula: '仅对流失客户清单 2,374 家，按可挽回等级、客户等级、系统账期计数和应收求和。这不是全量客户的等级/账期流失率。整体流失率缺少客户资料全量分母，见 Q07。', source: '流失客户清单', status: '底表采用；Q07' },
    { key: 'gradeRate', group: '流失构成', name: '客户等级 / 账期整体流失率', formula: '直客、同行或某账期的流失客户数 ÷ 该分组全部客户数。客户资料全量未接入，当前不能计算，见 Q07。', source: '客户资料、客户等级、系统账期', status: '待确认 Q07' },
    { key: 'dimRule', group: '总览指标', name: '总览维度口径', formula: '各维度均按客户代码去重；金额按总应收求和；状态取观察截止日下的最新客户状态。', source: '客户代码、总应收、末单日', status: '底表采用' },
    { key: 'yearFilter', group: '总览指标', name: '年份', formula: '总览筛选的年份必选，当前可选 2026，默认 2026，数据重置后回到 2026。年份用于下单、应收、锁账月份和新客开户落在哪一年。当前底表只有 2026 年。其他年份何时开放、观察截止日取年末还是当天、跨年客户的状态怎么算，见 Q19。', source: '下单日、总应收、锁账月份、开户时间', status: '必选已定；Q19 待确认' },
    { key: 'monthRange', group: '总览指标', name: '时间范围（起止月份）', formula: '总览时间范围按起始月份和结束月份筛选。起始月份非必填，可选全部或 1 至 12 月，默认 1 月，数据重置后回到 1 月。结束月份必选，默认 12 月。起始月份选了且晚于结束月份时不能查询。月份按业务所属月。起始月份为空时按什么范围取数，见 Q23。起止月份影响哪些区域、活跃沉默流失是否跟着变、新客本期是否改成所选月份、周期性下单月数是否按所选月份重算，见 Q22。当前查询只改条件展示，不改总览和清单数字，见 Q18。', source: '业务所属月', status: '起始月份非必填；结束月份必选；Q18 / Q22 / Q23 待确认' },
    { key: 'roll12', group: '总览指标', name: '近 12 个月', formula: '统计方式可选按年或近 12 个月，默认按年。选近 12 个月时只选截止年月，区间为截止月往前数 12 个月（含截止月），可以跨年。例如截止 2026 年 11 月，区间为 2025 年 12 月至 2026 年 11 月。应收、下单月数、月度下单客户数和客户状态按这 12 个月计算，未下单天数算到截止月最后一天。活跃、沉默、流失天数门槛和入名录 9 个月沿用客户经营配置。原型暂默认截止 2026 年 11 月；默认取当前月还是最近已锁账月见 Q30，新客按当年开户还是区间内开户见 Q31。当前原型只有 2026 年底表，数字未重算，见 Q18。', source: '业务所属月、末单日', status: 'F126 已加查询方式；Q18 / Q30 / Q31 待确认' },
    { key: 'queryScope', group: '总览指标', name: '查询条件影响范围', formula: '近 12 个月：影响范围与年份相同，总览各区域和三张明细清单都按这 12 个月取数。年份：总览全部区域都跟着变，包括六张指标卡（档案客户、活跃、沉默、流失、新客、周期中断预警）、消费对照、今日优先动作、应收分档、月度下单客户数、周期性客户结构、部门经营明细；流失客户清单、周期性下单名录、新客存活三张明细也按该年份取数。起止月份：影响范围尚未确认，见 Q22。周期性下单时长：只筛有下单的客户，跟着变的是活跃、沉默、流失、新客、周期中断预警五张指标卡，以及消费对照、今日优先动作、应收分档、月度下单客户数、周期性客户结构、部门经营明细；档案客户含从未下单客户，不跟这个条件变；三张明细清单用各自页面的筛选，不跟这个条件变。看板筛选已去掉未下单天数，活跃、沉默、流失按客户经营配置的天数阈值。不跟任何查询条件变：口径说明、客户经营配置。以上为建议范围，见 Q20。当前原型只有 2026 年底表，点查询只更新条件文字，不重算任何区域，见 Q18。', source: '总览各区域、三张明细清单', status: '建议口径；Q18 / Q20 / Q22 待确认' },
    { key: 'rangeQuery', group: '总览指标', name: '总览筛选条件', formula: '总览筛选为年份（必选，默认 2026）、起始月份（非必填，默认 1 月）、结束月份（必选，默认 12 月）和周期性下单时长（1 至 12 月）。看板已去掉未下单天数筛选，活跃、沉默、流失按客户经营配置的天数阈值。各条件影响哪些区域见「查询条件影响范围」。周期性下单时长是否等于下单月数、选中后是等于还是大于等于，未确认，见 Q17。起止月份影响范围见 Q22。起始月份为空时按什么范围取数，见 Q23。当前查询只改条件展示，不改总览和清单数字，见 Q18。原先日、周、月、60/90/180 天、年和自定义日期范围已从看板去掉，旧范围重算问题见 Q15。', source: '业务所属月、下单月数', status: '待确认 Q17 / Q18 / Q22 / Q23' },
    { key: 'appBoard', group: '总览指标', name: 'APP 看板入口', formula: 'APP 看板按现有内部员工 APP 手机壳展示 PC 客户经营总览内容。当前 OMS 快照和功能地图未见该菜单，入口、角色可见性和数据范围未确认，见 Q16。', source: '当前 OMS 菜单快照、APP 原型', status: '待确认 Q16' },
    { key: 'churnList', group: '流失客户清单', name: '流失客户清单入选', formula: '取客户管理对应的字段。其中，开户时间和末单日是需要在客户管理新增的字段。入选按末次下单距当前月份最后一天 ≥180 天。当前仍展示底表全量 2,374 家，按 2026 年应收降序，未按本起算点重算。当前月份取哪一天见 Q21。', source: '客户管理', status: '按客户管理取值；F90；数字未重算' },
    { key: 'idleDays', group: '流失客户清单', name: '未下单天数', formula: '当前月份最后一天 − 末单日。末单日取客户管理新增字段。流失起算点按当前月份最后一天。当前流失清单仍展示底表原值，最小值为 180，未重算。当前月份取哪一天见 Q21。', source: '客户管理末单日、当前月份最后一天', status: 'F90 已定；数字未重算；Q21' },
    { key: 'billCount', group: '流失客户清单', name: '账单数', formula: '到期账单数。按锁账时间计：同一个客户同一天锁账的账单计为 1 个账单。不是运单数，也不是请款单数。当前清单仍展示底表原值，未按本口径重算。', source: '锁账时间、客户、账单', status: '财务已确认计数规则；清单数字未重算' },
    { key: 'orderMonths', group: '清单字段', name: '下单月数', formula: '客户在 2026 年有下单的月份数。周期性入名录要求 ≥9；一次即走要求 = 1。月份按业务所属月。', source: '业务所属月', status: '底表采用' },
    { key: 'lastMonth', group: '流失客户清单', name: '末单月', formula: '末单日所属的业务月份。末单日取客户管理新增字段。', source: '客户管理末单日', status: '按客户管理取值' },
    { key: 'periodicList', group: '周期性下单名录', name: '周期性下单名录入选', formula: '取客户管理对应的字段。其中，开户时间和末单日是需要在客户管理新增的字段。入选仍按 2026 年下单月数 ≥9 个月，共 1,302 家，应收 94,589 万，占全年 61.2%。', source: '客户管理', status: '按客户管理取值' },
    { key: 'orderTimes', group: '周期性下单名录', name: '下单次数', formula: '底表列「下单次数」。口径说明未单列是按运单还是按下单日去重，当前按底表原值展示。', source: '下单次数', status: '底表原值，计数规则未单列' },
    { key: 'coverMonths', group: '周期性下单名录', name: '覆盖月份', formula: '该客户 2026 年有下单的业务所属月列表。', source: '业务所属月', status: '底表采用' },
    { key: 'avgGap', group: '周期性下单名录', name: '平均间隔(天)', formula: '底表列「平均间隔(天)」。间隔基数见 Q11，进位规则见 F31。当前展示底表原值。', source: '平均间隔(天)', status: '底表原值；Q11 / F31' },
    { key: 'gapCv', group: '周期性下单名录', name: '间隔CV', formula: '相邻下单间隔的变异系数。配置页已去掉间隔 CV。去掉后是否仍按 CV 判定规律，见 Q25。', source: '间隔CV', status: '配置页已去掉；Q25' },
    { key: 'ptype', group: '周期性下单名录', name: '周期类型', formula: '配置页按间隔天数维护：日频 ≤3 天，周频 4–9，双周 10–16，月频 25–35，双月 45–70。名录现用日频、高频但不规律、月度连续(不规律)、周频、月频。未覆盖天数和旧类型如何归类见 Q24。当前名录仍展示底表原值，未按配置重算。', source: '周期类型', status: 'F108 已定天数阈值；Q24' },
    { key: 'periodStatus', group: '周期性下单名录', name: '周期状态', formula: '名录状态值为「正常」或「中断预警」。超 1.5 倍间隔无单标「中断预警」。', source: '状态', status: 'F108 已定' },
    { key: 'newList', group: '新客存活', name: '新客存活入选', formula: '取客户管理对应的字段。其中，开户时间和末单日是需要在客户管理新增的字段。入选仍按 2026 年新开户并下单，共 3,430 家。', source: '客户管理', status: '按客户管理取值' },
    { key: 'surviveDays', group: '新客存活', name: '存活天数', formula: '底表列「存活天数」。样例与末单日减开户日一致，但口径说明未单列公式，待确认。开户时间、末单日取客户管理新增字段。', source: '客户管理开户时间、末单日', status: '待确认，底表未单列公式' },
    { key: 'newStatus', group: '新客存活', name: '新客状态', formula: '按统一末单日规则分为活跃、沉默、流失。未下单天数按当前月份最后一天减末单日。末单日取客户管理新增字段。当前仍展示底表原状态，未重算。', source: '客户管理末单日、当前月份最后一天', status: 'F90 已定；数字未重算；Q21' },
    { key: 'onceFlag', group: '新客存活', name: '是否一次性', formula: '下单月数 = 1 为「是」，否则为「否」。', source: '下单月数', status: '底表采用' },
    { key: 'firstMonth', group: '新客存活', name: '首单月', formula: '该新客 2026 年首次下单所属的业务月份。', source: '首单月', status: '底表采用' },
    { key: 'deptField', group: '清单字段', name: '部门', formula: '取客户管理对应的字段。其中，开户时间和末单日是需要在客户管理新增的字段。部门客户数、流失率按该部门 2026 年有下单客户计算。', source: '客户管理', status: '按客户管理取值' },
    { key: 'owner', group: '清单字段', name: '业务员', formula: '取客户管理对应的字段。其中，开户时间和末单日是需要在客户管理新增的字段。业务员整体流失率缺少客户资料全量分母，当前不能计算，见 Q07。', source: '客户管理', status: '按客户管理取值；Q07 待确认' },
    { key: 'grade', group: '清单字段', name: '客户等级', formula: '取客户管理对应的字段。其中，开户时间和末单日是需要在客户管理新增的字段。流失构成只汇总流失清单，不是全量客户的等级流失率，见 Q07。', source: '客户管理', status: '按客户管理取值；Q07 待确认' },
    { key: 'term', group: '清单字段', name: '系统账期', formula: '取客户管理对应的字段。其中，开户时间和末单日是需要在客户管理新增的字段。流失构成只汇总流失清单，不是全量客户的账期流失率，见 Q07。', source: '客户管理', status: '按客户管理取值；Q07 待确认' }
  ];

  const byKey = {};
  const byName = {};
  items.forEach((item) => {
    byKey[item.key] = item;
    byName[item.name] = item;
  });

  const nameAlias = {
    '档案客户数': 'profileCount',
    '有下单客户': 'orderedCount',
    '新客': 'newCount',
    '一次即走': 'onceCount',
    '月度下单客户数明细': 'monthCount',
    '部门客户数': 'deptCount',
    '部门流失率': 'deptRate',
    '部门流失应收': 'deptChurnAmt',
    '部门中断预警数': 'deptWarn',
    '部门经营明细': 'deptDetail',
    '应收分档构成': 'tierCompose',
    '周期性客户结构': 'cycleStruct',
    '新客首单月流失率': 'cohortRate',
    '流失客户构成': 'churnMix',
    '总览维度口径': 'dimRule',
    '维度切片口径': 'dimRule',
    '客户状态结构': 'statusStruct',
    '一次性下单新客': 'onceCount',
    '周期中断预警': 'warnCount',
    '档案客户': 'profileCount',
    '客户': 'match',
    '客户代码': 'match',
    '等级': 'grade',
    '账期': 'term',
    '负责人': 'owner'
  };

  const tables = {
    tier: {
      '该档全部客户': 'tierAll',
      '其中未流失': 'tierKeep',
      '其中流失': 'tierLost',
      '流失率': 'tierRate',
      '该档全部客户应收(万)': 'tierAmt',
      '其中未流失客户应收(万)': 'tierKeepAmt',
      '其中流失客户应收(万)': 'tierLostAmt',
      '流失应收占该档': 'tierLostShare'
    },
    dept: {
      '客户数': 'deptCount',
      '流失数': 'deptChurnCount',
      '流失率': 'deptRate',
      '沉默数': 'deptSilent',
      '沉默率': 'deptSilentRate',
      '2026应收(万)': 'deptAmt',
      '流失客户应收(万)': 'deptChurnAmt',
      '流失金额占比': 'deptAmtShare',
      '流失应收': 'deptChurnAmt',
      '中断预警': 'deptWarn'
    },
    month: {
      '下单客户数': 'monthCount',
      '环比': 'monthMom'
    },
    cycle: {
      '家数': 'cycleCount',
      '应收(万)': 'cycleAmt',
      '占全年应收': 'cycleShare',
      '中断预警数': 'cycleWarn'
    },
    cohort: {
      '新客数': 'cohortCount',
      '活跃': 'newStatus',
      '沉默': 'newStatus',
      '流失': 'newStatus',
      '流失率': 'cohortRate',
      '一次即走': 'onceCount',
      '应收(万)': 'amount'
    },
    churn: {
      '客户': 'match',
      '客户代码': 'match',
      '部门': 'deptField',
      '业务员': 'owner',
      '客户等级': 'grade',
      '系统账期': 'term',
      '开户时间': 'openDate',
      '末单日': 'lastOrder',
      '未下单天数': 'idleDays',
      '2026应收(万)': 'amount',
      '账单数': 'billCount',
      '下单月数': 'orderMonths',
      '末单月': 'lastMonth',
      '可挽回等级': 'recover'
    },
    periodic: {
      '客户': 'match',
      '客户代码': 'match',
      '部门': 'deptField',
      '业务员': 'owner',
      '等级': 'grade',
      '账期': 'term',
      '下单月数': 'orderMonths',
      '下单次数': 'orderTimes',
      '覆盖月份': 'coverMonths',
      '平均间隔(天)': 'avgGap',
      '周期类型': 'ptype',
      '月均应收(万)': 'avgAmt',
      '2026应收(万)': 'amount',
      '末单日': 'lastOrder',
      '预计下次下单': 'nextOrder',
      '状态': 'periodStatus'
    },
    newlist: {
      '客户': 'match',
      '客户代码': 'match',
      '部门': 'deptField',
      '业务员': 'owner',
      '开户日': 'openDate',
      '首单月': 'firstMonth',
      '末单日': 'lastOrder',
      '存活天数': 'surviveDays',
      '下单月数': 'orderMonths',
      '2026应收(万)': 'amount',
      '状态': 'newStatus',
      '是否一次性': 'onceFlag'
    }
  };

  function itemOf(keyOrName) {
    return byKey[keyOrName] || byName[keyOrName] || byKey[nameAlias[keyOrName]] || null;
  }

  function formulaText(item) {
    return item.formula + ' 【' + item.status + '】';
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  function buttonHtml(item) {
    return '<button class="formula-button" type="button" data-fk="' + item.key + '" data-name="' + esc(item.name) + '" data-formula="' + esc(formulaText(item)) + '">?</button>';
  }

  function applyButton(button) {
    const item = itemOf(button.dataset.fk) || itemOf(button.dataset.name);
    if (!item) return;
    button.dataset.fk = item.key;
    button.dataset.name = item.name;
    button.dataset.formula = formulaText(item);
  }

  function headerLabel(th) {
    return Array.from(th.childNodes).filter((node) => node.nodeType === 3).map((node) => node.textContent).join('').trim() || th.textContent.replace('?', '').trim();
  }

  function mount(root) {
    if (!root) return;
    root.querySelectorAll('.formula-button').forEach(applyButton);
    root.querySelectorAll('[data-formula-key]').forEach((node) => {
      if (node.querySelector('.formula-button')) return;
      const item = itemOf(node.getAttribute('data-formula-key'));
      if (!item) return;
      node.insertAdjacentHTML('beforeend', ' ' + buttonHtml(item));
    });
    Object.keys(tables).forEach((tableKey) => {
      root.querySelectorAll('[data-formula-table="' + tableKey + '"] thead th').forEach((th) => {
        if (th.querySelector('.formula-button')) return;
        const item = itemOf(tables[tableKey][headerLabel(th)]);
        if (!item) return;
        th.insertAdjacentHTML('beforeend', ' ' + buttonHtml(item));
      });
    });
    const body = root.querySelector('#definitions-body');
    if (body) {
      body.innerHTML = items.map((item) => '<tr><td>' + esc(item.group) + '</td><td>' + esc(item.name) + ' ' + buttonHtml(item) + '</td><td>' + esc(item.formula) + '</td><td>' + esc(item.source) + '</td><td>' + esc(item.status) + '</td></tr>').join('');
    }
  }

  const rollDefault = '2026-11';
  function rollRange(value) {
    const parts = String(value).split('-').map(Number);
    const end = parts[0] * 12 + parts[1] - 1;
    const start = end - 11;
    return { sy: Math.floor(start / 12), sm: start % 12 + 1, ey: parts[0], em: parts[1] };
  }
  function rollText(value) {
    const r = rollRange(value);
    return r.sy + ' 年 ' + r.sm + ' 月至 ' + r.ey + ' 年 ' + r.em + ' 月';
  }
  function fillRoll(select) {
    const opts = [];
    for (let m = 12; m >= 1; m -= 1) {
      const v = '2026-' + String(m).padStart(2, '0');
      opts.push('<option value="' + v + '"' + (v === rollDefault ? ' selected' : '') + '>2026 年 ' + m + ' 月</option>');
    }
    select.innerHTML = opts.join('');
  }

  return { items: items, itemOf: itemOf, mount: mount, buttonHtml: buttonHtml, rollDefault: rollDefault, rollRange: rollRange, rollText: rollText, fillRoll: fillRoll };
})();
