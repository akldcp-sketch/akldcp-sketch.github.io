/* 博客文章数据源：所有页面共享，新增文章只需在这里加一条 */
window.POSTS_DATA = [
  {
    file: "2027-01-02-backup-supplier-switching-latency-ldc",
    en: { title: "A Backup Supplier Is Not Safety Stock: Switching Latency kappa 0.67 Is Already Over the Line, and the Penalty Only Covers 11.46%", summary: "Two phrases do the most damage in supply talks: we have a backup supplier, and the contract carries a penalty. With a 30-day main lead time, a 20-day switching latency and five days of stock, the result is 15 hard stockout days, a 3,000-unit gap and 66,000 USD of lost gross profit; adding 9,240 USD of ranking-recovery loss and 29,500 USD of switching cost gives 104,740 USD. A penalty capped at 10 percent of a 120,000 USD batch, i.e. 12,000 USD, yields a loss-difference coverage of only 11.46 percent, and closing it at 0.8 needs an 83,792 USD cap, or 0.70 times goods value. Switching latency divided by main lead time gives kappa: a local quick-response plant runs 0.400, a domestic standby on air freight 0.667, a nearby plant on ocean freight 1.333, and only a ready-stock trader and a second production line at five days arrive before stock runs out. Carrying fifteen days of safety stock costs 2,425 USD a month and breaks even at a 2.3153 percent monthly stockout probability, 24.50 percent annualised; across daily volumes from 50 to 800 the threshold only moves between 2.00 and 2.41 percent, so small volume is no excuse. Of three options, no stock and safety stock cross at 4.0417 percent, while routine standby purchasing costs a flat 48,000 USD a month and only wins at a 5 percent probability if the premium is at most 0.777 USD a unit. Seven tables and a zero-dependency script.", tag: "Business Operating" },
    title: "备用供应商不等于安全库存：切换时滞 κ 0.67 已越线，违约金只赔 11.46%",
    date: "2027-01-02",
    tag: "商业操盘",
    summary: "断供讨论里两句话最误事：有备用供应商、合同写了违约金。主交期 30 天、备用方案切换时滞 20 天、在手库存 5 天，硬断货 15 天、缺口 3000 件、直接毛利损失 66000 美元，加排名恢复期隐性损失 9240 美元与切换成本 29500 美元，总损失 104740 美元；合同赔偿上限取单批货款 120000 美元的 10%，即 12000 美元，赔偿缺口系数 LDC 只有 11.46%，要闭合到 0.8 需赔偿上限 83792 美元、等于货款 0.70 倍。切换临界比 κ 等于 SL 除以主交期，五种备用方案里本地快反 0.400、国内空运 0.667、邻近海运 1.333，只有 SL 5 天的现货贸易商与原厂二线车间能在库存耗尽前到货。备 15 天安全库存的持有成本 2425 美元每月，临界月断货概率 2.3153%、折年 24.50%；日销 50 件到 800 件，临界概率只在 2.00% 到 2.41% 之间波动，量小不是不备的理由。三方案对比：无库存与安全库存在 4.0417% 打平，常态化备用采购月溢价 48000 美元，要在 p=5% 下打赢安全库存，单件溢价必须不超过 0.777 美元。附七张表与零依赖脚本。"
  },
    {
    file: "2026-12-30-acos-marginal-fuse-roas-breakeven",
    en: { title: "Do Not Sign Off on Ad Spend by Blended ACoS: the Marginal Fuse Is ROAS 2.38, and Tier 4 Loses Even With Zero Overlap", summary: "A blended ACoS of 26.55% hides a losing tier. At a 68 USD AOV and 42% contribution margin the break-even marginal ROAS is 1/0.42 = 2.381 (marginal ACoS 42%). Across eight 100-USD budget tiers, reported incremental ROAS runs from 4.60 down to 1.01 with attribution overlap from 10% to 48%: the reported net peaks at 300 USD with 174.60, the true net peaks at 200 USD with 105.12, and tier 3 earns 2.38 USD less per day than tier 2. Tier 3 tolerates a 20.10% overlap while the measured figure is 22%, 1.90 points over the line; from tier 4 on the tolerated overlap turns negative, so it loses even at zero overlap. Pushed to 800 USD the reported net is still +5.56 while the true net is -187.46: 193.02 USD a day, 70453.61 USD a year. Margin from 25% to 55% moves the fuse from tier 2 to tier 4, a 10pp overlap error moves the budget by one tier, a holdout needs 614,298 impressions per arm to detect a 3% lift (an 8-week window only resolves 6.72%), and the continuous equal-margin point of 288.6 USD is worth just 8.24 USD a day. Seven tables and a zero-dependency script." },
    title: "广告投放别按整体 ACoS 拍板：边际熔断 ROAS 2.38，第 4 档零重叠也亏",
    date: "2026-12-30",
    tag: "商业操盘",
    summary: "整体 ACoS 26.55% 掩盖了单档亏损。客单 68 美元、可支配边际贡献率 42%，边际打平 ROAS 是 1/0.42=2.381、临界 ACoS 42%；八档日预算（每档加 100 美元）上报增量 ROAS 4.60 到 1.01，归因重叠 10% 到 48%，上报口径净贡献在 300 美元见顶 174.60，真实口径只有 200 美元见顶 105.12，300 档比 200 档每天少赚 2.38 美元。临界重叠率第 3 档 20.10% 而实测 22%，越线 1.90 个百分点；第 4 档起临界重叠率为负，零重叠也亏。推到 800 美元上报还余 +5.56，真实 −187.46，差 193.02 美元/天、一年 70453.61 美元。毛利率 25% 到 55% 把熔断档从第 2 档挪到第 4 档；重叠率整体错 10pp 只挪一档；holdout 每组 614298 曝光才能检出 3% 增量，8 周窗口只够测 6.72%；连续等边际点 288.6 美元只值 8.24 美元/天。附七张表与零依赖脚本。"
    },
    {
    file: "2026-12-28-prompt-cache-hit-rate-breakeven-gate",
    en: { title: "Do Not Sign Off on Prompt Caching by Hit Rate: the Break-Even Is 21.74%, and Any Skill Pack Under 154 Calls a Day Just Pays the Write Premium", summary: "Prompt caching breaks even at a 21.74% hit rate: over a 10-hour day any skill pack under 154 calls just pays the write premium. A 5-minute TTL on all 20 packs saves only 36.80%, a wrong TTL in the mid band costs 19.755 CNY a day, and one date variable drops the hit rate to zero, 25% dearer than no caching." },
    title: "提示词缓存别按命中率拍板：临界命中率 21.74%，单包日请求不到 154 次全是白付写入溢价",
    date: "2026-12-28",
    tag: "AI 技能包",
    summary: "提示词缓存的临界命中率是 21.74%：10 小时工时下单包日请求不到 154 次就是白付写入溢价。20 个包全上 5 分钟 TTL 只省 36.80%，中频段选错 TTL 每天多付 19.755 元，给长尾误开缓存只多付 0.934 元；一个日期变量就能把命中率打到 0，比不缓存还贵 25%。附六张表与零依赖脚本。"
    },
    {
    file: "2026-12-26-recall-coupon-face-value-layer-gate",
    en: { title: "Do Not Set a Win-Back Coupon Face Value From the Pooled Curve: a 222k Pooled Gain Becomes a 26k Loss Once You Split the Pool Into Four Layers", summary: "Do not pick a win-back coupon face value off the pooled curve. On a 60,000-customer dormant pool at 268 CNY AOV, 42% margin and 8.6% natural repurchase, the break-even lift is (natural repurchase x face value + touch cost) over (gross margin - face value): 0.88pp for 10 CNY, 8.01pp for 54 CNY and 68.83pp for 100 CNY, with no solution as the face value nears 112.56 CNY. The pooled curve peaks at 53.5 CNY for 222,014.9 CNY, yet 8.6pp of the 22.73% post-coupon repurchase is deadweight, 276,060 CNY or 37.8% of coupon cost. Split into four layers (12,000 / 9,000 / 15,000 / 24,000 at 21.4% / 6.2% / 18.1% / 3.1%) the same 54 CNY coupon returns -7.70, +7.26, -6.31 and +3.99 CNY per customer for -26,079.5 CNY weighted, and only mailing L2 and L4 at 56.5 CNY yields 161,505.4 CNY. A 299 CNY minimum spend lifts it to 240,813.8 CNY, and margin 30.2% with natural repurchase 15.9% are hard veto lines. Six tables and a zero-dependency script." },
    title: "老客召回券别按汇总曲线拍面额：全池算赚 22.2 万，按四层人群落地亏 2.6 万",
    date: "2026-12-26",
    tag: "商业操盘",
    summary: "召回券别在全池曲线上取面额。60000 人沉默池、客单 268 元、毛利 42%、自然复购 8.6%，临界增量率等于（自然复购×面额+触达）除以（单均毛利−面额）：10 元券要 0.88pp、54 元券要 8.01pp、100 元券要 68.83pp，面额逼近 112.56 元即无解。汇总曲线最优 53.5 元、池净 22.2 万元，但券后 22.73% 复购里 8.6pp 是白拿，deadweight 27.6 万元占券成本 37.8%。切成四层（12000/9000/15000/24000，自然复购 21.4%/6.2%/18.1%/3.1%）后，同一张 54 元券人均分别为 -7.70、+7.26、-6.31、+3.99 元，加权池净 -26079.5 元；只发 L2/L4 两层、面额 56.5 元才 161505.4 元。门槛满 299 抬到 240813.8 元，毛利 30.2% 与自然复购 15.9% 是两条否决线。附六张表与零依赖脚本。"
    },
    {
    file: "2026-12-24-skill-pack-confidence-gate-review-capacity",
    en: { title: "Do Not Set an AI Skill Pack Confidence Cutoff at 0.8: Cap the Review Seats and Holding 0.85 Adds 371 More Wrong Auto-Releases", summary: "Do not set the confidence cutoff at 0.8. On a 24,000-row labelled set the ten-bin ECE is 0.0431 and the 0.80-0.90 bin carries a 6.2% true error rate, right on the 6.09% line set by 2.80 CNY per review over 46.00 CNY per wrong release; unconstrained the optimum is 0.85 with 199.1 reviews a day and 1,202.7 CNY per thousand rows. Cap seats at 160 a day and the optimum drops to 0.80, while holding 0.85 overflows 39.1 rows daily, pushing wrong releases from 264 to 635 and adding 12,231 CNY, at which point the cutoff-error relation stops being monotone. Pricing errors from 18 to 110 CNY moves the cutoff from 0.74 to 0.92, and over-confidence from 1.0 to 3.0 moves it from 0.77 to 0.88. Six tables and a zero-dependency script." },
    title: "AI 技能包置信度门限别拍 0.8：复核容量一卡，守 0.85 反而多错 371 单",
    date: "2026-12-24",
    tag: "AI 技能包",
    summary: "置信度门限别拍 0.8。24000 单标注集十箱校准 ECE 0.0431，自报 0.80-0.90 箱真实错误率 6.2%，正好压在 2.80 元复核除 46.00 元错单等于 6.09% 的临界线上，无约束最优门限 0.85、日复核 199.1 单、每千单 1202.7 元。复核容量卡到 160 单每日，最优门限降到 0.80；硬守 0.85 则 39.1 单溢出被迫放行，错放行从 264 涨到 635 单、多付 12231 元，门限与错误率的关系不再单调。错单成本 18 到 110 元把门限从 0.74 推到 0.92，过度自信系数 1.0 到 3.0 从 0.77 推到 0.88。附六张表与零依赖脚本。"
    },
    {
    file: "2026-12-22-rag-chunk-length-recall-cost-gate",
    en: { title: "Stop Guessing RAG Chunk Size: 300 Characters Wins Under Two Gates, and a 0.85 Recall Bar Hits a Wall", summary: "Chunk size is not a matter of feel. Fifty-two articles from this site split into 354 H2 queries, scored with single-pass BM25 across 15 sizes: 60-character chunks reach only 67.23% recall, while 2,500-character chunks carry 51.24% cross-section pollution. With two gates, recall at or above 0.80 and pollution at or below 30%, the optimum is 300 characters at 1,851.4 characters per hit; raise the bar to 0.85 and no size clears both gates. Five tables and a zero-dependency script." },
    title: "RAG 分块别靠手感拍：双门限下最优 300 字，召回到 0.85 就直接撞墙",
    date: "2026-12-22",
    tag: "AI 技能包",
    summary: "分块长度别凭手感。本站 52 篇文章切成 354 个 H2 查询，BM25 单路召回扫 15 档：60 字块召回率 67.23% 但块数 3631，300 字块 81.02%、每次命中成本 1851.4 字符，2500 字块召回 87.35% 而跨节污染率 51.24%。加召回 0.80 与污染 30% 双门限后最优 300 字；召回抬到 0.85，1500 字以上才过召回线但污染超 40%，交集为空，该换机制而不是继续调块长。三档边际换手率 101.9→729.0→3983.7 字符每召回百分点，重叠滑窗 16 组里 8 组召回反降。附五张表与零依赖脚本。"
  },
{
    file: "2026-12-20-clearance-discount-threshold-capacity-gate",
    en: { title: "Do Not Hold 70% on Dead Stock: The Clearance Discount Threshold Is 36.96%, and Cutting to 35.5% to Clear Everything Recovers 2,273.9 USD Less", summary: "1,800 aged units sit in an overseas warehouse with 23.90 USD of paper margin. Discounted against a 45% next-season price, each unit is worth -9.27 USD today. The three clearance thresholds are 39.26%, 36.96% and 29.64%; pricing 45 days by absorption capacity puts the optimum at 49.50%, and cutting to 35.48% to clear everything recovers 2,273.9 USD less. Single-unit formula, four tables and a zero-dependency script included." },
    title: "滞销清仓别守 7 折：折扣临界点 36.96%，压到 3.55 折全清反而少回收 2273.9 美元",
    date: "2026-12-20",
    tag: "商业操盘",
    summary: "1800 件滞销压在海外仓，账面毛利 23.90 美元。按下一季 45% 成交价、每件每月 0.60 美元仓储、8% 年化资金成本与 25% 尾部概率折现，持有单件现值 -9.2694 美元，含尾部 -12.5695 美元，整批 -22625.1 美元。三层清仓折扣临界点 39.26%／36.96%／29.64%；45 天窗口按折扣弹性 K=2.5 的承接量定价，最优 49.50%，压到 3.55 折全清反而少回收 2273.9 美元。附四张表与零依赖脚本。"
  },
  {
    file: "2026-12-18-price-follow-gate-optimal-follow-price",
    en: { title: "Do Not Follow a Rival Price Cut All the Way: The Optimal Follow Price Is 183.39 Yuan, and Matching 179 Yuan Gives Up 444.6 Yuan a Month", summary: "A rival cuts from 199 to 179 yuan. Follow all the way or only halfway? With a 122.025 yuan variable cost, a 0.40 at-parity share and a 1.8 share elasticity, the price-follow gate lands at 183.39 yuan: 36,594.6 yuan of monthly contribution, 444.6 more than matching 179 and 5,620 more than not following, while overshooting to 169 adds only 843.5. Includes three floors, the spiral fixed point, a stock veto line and a script.", tag: "Business Operations" },
    title: "竞品降价别跟到底：最优跟价点 183.39 元，跟到 179 元每月少赚 444.6 元",
    date: "2026-12-18",
    tag: "商业操盘",
    summary: "竞品从 199 元压到 179 元，跟到底还是只跟一半？按 122.025 元变动成本、0.40 同价份额与 1.8 的份额弹性推跟价闸门：最优跟价点 183.39 元，月贡献 36594.6 元，比跟到 179 元多 444.6 元，比不跟价多 5620 元。附三条红线、螺旋固定点与复现脚本。"
  },
  {
    file: "2026-12-16-cs-seat-erlang-c-abandon-gate",
    en: { title: "Do Not Size a Support Rota by Calls per Seat: 16 Seats Is the Gate, and 12 Seats Burns 154,249 Yuan a Year", summary: "Rota sizing is not 540 calls divided by 45 calls a seat. With a three-hour peak of 540 calls at 240 seconds each the Erlang load is 12: twelve seats abandon 74.8 calls (13.8%), answer 70.0% within 20 seconds and cost 2,176.7 yuan a shift, while sixteen abandon 15.9 (3.0%), answer 93.0% and cost 1,754.1. The marginal gate is 96 divided by 13.71, or 7.00 abandoned calls per added seat; moving from 16 to 17 removes only 6.6, so the rota stops at 16 and the two paths differ by 154,249 yuan a year. Fourteen seats clears 80/20 at 84.3% yet costs 96.2 yuan more than sixteen. Handling time from 240 to 330 seconds pushes the optimum from 16 to 21; a wage from 32 to 48 yuan pulls it from 16 to 15. Eleven-step scan, four sensitivity runs and a zero-dependency script included." },
    title: "客服排班别按人均接待量倒推：16 个坐席才过线，12 个坐席一年白烧 154249 元",
    date: "2026-12-16",
    tag: "商业操盘",
    summary: "客服排班不能拿 540 通除以人均 45 通倒推出 12 个坐席。3 小时 540 通、单通 240 秒，Erlang 负载 12：12 坐席放弃 74.8 通（13.8%）、20 秒接通率 70.0%、每段成本 2176.7 元；16 坐席放弃 15.9 通（3.0%）、接通率 93.0%、1754.1 元。边际门槛是一座坐席须减 96 除以 13.71 等于 7.00 通放弃才划算，16 到 17 只减 6.6 通，所以停在 16；两档年化差 154249 元。14 坐席虽过 80/20（84.3%）却比 16 坐席贵 96.2 元。服务时长 240 到 330 秒，最优坐席 16 到 21；时薪 32 到 48 元，最优 16 到 15。附十一档扫描、四组敏感度与零依赖脚本。"
  },
  {
    file: "2026-12-14-shared-inventory-pool-oversell-threshold",
    en: { title: "Do Not Open the Shared Stock Pool to 100%: A 30% Sharing Ratio Wins, and Full Sharing Costs 109.1 Yuan More per Cycle", summary: "A shared stock pool is not addition. With 581 units of weekly demand across three stores, 136 units of combined standard deviation and a 0.18 correlation, pooling compresses total sigma to only 93.57 (kappa 0.6880), saving 54.4 units worth 146.9 yuan of holding cost per week. Raising the sharing ratio inflates the storefront limit to physical stock times one plus sr: at 30%, 739.0 units of stock back 960.7 units of promise, stockouts fall to 0.235 and oversell rises to 3.004, costing 174.2 yuan against 12.2 yuan of stockout. An eleven-step scan puts the optimum at a 30% sharing ratio and 2,181.7 yuan per cycle, 226.9 cheaper than independent stocking and 11,796.5 annualized, while full sharing pays 109.1 yuan more every cycle. Correlation from 0 to 0.55 pushes the optimum from 55% down to 20%; unit oversell cost from 35 to 140 yuan pushes it from 50% down to 10%. Phasing checklist and zero-dependency script included." },
    title: "多店共享库存别把池子开到 100%：最优共享比例 30%，开到 100% 每周期多付 109.1 元",
    date: "2026-12-14",
    tag: "商业操盘",
    summary: "共享库存不是把库存加起来。三店周需求均值 581 件、标准差合计 136 件、相关系数 0.18，池化后总量标准差只压到 93.57 件（kappa 0.6880），省 54.4 件仅值 146.9 元每周持有成本。共享比例一抬高，前台可售上限被放大到物理库存的 1 加 sr 倍：30% 时 739.0 件物理库存对着 960.7 件承诺，缺货降到 0.235 件，过售升到 3.004 件，过售成本 174.2 元高于缺货的 12.2 元。十一档扫描给出最优共享比例 30%、周期总成本 2181.7 元，比各店独立省 226.9 元、年化 11796.5 元，开到 100% 反多付 109.1 元。相关系数从 0 到 0.55，最优比例从 55% 压到 20%；单件过售成本从 35 到 140 元，最优比例从 50% 压到 10%。附灰度清单与零依赖脚本。"
  },
  {
    file: "2026-12-12-attribution-window-maturity-correction",
    en: { title: "Do Not Stretch the Ad Attribution Window: A 7-Day Report Turns a 2.10 Incremental ROAS into 3.18, and 14 Days Beats 28 by 1,508.8 Yuan", summary: "An attribution window is the denominator of ROAS. On 128,400 yuan of monthly spend the 1-day report reads 1.4984, the 7-day 3.1842, the 14-day 3.5213 and the 28-day 3.6712, while a geo holdout puts true incremental ROAS at 2.10, making 28 days 74.8% inflated; 42.8% of the extra long-tail GMV claimed between 7 and 28 days is not incremental at all. A short window kills slow converters, with a 0.2118 buffer at 7 days burying 4.76 of 45 monthly variants worth 1,872.1 yuan each, while a longer window pays 4,184.8 yuan of delayed cutoff every 7 days. Net of both, 14 days earns 1,508.8 yuan and 28 days loses 4,665.9. Maturity factors and a zero-dependency script included." },
    title: "广告归因窗口别随手拉长：7 天口径把 2.10 的增量 ROAS 报成 3.18，14 天比 28 天多赚 1508.8 元",
    date: "2026-12-12",
    tag: "商业操盘",
    summary: "广告归因窗口是 ROAS 的分母。同一笔 128400 元月花费，1 天口径 1.4984、7 天 3.1842、14 天 3.5213、28 天 3.6712，而 geo holdout 测出的真实增量 iROAS 只有 2.10，28 天虚高 74.8%，其中 7 到 28 天新增的长尾 GMV 有 42.8% 不是增量。短窗口反向误杀慢转化素材，7 天缓冲带 0.2118、按 45 个变体折算每月错关 4.76 个，每个值 1872.1 元；拉长窗口又要付止损滞后 4184.8 元每 7 天。净算下来 14 天窗口净赚 1508.8 元、28 天倒亏 4665.9 元。附成熟因子与零依赖脚本。"
  },
  {
    file: "2026-12-10-skill-pack-fallback-chain-epc-p95",
    en: { title: "Do Not Rank AI Skill-Pack Fallback Chains by Unit Price: A 0.0071-Yuan Chain Loses to a 0.1845-Yuan Rescue Gate", summary: "Do not rank an AI skill-pack fallback chain by unit price. Four routes run 0.004 to 0.060 yuan a task, but effective pass costs land between 0.006313 and 0.064151, a 15-fold list-price gap that shrinks to 10.16 times in real terms. The ordering rule is price over survival rate, not price. The cheapest three-hop chain reaches 0.007135 yuan with a P95 of 14.7 seconds and a 1.33% chain failure rate; bill a 12-yuan manual rescue and its total becomes 0.1665 yuan, losing to SiliconFlow to agnes to moonshot at 0.0405, a 1,511.82-yuan gap across 12,000 monthly tasks. The two chains break even at 0.1845 yuan, and real rescue is 65 times that. A four-hop chain reaches 0.0215 yuan but stretches P99 to 22.1 seconds. Zero-dependency script included." },
    title: "AI 技能包降级链别按单价排序：0.0071 元的链被 0.1845 元兜底门槛推翻",
    date: "2026-12-10",
    tag: "AI 技能包",
    summary: "AI 技能包降级链别按单价排序。四条路由单价 0.004 到 0.060 元，算上超时与返工的有效通过成本 0.006313 到 0.064151 元，标价差 15 倍而真实只差 10.16 倍。链序准则不是单价而是单价除以存活率。成本最优三级链 0.007135 元、P95 14.7 秒、整链失败 1.33%；按每单 12 元计入兜底后总成本 0.1665 元，输给 0.0405 元的硅基→agnes→moonshot，月 12000 单差 1511.82 元。两链打平门槛 0.1845 元，兜底 12 元是它的 65 倍。四级链 0.0215 元但 P99 22.1 秒。附零依赖脚本。"
  },
  {
    file: "2026-12-08-bundle-cannibalization-threshold",
    en: { title: "Stop Reading Bundle Gross Margin: The 78.29% Cannibalization Ceiling and the 21.71% Increment Floor", summary: "Do not judge a bundle by bundle gross margin. Three items total 587 yuan at 278 of cost; a 15% markdown leaves 220.95 yuan of bundle margin, or 44.28%, but the cannibalized orders used to buy A plus B at 272 yuan, so every swap hands back 59.05. The net-contribution formula gives a 21.71% increment floor and a 78.29% cannibalization ceiling, rising to 43.29% at a 25% markdown. Across 412 orders the measured increment rate was 33.50% with a Wilson 95% lower bound of 29.11%, 13,207.40 yuan of net profit in 14 days and 32.06 yuan per order; a counter-example at a 22% markdown reached only 18% and lost 51.18 yuan an order. Forty-seven orders are enough to read the floor, and moving M0 from 250 to 309 lifts it from 14.82% to 31.08%. Zero-dependency script included." },
    title: "捆绑包别只算包毛利率：蚕食率上限 78.29% 与增量门槛 21.71%",
    date: "2026-12-08",
    tag: "商业操盘",
    summary: "捆绑包别只算包毛利率。三条单品合计 587 元、成本 278 元，让价 15% 后包毛利 220.95 元、毛利率 44.28%；但被蚕食订单原本买 A+B、毛利 272 元，每替换一单吐回 59.05 元。净贡献式解出增量门槛 21.71%、蚕食率上限 78.29%，让价 25% 时门槛 43.29%。412 单实测增量率 33.50%，Wilson 95% 下界 29.11% 仍过线，14 天净利 13207.40 元、每单 32.06 元；反面案例让价 22% 只做到 18%，每单亏 51.18 元。47 单即可判门槛，M0 从 250 到 309 元门槛从 14.82% 抬到 31.08%。附零依赖脚本。"
  },
  {
    file: "2026-12-06-preorder-critical-ratio-two-sided-loss-gate",
    en: { title: "Do Not Pad the Mean Forecast with a Safety Factor: The 0.7557 Critical Ratio Behind 9,108 Units", summary: "Do not pad a mean forecast with a safety factor: 15 yuan lost per over-ordered unit, 46.4 per stockout. A 0.7557 critical ratio gives 9,108 units and 257,164 yuan of expected profit - 8,356 more than the 8,000-unit mean, and 10,693 more than the 10,632 units of a 95% service level, which also ties up 65,519 yuan more cash. Zero-dependency script included." },
    title: "大促备货别在均值上加安全系数：临界比 0.7557 与 9108 件的两端损失账",
    date: "2026-12-06",
    tag: "商业操盘",
    summary: "大促备货别在均值上加安全系数。到仓 43 元、残值 28 元，超订一件亏 15 元；缺货一件亏 46.4 元。临界比 0.7557 给 9108 件，期望利润 257164 元，比均值 8000 件多 8356 元，比 95% 分位的 10632 件多 10693 元还少占 65519 元现金。附零依赖脚本。"
  },
  {
    file: "2026-12-04-skill-pack-unit-task-cost-and-volume-breakeven",
    en: { title: "Do Not Report Only Accuracy for an AI Skill Pack: A Unit Task Cost of 2.87 Yuan and a Monthly Break-Even of 48.08 Orders", summary: "Do not report only accuracy for an AI skill pack, report unit task cost: 12.60 yuan a task by hand against 2.8664 on the AI path, with 3.15% residual errors at 30% spot checks. Nine errors in 200 orders give a Wilson interval of 2.39% to 8.33%, or 2.20 to 4.07 yuan a task. 468 yuan of monthly upkeep pins the breakeven at 48.08 orders; 40 orders loses 78.66 yuan a month and never turns positive, while doubling rework costs 0.8474 yuan, 70 times the 0.006 yuan saved by halving the token price. The review threshold is a 43.33-yuan cost per error, not a guessed 30%. Zero-dependency script included." },
    title: "AI 技能包别只报准确率：单位任务成本 2.87 元与月单量回本拐点 48.08 单",
    date: "2026-12-04",
    tag: "AI 技能包",
    summary: "AI 技能包别只报准确率，要报单位任务成本。订单单据核对算例：人工一单 12.60 元，AI 路径 2.8664 元，30% 抽检下剩 3.15% 残余错误；200 单抽 9 个错，Wilson 区间 2.39% 到 8.33%，单位成本 2.20 到 4.07 元。月维护 468 元把回本拐点压在 48.08 单，40 单每月净亏 78.66 元、永不为正；返工率翻倍多花 0.8474 元，是 token 单价砍半省下的 0.006 元的 70 倍。复核门槛 43.33 元，不是拍 30%。附零依赖脚本。"
  },
  {
    file: "2026-12-02-skill-pack-mcnemar-paired-gate",
    en: { title: "Do Not Sign Off an AI Skill-Pack Rewrite by Overall Pass Rate: The Paired Discordant Cells and the McNemar Gate", summary: "Do not sign off an AI skill-pack rewrite by overall pass rate; count only the two discordant cells. A 300-item case: pass rate 84.0% to 87.0%, four cells 231 pass both / 18 fail both / 21 old-only / 30 new-only, a net difference of just 9 items. The exact two-sided binomial test over 51 discordant items gives p = 0.2624, not significant, while an uncorrected chi-square understates it at 0.2076. Significance needs 33 to 18; six rules shipped together push the Bonferroni gate to 70.6%, and making three points stand up needs 1,481 items. Zero-dependency script included." },
    title: "AI 技能包改版别用整体通过率验收：配对不一致格与 McNemar 判真门槛",
    date: "2026-12-02",
    tag: "AI 技能包",
    summary: "AI 技能包改版别用整体通过率验收，只算新旧两版判定不一致的两格。300 题算例：通过率 84.0% 升到 87.0%，四格 231 都过 / 18 都不过 / 21 旧过新不过 / 30 新过旧不过，净差只有 9 道；51 个不一致样本精确二项 p 值 0.2624，判不了显著，未校正卡方把 p 低估到 0.2076；判显著需 33 比 18，6 条规则齐发的 Bonferroni 门槛抬到 70.6%，想站住 3 个百分点得 1,481 题。附零依赖脚本。"
  },
  {
    file: "2026-11-30-supplier-cash-discount-funding-cost-gate",
    en: { title: "Do Not Price Early-Pay Discounts by the Discount Rate: The Equivalent Funding-Cost Gate", summary: "Early-pay discounts should not be judged by the discount rate but converted into an equivalent annual funding cost. Six suppliers, 73.90 million yuan of annual spend: 2/10 net 60 works out to 14.90%, terms range 12.41% to 29.71%, taking all of them nets 755,000 yuan against 7.597 million yuan of cash. With only 5 million available, ranking by net gain per yuan of cash keeps 553,800 yuan, ranking by spend keeps 504,500 - a 49,300-yuan gap. Zero-dependency script included." },
    title: "供应商早付折扣别按折扣率拍板：等效年化资金成本的取舍门槛",
    date: "2026-11-30",
    tag: "商业操盘",
    summary: "供应商早付折扣不该按折扣率拍板，要换算成等效年化资金成本。六家供应商、年采购 7,390 万元算例：2/10 net 60 折成 14.90%，条款横跨 12.41% 到 29.71%；全额吃下年净收益 75.5 万元、占用现金 759.8 万元，现金只有 500 万元时按每元现金净收益排队留 55.38 万元，按采购额排队只留 50.45 万元。附零依赖脚本。"
  },
  {
    file: "2026-11-28-return-rate-net-profit-gate",
    en: { title: "Stop Capping Returns at an Industry Average: The Reverse-Cost and Salvage Gate", summary: "Return-rate caps borrowed from industry averages are guesses. This piece derives the cap from reverse cost and salvage value: six SKUs, 36.35 million yuan of annual GMV, 62.37 to 329.14 yuan lost per return, break-even thresholds of 21.3% to 30.7% and margin-floor thresholds of just 12.8% to 18.4%. The womenswear line at 24% sits flush against break-even with 10,900 yuan left, carrying 43.7% of site-wide return losses. Rank fixes by units times loss and 501,876 yuan a year comes back free." },
    title: "退货率别按行业均值定上限：逆向成本与残值回收的净利闸门",
    date: "2026-11-28",
    tag: "商业操盘",
    summary: "退货率不该按行业均值设上限，它由逆向成本与残值回收共同决定。六类 SKU、年 GMV 3,635 万元算例：单笔退货损失 62.37 到 329.14 元，保本红线 21.3% 到 30.7%，净利地板口径仅 12.8% 到 18.4%；女装 24% 的退货率把整线净利压到 1.09 万元，占全站退货损失 43.7%。附零依赖脚本。"
  },
  {
    file: "2026-11-26-fx-settlement-lag-hedge-gate",
    en: { title: "Stop Watching Volatility: The Settlement-Lag Gate and a Hedge Queue That Actually Pays", summary: "FX risk is not a function of volatility but of volatility times settlement lag divided by gross margin. Six currency markets, 28.40 million yuan of collections: one sigma inside a single window burns 6.97% of GBP gross profit, 102.4% of a 6.8% net margin. The lag gate T*=365x(theta*G/sigma)^2 flags five markets as over the line, three of which no amount of renegotiation fixes. Queued by cost-benefit ratio R, the top four cost 207,900 yuan and return 732,965, or 69.0% of the full benefit, while queuing by volume starts with USD, the worst value in the book." },
    title: "汇率敞口别只看波动率：多币种结算的账期闸门与锁汇排队",
    date: "2026-11-26",
    tag: "商业操盘",
    summary: "汇率风险不看波动率大小，看波动率×账期÷毛利率。六类币种、年回款2,840万元算例：单窗口1σ吃掉GBP站点6.97%毛利，等于净利率6.8%的102.4%；账期闸门T*=365×(θ·G÷σ)²划出五类超标，三类谈账期救不回；按效费比R排队，前四位用20.79万元成本换73.30万元净收益，占全量69.0%。"
  },
  {
    file: "2026-11-24-live-slot-fee-breakeven-volume",
    en: { title: "Don't Haggle the Slot Fee: Break-Even Volume and the Commission Structure It Buys", summary: "A live slot fee is an exchange rate, not a price. Six SKUs, tickets of 49 to 1,299 yuan, 611,992 yuan of GMV a session: Q* = (20,000 - 3,000) / (ticket x 17%) splits the list in two. The stool (1.65x), peg bag (1.18x) and light set (1.05x) clear it and take the high-fee low-commission deal at 19,253, 12,740 and 7,075 yuan a session; the folding table (0.78x) and camp cart (0.72x) stay on the low-fee plan. The power station (0.75x) fails both structures and should run on pure commission. Picking per SKU nets 1,423,620 yuan a year, 6.46% of 22,031,712 of GMV, against 890,989 on a flat plan - a 532,624 gap. Raise paid traffic from 6% to 24% and passing SKUs fall from six to none. Zero-dependency script included." },
    title: "直播坑位费别按报价砍：佣金结构的等价销量与保本分界",
    date: "2026-11-24",
    tag: "商业操盘",
    summary: "达人直播坑位费不是价格问题，是兑换问题。六类 SKU、客单价 49 到 1,299 元、单场 GMV 61.20 万元的算例：等价销量 Q* =（20,000 − 3,000）÷（客单价 × 17%）一条线分出两组，收纳凳 1.65 倍、地钉包 1.18 倍、灯串套装 1.05 倍过高坑位低佣（19,253、12,740、7,075 元/场），折叠桌 0.78 倍、露营车 0.72 倍留低坑位高佣；户外电源 0.75 倍两个结构都跌破保本，应改纯佣。结构择优年净 142.36 万元（占年 GMV 2,203.17 万元的 6.46%），全走低坑位高佣 89.10 万元、差 53.26 万元；投流从 6% 提到 24%，过线 SKU 由 6 类降到 0 类。附零依赖 Python 脚本。"
  },
  {
    file: "2026-11-22-moq-tier-discount-net-benefit-threshold",
    en: { title: "MOQ Tier Discounts Are Not a Discount Question: The Net-Benefit Threshold for Stepping Up", summary: "Six SKUs, 5,921,040 yuan of spend: the discount is worth 7,980 to 16,500 per cycle against 691 to 4,458 of carrying and 958 to 22,982 of leftover write-down. The closed-form d* clears four SKUs and blocks the two seasonal ones. Threshold reading 122,574 a year (2.07% of spend); stepping up across the board 62,295; the paper figure 262,266 overstates 2.14 times. A twelve-month price lock breaks even at a 2.40% concession and nets 331,578 at 8%. Zero-dependency script included." },
    title: "MOQ 阶梯折扣别只看折扣率：跨档采购的净收益分界",
    date: "2026-11-22",
    tag: "商业操盘",
    summary: "六类 SKU、年采购额 592.10 万元的 MOQ 阶梯折扣算例：折扣省 7,980 到 16,500 元/周期，持有成本 691 到 4,458 元，尾货沉淀 958 到 22,982 元。闭式阈值 d* 判定 4 类跨档（S1 0.36%、S3 1.18%、S4 2.86%、S6 0.85%）、2 类留档（S2 9.32%、S5 10.94%）。阈值口径年净 122,574 元（2.07%），全跨档仅 62,295 元，账面 262,266 元高估 2.14 倍；年框锁价临界折让 2.40%，8% 折让净 331,578 元。附零依赖脚本。"
  },
  {
    file: "2026-11-20-split-shipment-net-benefit-threshold",
    en: { title: "Don't Optimise the Rate Card: The Net-Benefit Threshold for Split Shipments", summary: "Six order classes, 18,600 orders a month. Splitting captures a 0.79 to 26.10 yuan inter-zone rate gap but pays a 26.00 to 30.50 second base plus 8.50 handling. The closed-form threshold w* = (base + handling - service recovery) / rate gap clears for one class only: the 5-SKU suite order nets 16.34 yuan, 121,555 a year, 0.87% of freight. Splitting everything costs an extra 5,221,402 yuan, 37.23% of freight. Zero-dependency script included." },
    title: "多仓拆单别只看费率表：跨境尾程拆单的净收益阈值",
    date: "2026-11-20",
    tag: "商业操盘",
    summary: "六类订单、月 18,600 单的拆单算例：拆单省近区费率差 0.79 到 26.10 元，多付首重 26.00 到 30.50 元加操作费 8.50 元。闭式阈值 w* =（首重＋操作费−时效收益）÷ 跨区费率差，六类仅 5-SKU 套件单过线、净省 16.34 元，年省 121,555 元（占运费 0.87%）；无差别全拆一年多付 5,221,402 元、+37.23%。附零依赖脚本。"
  },
  {
    file: "2026-11-18-headhaul-air-sea-threshold",
    en: { title: "Stop Pricing Headhaul by Freight Rate: The Per-Unit Value Threshold Between Air and Sea", summary: "Six SKUs, 32-day sea versus 6-day air, a 28.4 yuan/kg freight gap. Once in-transit capital, safety stock and stockout loss join landed cost, the air-sea call collapses into one per-unit value threshold: 830 yuan for a folding bin, 3,899 for a camp chair, only 154 for headphone accessories. Only the 1,290-yuan SKU flips to air, 7.97% of units buying a 379,065-yuan, 25.35% annual saving." },
    title: "头程别再看运费单价：空运与海运的单位货值切换阈值",
    date: "2026-11-18",
    tag: "商业操盘",
    summary: "6 个 SKU 头程算例：海运 32 天、空运 6 天，运价差 28.4 元/kg。并进在途资金、安全库存、断货损失后，空海运切换收敛成单位货值阈值：折叠箱 830 元走海运、折叠椅 3,899 元走海运、1,290 元耳机配件转空运，7.97% 件数换全年省 379,065 元、25.35%。附脚本。"
  },
  {
    file: "2026-11-16-approval-queue-batch-latency",
    en: { title: "Approvals Shouldn't Wait a Day: The Queueing Math of Four Ticket Pools and the Optimal Batch Count", summary: "The argument nobody can settle in a three-site team is \"do we need another head\". The question nobody can answer is \"which segment does the head actually fix\". This piece treats the approval chain as inventory: four ticket types (price changes, replenishment, listings, budget increases), 81 tickets a day, five approval desks. Specialised pools run at 0.2812 to 0.6417 utilisation, and the Kingman approximation puts volume-weighted queue wait at 15.85 minutes; pooled it is 1.009 minutes, a 15.7x gap. Spread those 14.84 minutes over 81 tickets and 22 days and you get 440.6 hours. But the real black hole is not the queue, it is the once-a-day approval window: a 240-minute batch wait that is 93.8% of total dwell time. Going from one batch a day to four cuts monthly delay cost from 166,582 to 55,125 yuan with no new headcount. Adding one dedicated approver at 16,200 yuan a month buys only 17,347 yuan of avoided delay, a net 1,147 yuan and a 17.6-month payback. Move replenishment from 14 to 18 tickets a day and the same hire nets 37,224 yuan.", tag: "Business Operations" },
    title: "审批不该等一天：三地团队的工单排队账与批次数最优点",
    date: "2026-11-16",
    tag: "商业操盘",
    summary: "四类审批工单、日均 81 单、5 个审批台的算例：分工池利用率 0.28 到 0.64，Kingman 近似下加权排队 15.85 分钟，池化只 1.009 分钟、差 15.7 倍；真正吃掉 94% 时间的是每天只开一批的 240 分钟批次等待。批次 1 加到 4，月延迟成本 166,582 元降到 55,125 元、零加人；再上专职岗只多省 17,347 元、回本 17.6 个月。附零依赖脚本。"
  },
  {
    file: "2026-11-14-skill-pack-regression-wilson-control-limit",
    en: { title: "An AI Skill Pack Is Not Finished When It Runs: Golden-Set Wilson Bounds and Weekly Control Limits as the Regression Gate", summary: "A regression post-mortem on a margin-diagnosis skill pack: 60 golden cases in four groups of 15, 43/60 (71.67%) on the first build, 57/60 (95.00%) after three repair rounds. A 95.00% point estimate only supports an 86.30% Wilson 95% lower bound, and clearing 95% needs 73 cases even with a perfect run. Over twelve weekly reruns W9 (51 cases) and W11 (50) break the 3-sigma limit, while a flat 95% line false-alarms twice in the eight-week baseline. 1,470 yuan of repair buys 14,784 yuan of monthly avoided loss, paid back in 2.98 days. Zero-dependency script included.", tag: "AI Skill Packs" },
    title: "AI 技能包不是写完就上线：金标集 Wilson 下界与周度控制限的回归闸门",
    date: "2026-11-14",
    tag: "AI 技能包",
    summary: "一个毛利诊断类技能包的上线复盘：60 条金标用例分 4 组各 15 条，初版 43/60、71.67%，三轮修到 57/60、95.00%。但 95.00% 的点估计只撑得住 86.30% 的 95% 置信下界，全过也要 73 条才能声明 95%。12 周周度重跑，W9（51 条）与 W11（50 条）跌破 3σ 控制限，固定 95% 线在 8 周基线期就误报 2 次。1,470 元修复投入换 14,784 元月止损，2.98 天回本。附零依赖脚本。"
  },
  {
    file: "2026-11-12-rebate-realization-margin",
    en: { title: "A Rebate You Have Not Collected Is Not Margin: Ladder Rebates, Realization Rate and the Restated Gross Margin", summary: "Six SKUs on 12.37M yuan of monthly revenue: top-tier accrual books 5.421M of gross profit at 43.82% while cash received is 5.143M at 41.58% — 278K yuan and 2.25 points of fiction, 3.336M annualised. Of 672.9K accrued rebate only 395.0K arrives, a 58.69% realization rate; 15% ad budget built on accrued margin overruns by 42K a month. Weighting tiers by twelve-month hit frequency cuts the error to 38K yuan (86.2% reduction), and 18% Q4 volume growth lifts realization to 79.76%. Includes a zero-dependency Python script.", tag: "Business Operations" },
    title: "返利没到账，毛利就先涨了：阶梯返利兑现率与账面毛利的还原口径",
    date: "2026-11-12",
    tag: "商业操盘",
    summary: "6 个 SKU、月营收 1,237.0 万元的算例：按最高档预提返利，账面毛利 542.1 万元、43.82%，实际到账 514.3 万元、41.58%，虚高 27.8 万元、2.25 个百分点，年化 333.6 万元；满档返利 67.29 万元只兑现 39.50 万元，兑现率 58.69%。按 12 个月达成频率给档位加权，残差压到 3.8 万元、误差收缩 86.2%；Q4 单量 +18% 后虚高降到 16.1 万元、兑现率 79.76%。附零依赖脚本。"
  },
  {
    file: "2026-11-10-safety-stock-z-value",
    en: { title: "Stop Sizing Safety Stock in Days: Service Level, Lead-Time Variance and the Stockout Cost Triangle", summary: "Safety stock set at 21 days implies z values from 1.45 to 5.04 and real service levels from 92.7% to 100% across six SKUs, at 74,857 yuan a year. Lead-time variance is 94.1% of demand-over-lead-time variance; ignore it and a 95% service level is understated by 76.9% (3,254 units computed as 753). Pricing holding against stockout cost puts optimal z at 2.47 to 2.59, cutting annual cost to 48,223 yuan (-35.58%) while capital rises from 172,221 to 194,338; with capital frozen, a uniform z of 2.22 still saves 23,861. Fixing three SKUs moves net capital 27 yuan and cuts cost 18,668. Includes a zero-dependency script.", tag: "Business Operations" },
    title: "安全库存别拍天数：服务水平 z 值、交期波动与断货成本的三角账",
    date: "2026-11-10",
    tag: "商业操盘",
    summary: "按 21 天拍的安全库存，6 个 SKU 的隐含 z 值从 1.45 到 5.04、实际服务水平 92.7% 到 100%，年成本 74,857 元。交期波动占交期需求方差 94.1%，漏掉它，95% 口径的安全库存少算 76.9%（3,254 件算成 753 件）。把持有成本与缺货成本放进同一把尺子，逐 SKU 最优 z 落在 2.47 到 2.59，年成本降到 48,223 元（降 35.58%），资金从 172,221 元涨到 194,338 元；资金不许涨，统一 z=2.22 仍省 23,861 元。只调 3 个 SKU，净资金只动 27 元、年成本降 18,668 元。附零依赖脚本。"
  },
  {
    file: "2026-11-08-dimensional-weight-audit",
    en: { title: "Shipping Never Bills the Weight You Measure: A Dimensional-Weight Audit and the Repack Payback", summary: "A cushion that weighs 0.90kg bills at 12.50kg and costs 92.75 yuan a parcel, 31.0% of its 299-yuan price tag. With six SKUs, 8,740 orders and 1.76M yuan of monthly GMV, this piece separates volumetric weight, 0.5kg rounding, first-weight tiers and carrier divisors: a weight-only budget understates freight by 117,130 yuan (54.39%), while shrinking cartons and splitting carriers takes monthly freight from 332,495 to 236,060 yuan, a 96,435-yuan saving equal to 91.2% of net profit. Includes a zero-dependency Python script.", tag: "Business Operations" },
    title: "运费从不按你称的重量收：体积重审计与包装改造的回本期",
    date: "2026-11-08",
    tag: "商业操盘",
    summary: "实重 0.90 公斤的靠垫，计费重 12.50 公斤，单件运费 92.75 元占售价 31.0%。用 6 个 SKU、8,740 单、月 GMV 1,762,460 元的算例，拆出体积重、0.5 公斤取整、首重续重与渠道抛比：按实重做预算低估 117,130 元（54.39%）；压箱规加分渠道后月运费从 332,495 元降到 236,060 元，省下 96,435 元，等于净利的 91.2%。附零依赖脚本。"
  },
  {
    file: "2026-11-06-promo-equivalent-discount-margin-floor",
    en: { title: "A Discount Is Not a Discount: Equivalent Rate and the Margin Floor Behind Promo Spend", summary: "Promo spend cannot be budgeted off the nominal rate. Across six stores and 24 order tiers, a 25% threshold promo is worth only 18.87% while a flat 12% cut costs 12.00%; the portfolio effective rate is 9.29% on 1.858M yuan of discounts. Solving the discount ceiling from the cost structure flags store S5 at 18.87% against a 16.00% ceiling with CM1 at 9.34%; stacking in low-margin stores takes CM1 from 21.12 to 3.45 yuan, and a flat 12% cut adds 173,000 yuan a month. Includes a zero-dependency Python script.", tag: "Business Operations" },
    title: "满减不等于直降：等效折扣率与毛利稀释底线的测算口径",
    date: "2026-11-06",
    tag: "商业操盘",
    summary: "促销折扣不能按标称值做预算。6 家店、24 条订单档位的月度算例：满减标称 25% 实付等效只有 18.87%，直降 12% 就是 12.00%；全店等效折扣率 9.29%，实付优惠 185.8 万元。按成本结构反解折扣上限，S5 越过 16.00% 上限、CM1 率只剩 9.34%；凑单在低毛利店把 CM1 从 21.12 元压到 3.45 元，改直降 12% 每月多 17.3 万元。附零依赖 Python 脚本与月度落地口径。"
  },
  {
    file: "2026-11-04-cash-conversion-cycle-ccc",
    en: { title: "Cash Conversion Cycle: How DSO, DIO and DPO Turn Operating Reality into a Number", summary: "The cash conversion cycle is a liquidity check for operators, not a report metric. Six stores combined: monthly revenue 8.60M, cost of goods sold 6.02M, DSO 10.9 days, DIO 26.3 days, DPO 9.8 days, CCC 27.4 days, tied-up working capital 7.86M. Layered by store, store F holds 14.1% of the cash on 4.0% of revenue at 97.8 days of CCC. Capping DIO at 30 days releases 674,000 yuan, with four data traps and a zero-dependency script.", tag: "Business Operations" },
    title: "现金转换周期 CCC：DSO、DIO、DPO 三条时间线的操盘口径",
    date: "2026-11-04",
    tag: "商业操盘",
    summary: "现金转换周期 CCC 不是报表指标，而是操盘手的流动性体检。6 店合计月销 860 万元、成本 602 万元，DSO 10.9 天、DIO 26.3 天、DPO 9.8 天，CCC 27.4 天，营运资金占用 786 万元；切到店铺层，F 店以 4.0% 销售额压 14.1% 资金、CCC 97.8 天。压 DIO 到 30 天释放 67.4 万元，附四个取数坑与零依赖脚本。"
  },
  {
    file: "2026-11-02-sku-turnover-layering",
    en: { title: "SKU Turnover Layering: Layer First, Cut Later When Pruning the Long Tail", summary: "Inventory is cash already spent. Layer SKU turnover and cut SKUs on separate conventions: 30 live SKUs sliced by cumulative revenue at 70/90/99, layer A holds 5 SKUs with 71.2% of revenue at 0.74 monthly turns, while 20 SKUs in layers C+D tie up 23.0% of inventory value on 9.1% of revenue. A dual gate of 0.3 turns and 3,000 yuan isolates 17 hits, 10 exemptions and 7 real cuts, releasing 54,515 yuan (9.4% of total), with three exemption rules and a zero-dependency Python layering script.", tag: "Business Operations" },
    title: "SKU 动销分层：先分层再砍货的尾部治理口径",
    date: "2026-11-02",
    tag: "商业操盘",
    summary: "库存是已经花掉的现金。SKU 动销分层和砍货要分开算：30 个在售 SKU 按累计销售额 70/90/99 三条线分层，A 层 5 个贡献 71.2% 销售额、层均月周转 0.74；C+D 层 20 个占 23.0% 库存占款却只出 9.1% 销售额。叠加周转 0.3 次与占款 3000 元双门槛，17 条命中、10 条豁免、7 个可砍，释放 54,515 元占款（占总额 9.4%），附三类豁免规则与零依赖 Python 分层脚本。"
  },
  {
    file: "2026-10-30-return-rate-net-goods-value",
    en: { title: "Return Rate Is Not an After-Sales Metric: Counting Reverse Logistics into Net Goods Value", summary: "Return rate is a deduction from net goods value, not an after-sales metric. Five cost blocks — refund, reverse logistics, packaging loss, customer-service labor, resale markdown — applied to four home-storage SKUs: the top-selling wall rack has 18.5% returns and only 75.0% net goods value, 16.1 points below the folding box. Includes zero-dependency Python, reason tags and thresholds.", tag: "Business Operations" },
    title: "退货率不是售后指标：把逆向物流算进净货值的操盘口径",
    date: "2026-10-30",
    tag: "商业操盘",
    summary: "退货率不是售后指标，而是净货值的扣减项。拆解退款、逆向物流、包装损耗、客服工时、二次销售折价五块成本，用四款家居收纳 SKU 月度数据算净货值率：销量第一的壁挂置物架退货率 18.5%、净货值率仅 75.0%，比折叠收纳箱低 16.1 个百分点。附零依赖 Python 脚本、退货归因标签与选品准入门槛。"
  },
  {
    file: "2026-10-28-ad-creative-bayesian-ab-test",
    en: { title: "Ad Creative A/B Testing: Bayesian Decisions on Material Survival", summary: "Ad creative testing should not be a gut call. AI-generated material variants, micro-budget 72-hour rapid tests, CTR decay rate and Bayesian A/B decisions: in 7 days one home-goods line tested 8 material sets; a high-contrast color block won with 3.2% CTR, 4.5 ROAS and 100% posterior win probability, while losers went into a negative-constraint library. Includes zero-dependency reproducible Python code.", tag: "AI Skills" },
    title: "广告素材 A/B 测款：贝叶斯方法决定素材去留",
    date: "2026-10-28",
    tag: "AI 技能包",
    summary: "素材测款别靠感觉。AI 素材变体批量衍生 + 微预算 72 小时快反 + CTR 衰减率与贝叶斯 A/B 判定：某家居产品线 7 天测 8 组素材，强烈对比色块 CTR 3.2%、ROAS 4.5、胜率 100% 胜出放量，淘汰素材进负向约束库。附零依赖可复现 Python 贝叶斯 A/B 测试代码与素材归档规范。"
  },
  {
    file: "2026-10-26-dynamic-ad-budget-reallocation-marginal-roi",
    en: { title: "Dynamic Ad Budget Reallocation: Move Money by Marginal ROI", summary: "An ad budget is not a one-time split. Reallocate by marginal ROI: a dynamic budget pool with 40/50/10 weights, 5 misallocation signals, and a reproducible Python simulator — same 50K daily budget, 5 iterations lift weighted mROI from 2.47 to 2.77, adding 14,900 RMB of daily profit.", tag: "AI Skills" },
    title: "广告预算再分配：按边际 ROI 把钱挪到刀刃上",
    date: "2026-10-26",
    tag: "AI 技能包",
    summary: "广告预算不是拍脑袋分完就不动。按边际 ROI 做动态预算再分配：预算流动性池 40/50/10 权重、5 个错配信号，附可复现 Python 再分配模拟器——总预算 5 万不变，5 轮迭代加权 mROI 从 2.47 提到 2.77，日增量利润 1.49 万元。"
  },
  {
    file: "2026-10-24-xian-jin-liu-di-xian",
    en: { title: "Cash Flow Baseline Management: Stress-Test the Multi-Store Matrix Before Scaling", summary: "Profit on paper is not cash in hand. Define the cash flow baseline as monthly rigid costs times safety months, compare sea vs air capital occupation, and stress-test 12 weeks with pandas — delayed logistics and lagged payments turn 7 of 12 weeks red before cash runs out. Full reproducible code included.", tag: "Business Operations" },
    title: "现金流底线管理：跨境多店矩阵先算死线再谈增长",
    date: "2026-10-24",
    tag: "商业操盘",
    summary: "账面赚钱不代表现金安全。月刚性支出×安全月数定出 384 万现金流底线，跨境海运空运资金占用对比，pandas 逐周滚动压力测试模型：模拟物流延误与回款滞后，12 周里 7 周跌破底线自动红灯预警，附完整可复现代码。"
  },
  {
    file: "2026-10-22-acos-skill-pack",
    en: { title: "ACOS Tiered Management for Amazon Ads: Turning Daily Bid Adjustments into an AI Skill", summary: "ACOS is not always lower-is-better. Sort SKUs into traffic, profit, clearance and defense tiers by gross margin, set a target ACOS per tier, scan the weekly ad report with reproducible Python, get over-threshold alerts and bid suggestions, then package the routine as an AI skill with a SKILL.md template.", tag: "AI Skills" },
    title: "亚马逊广告 ACOS 分层管理：把每日调价做成 AI 技能包",
    date: "2026-10-22",
    tag: "AI 技能包",
    summary: "ACOS 不是越低越好。按毛利率给 SKU 分冲量、利润、清仓、防守四档目标 ACOS，真实周报数据演示分层体检，附可复现 Python 脚本与 SKILL.md 模板，每天巡检从一小时缩到 10 分钟。"
  },
  {
    file: "2026-10-20-da-cu-fu-pan",
    en: { title: "Don't Just Review GMV: A Five-Layer Net Profit Breakdown as an AI Skill", summary: "GMV is an order metric, not cash. A five-layer net profit breakdown — refunds, take rate, logistics, ads, fixed cost — takes 860K GMV down to net profit with reproducible Python and a SKILL.md template.", tag: "AI Skills" },
    title: "大促复盘别只看 GMV：五层净利拆解做成 AI 技能包",
    date: "2026-10-20",
    tag: "AI 技能包",
    summary: "GMV 是下单口径不是到账口径。五层净利拆解（退款/扣点/物流/投放/固定成本）从 86 万 GMV 算到 50 万净利，附可复现 Python 代码与 SKILL.md 模板，复盘一次从半天缩到 15 分钟。"
  },
  {
    file: "2026-10-14-web-design-skill-matrix",
    en: { title: "Landing a Personal Blog with an AI Skill Matrix: web-design-skill-matrix Retrospective", summary: "web-design-skill-matrix upgraded to v0.6.4: added the C-009 dark RGB neon template, pairing with C-008 light as a light/dark duo; the 7-segment RGB marquee halved to 5px via the unified --marquee-width variable (bar visible, neon glow effective, clockwise flow confirmed on a 375px viewport); template previews are now protected as a commercial asset and no longer public.", tag: "AI Skills" },
    title: "用 AI 技能矩阵落地个人博客：web-design-skill-matrix 实战复盘",
    date: "2026-10-14",
    tag: "AI 技能包",
    summary: "web-design-skill-matrix 升级 v0.6.4：新增 C-009 暗色 RGB 幻彩霓虹模板，与 C-008 浅色版组成明暗双生；7 段红橙黄绿青蓝紫光柱顺时针跑马灯减半至 5px（--marquee-width 统一控制），375px 手机视口实测光柱可见、光晕生效、顺时针流动全部通过；模板预览已转为商业资产保护不对外公开。"
  },
  {
    file: "2026-09-02-tong-ji-san-lian-bai",
    en: { title: "Adding Site Analytics Failed Three Times: Test the Client First", summary: "Three analytics services unreachable while all servers returned 200. The problem wasn't the tools — it was the network layer in between.", tag: "Data & Automation" },
    title: "给网站接统计，连败三次后我学会了先测客户端",
    date: "2026-09-02",
    tag: "数据与自动化",
    summary: "Umami、GoatCounter、51.la 三次接入全部失败，服务端却都 200。问题不在工具，在用户够不到它的那层网络。"
  },
  {
    file: "2026-09-01-duo-sheet-fen-lei",
    en: { title: "Multi-Sheet Excel Reports: Classify Before You Process", summary: "Importing six sheets at once silently dropped half the data. The fix: identify each sheet's type first, then decide how to handle it.", tag: "Data & Automation" },
    title: "Excel 多 Sheet 报表，先分类再动手",
    date: "2026-09-01",
    tag: "数据与自动化",
    summary: "一张工作簿六个 sheet 一起导进脚本，一半解析失败还静默丢数。先识别每个 sheet 的类型，再决定怎么处理。"
  },
  {
    file: "2026-08-31-ku-cun-guard-rail",
    en: { title: "How to Set Inventory Alert Thresholds Without False Alarms", summary: "Three-tier thresholds based on sell-through speed, replenishment lead time and promo cycles.", tag: "Business" },
    title: "库存告警阈值怎么定，才不误报又不漏报",
    date: "2026-08-31",
    tag: "商业操盘",
    summary: "库存看板跑起来不难，难的是阈值设得准。怎么根据动销速度、在途周期和促销节点定三层阈值。"
  },
  {
    file: "2026-08-30-erp-403",
    en: { title: "403 Is Not Always a Wrong Key: One ERP API Debugging Session", summary: "Swapped AppIDs again and again, still 403. The key never even reached the server — an IP whitelist was blocking the request.", tag: "Data & Automation" },
    title: "403 不一定是密钥错了：一次 ERP 接口排查",
    date: "2026-08-30",
    tag: "数据与自动化",
    summary: "AppID 换了一个又一个，403 照旧。最后发现密钥根本没机会进服务器——是 IP 白名单把请求拦在了门外。"
  },
  {
    file: "2026-08-29-ban-ben-men-jin",
    en: { title: "22 Versions of a Personal Site, Zero Version Drift", summary: "Once I changed only CSS and forgot to bump the version — visitors kept seeing the old page. Now a CI gate checks it for me.", tag: "AI Skills" },
    title: "个人网站改了 22 版，版本号没乱过",
    date: "2026-08-29",
    tag: "AI 技能包",
    summary: "有一次只改了 CSS 忘了 bump 版本号，访客看到的还是旧页面。后来把版本检查做成了机器门禁，人肉记忆不再可信。"
  },
  {
    file: "2026-08-28-qing-cang",
    en: { title: "Clearing 14,000 Cues in 8 Weeks: A Liquidation Playbook", summary: "Pricing anchor, tiered launch, unified B/C pricing, SKU-level decomposition.", tag: "Business" },
    title: "8 周清掉 1.4 万支库存：一次清仓的拆解",
    date: "2026-08-28",
    tag: "商业操盘",
    summary: "整杆 7 SKU 约 13200 支 + 前肢 363 支，8 周清完。定价锚、阶梯首发、BC 同价、按 SKU 拆解。"
  },
  {
    file: "2026-08-27-kou-jing-tong-yi",
    en: { title: "Two Tables That Won't Reconcile: Fix the Definition, Not the Numbers", summary: "The calculator said 100, the rating sheet said 90. Nobody miscalculated — the two tables defined 'sales' differently.", tag: "Team" },
    title: "两套表对不上账，先别急着改数据",
    date: "2026-08-27",
    tag: "团队管理",
    summary: "绩效计算器算出 100，评级表却是 90。不是谁算错了，是两套表对\"销售额\"的定义不一样。"
  },
  {
    file: "2026-08-25-da-ren-roi",
    en: { title: "Influencer Campaigns Are ROI Management, Not Just Filming", summary: "Five-dimension scoring, S/A/B tiers, budget by tier, attribution after each run.", tag: "Influencer" },
    title: "达人投放不是请人拍视频，是 ROI 管理",
    date: "2026-08-25",
    tag: "达人运营",
    summary: "打分选人、事前定标、事后归因。五个维度给达人评分分层，预算跟着层级走，复盘落到下一个动作。"
  },
  {
    file: "2026-08-20-skill-contract",
    en: { title: "Signing 'Contracts' with AI Skills: From Usable to Reliable", summary: "Interface contracts, exit codes, idempotency — the details that make skills dependable.", tag: "AI Skills" },
    title: "给 AI 技能签\"合同\"：从能用到可靠",
    date: "2026-08-20",
    tag: "AI 技能包",
    summary: "技能包做了十几个之后，最大的教训是：能用和可靠是两回事。接口合同、退出码、幂等策略。"
  },
  {
    file: "2026-08-18-luan-jia",
    en: { title: "Price Chaos Is a Channel Signal, Not an Accident", summary: "Three sources of low prices: diversion, destocking, counterfeits. Monitor first, then act.", tag: "Business" },
    title: "乱价不是偶然，是渠道信号",
    date: "2026-08-18",
    tag: "商业操盘",
    summary: "低价店只有三个来源：窜货、清库存、假货。先判断属于哪类，再决定动作。"
  },
  {
    file: "2026-08-15-erp",
    en: { title: "ERP Integration: Jushuitan vs Lingxing", summary: "Jushuitan for domestic multi-platform, Lingxing for Amazon finance. Export-first, API later.", tag: "Data & Automation" },
    title: "ERP 对接实战：聚水潭和领星到底怎么选",
    date: "2026-08-15",
    tag: "数据与自动化",
    summary: "国内用聚水潭、跨境用领星，各管一摊。先\"导出+自动化\"跑起来，再上 API 做实时，最后灌进数据中台。"
  },
  {
    file: "2026-08-12-temu",
    en: { title: "Temu Semi-managed: How to Play Without Stocking", summary: "Price wins traffic, fulfillment keeps weight. Get pricing, selection and logistics right.", tag: "Cross-border" },
    title: "Temu 半托管运营：不备货怎么玩",
    date: "2026-08-12",
    tag: "跨境电商",
    summary: "半托管的本质是用价格换流量、用履约保权重。出价算准、选品挑对、履约别拖。"
  },
  {
    file: "2026-08-10-duo-platform-matrix",
    en: { title: "Managing 49 Stores Without Chaos", summary: "Unified metrics, tiered operations, automated dashboards — three levers that keep it sane.", tag: "Business" },
    title: "多平台矩阵：49 个店铺怎么管而不乱",
    date: "2026-08-10",
    tag: "商业操盘",
    summary: "店铺越多，越不能靠人肉盯。统一数据口径、分级运营、自动化看板——三个抓手。"
  },
  {
    file: "2026-08-08-oa",
    en: { title: "DingTalk OA Automation: Admin and Employee Versions Separately", summary: "Simple employee side, fast admin side, strict permission isolation, rapid iteration.", tag: "AI Skills" },
    title: "钉钉 OA 审批自动化：管理端和员工端分开做",
    date: "2026-08-08",
    tag: "AI 技能包",
    summary: "员工端极致简单、管理端要快要全、权限严格隔离、版本快速迭代。"
  },
  {
    file: "2026-08-08-pin-pai-ju-zhen",
    en: { title: "Multi-brand Matrix: Position, Price and Channel", summary: "Differentiate positioning, price bands and channels; concentrate resources on the lead brand.", tag: "Brand" },
    title: "多品牌矩阵怎么排兵布阵：定位、价格、渠道三错开",
    date: "2026-08-08",
    tag: "品牌操盘",
    summary: "品牌不能都是全能选手。定位错开、价格错开、渠道错开，资源向主品牌集中。"
  },
  {
    file: "2026-08-05-chu-hai",
    en: { title: "Going Global: From Zero to Amazon Brand Rankings", summary: "Choose markets, nail listings, grow reviews compliantly, layer ads.", tag: "Cross-border" },
    title: "品牌出海：从 0 到亚马逊品牌榜",
    date: "2026-08-05",
    tag: "跨境电商",
    summary: "KONLLEN 与 CRICAL 双品牌进亚马逊 5 站品牌榜的实操复盘：选站点、打 Listing、合规养评、分层投放。"
  },
  {
    file: "2026-08-03-shu-ju-zhong-tai",
    en: { title: "Data Platform: From Excel to Automated Dashboards", summary: "Define metrics, centralize data, dashboard it. Three steps away from Friday spreadsheet marathons.", tag: "Data & Automation" },
    title: "数据中台：从 Excel 到自动化看板",
    date: "2026-08-03",
    tag: "数据与自动化",
    summary: "先定口径，再集中数据，最后看板化。三步走完，从\"周五加班拼表\"进化到\"看板自动在群里等你\"。"
  },
  {
    file: "2026-07-30-tuan-dui",
    en: { title: "How to Staff a 15-Person E-commerce Team", summary: "Six roles, domestic/overseas split, assistants as reserves, one table to manage everyone.", tag: "Team" },
    title: "15 人电商团队怎么配：一张岗位地图",
    date: "2026-07-30",
    tag: "团队管理",
    summary: "六岗归位、国内外分流、助理做储备、一张表管人——团队不是凑人头，是排兵布阵。"
  },
  {
    file: "2026-07-28-b2b",
    en: { title: "Building a B2B Channel System: Tier, License, Support", summary: "Tier channels, license in writing, use joint warranty as a trust point. Signing is just the start.", tag: "Brand" },
    title: "B2B 渠道体系怎么搭：分层、授权、联保、跟进",
    date: "2026-07-28",
    tag: "品牌操盘",
    summary: "渠道分层给政策、品牌线错开不打架、授权联保写清楚。签约只是起点，养商才是增长。"
  },
  {
    file: "2026-07-25-ling-ji-chu",
    en: { title: "Getting Non-Technical Colleagues to Use AI Skills", summary: "Minimal input, friendly UI, graceful failure — three principles or nobody uses it.", tag: "AI Skills" },
    title: "让零基础同事用上 AI 技能包",
    date: "2026-07-25",
    tag: "AI 技能包",
    summary: "输入最少、界面友好、失败有兜底——三个设计原则，缺一个就没人用。"
  }
];
