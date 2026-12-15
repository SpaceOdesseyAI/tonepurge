# TonePurge ASO 方案（2026-12-14）

结构照 NoteScope 后期文档 `notescope-app-store-metadata-EN.md` 第 11 节（First-14-days ASO plan）+ 第 12 节（ASO strength checklist）。元数据正文见同目录 `tonepurge-app-store-metadata-EN.md`，本文只管打词节奏、数据记录与调整决策，不重复粘贴文案。

## 0. 已定事实（数据口径，别混）

- 主词 `speaker cleaner`：**点点数据美区搜索指数 6160 / 流行度 47**（2026-12-12 记录），这是 OPC 统一口径。
- 七麦同词 6438 / 50（2026-12-14 同事同步）是**另一套尺子**，只作方向佐证，不与点点 5000 门槛比较、不互相换算。
- ASO 同事已确认该词可打；打进前三的成本与维持方式**待回传**（见第 7 节清单）。
- 竞争格局（2026-12-14 观察，第三方收入为量级区间）：自然第 1 名变现极弱（占位不赚钱，流量被浪费）；自然第 2 名 Clear Wave 已进美区**音乐**畅销前 100（免费 #50 / 畅销 #41），证明该词能变现、音乐类榜单门槛可达。
- 分类：主 **Music**、副 **Utilities**（分类榜只按主分类计，副分类只帮搜索收录；工具类畅销门槛远高于本品类收入量级）。
- 定价：周 $4.99（锚点）/ 年 $19.99（默认 Best Value，3 天试用、试用期不限次）/ 终身 $34.99 一次性。不打价格战，premium 定位（You get what you pay for）。
- 免费层：一次完整排水免费，深层模式（除尘/深度扫频/声道测试等）为 Pro。
- 30 天杀掉标准：主词进前三**且**日下载 >100，不过停掉转 antique identifier。

## 1. 关键词分层表

原则（照 NoteScope 三层打法 + OPC 策略「一次只打一个主词簇、资源不分散」）：资源先全压主词，副词靠元数据自然收录，长尾靠词袋组合吃精准意图。**除主词外，下表所有词的点点热度均未查，禁止凭感觉填数字**，待 ASO 同事按点点复核后回填本表。

| 层级 | 词 / 组合 | 放在哪 | 点点数据 | 打法 |
|---|---|---|---|---|
| Tier 1 主词 | `speaker cleaner` | 标题 `TonePurge: Speaker Cleaner Hz` | **6160 / 47（已查）** | ASO 资源主攻，进前三并维持；这是唯一花钱打的词 |
| Tier 1 附带 | `tone`（TonePurge 驼峰拆词，标题首位）、`hz` | 标题 | 待查 | 自然收录，不单独打；`tone generator` 类组合靠词袋拼 |
| Tier 2 副词 | `water eject`、`dust`、`sound test` | 副标题 `Free Smart Cleaner for iPhone` | 待查 | 高意图场景词，靠收录 + 主词权重带动；若点点热度意外高，14 天后评估是否分资源 |
| Tier 2 组合 | `water eject` + `speaker`、`dust cleaner`（dust + cleaner 词袋拼）、`speaker test` | 标题/副标题词袋自动组合 | 待查 | 不占字符，苹果自动拼组合收录 |
| Tier 3 长尾 | `frequency generator`、`muffled speaker`、`earpiece cleaner`、`volume boost`、`wet speaker fix`、`lint remove`、`stereo test`、`sweep`、`vibration`、`grill` | 关键词栏 `phone,waves,remove,water,eject,dust,sound,test,frequency,generator,volume,boost,fix,wet,stereo,sweep`（100/100，2026-12-15 按头部产品高热覆盖词重排） | 待查 | 精准意图、低量高转化；词表为草稿，ASO 同事按点点复核后定稿，改词后重跑字符数与重复词检查 |

注意：
- 标题/副标题/关键词栏三者零重复词（草稿已脚本验证）；竞品品牌词（clear wave、sonicclear 等）一个不放（Guideline 2.3.7）。
- 关键词栏已填满 100/100（2026-12-15）；若 ASO 同事点点复核后换词，须保持 100/100 并重跑零重复检查。
- 目前只有 en-US 一套关键词。NoteScope 当时做了 en-GB/en-CA/en-AU 四套地区词；TonePurge 是否补地区词由 ASO 同事按点点判断（英语区排水/除尘需求同构，优先级低于主词打法），结论回填本文。

### 待点点核实词表（2026-12-15，用户要求覆盖词尽量热度 >4605）

2026-12-15 用户在点点查头部产品（Clear Wave 等）覆盖的高热词（>4605）清单：`airpods romanov`（拼写待确认，疑似 remover）、`speaker cleaner`、`virus cleaner`、`clear`、`phone cleaner`、`cleaner for instagram`、`iphone speaker`、`remove`、`smart cleaner`、`speaker`、`free cleaner`、`cleartune`、`waves`、`frequency generator`、`claro`。

覆盖处理（2026-12-15 已落元数据）：speaker cleaner / speaker 在标题；phone、iphone、smart、free、waves、remove、frequency、generator 进关键词栏，词袋组合覆盖 phone cleaner、iphone speaker、smart cleaner、free cleaner、frequency generator；描述埋 smart speaker cleaner、free cleaner、remove water。不覆盖：airpods / instagram 是苹果与 Meta 商标、cleartune / claro 疑似品牌词，放进关键词栏有 Guideline 2.3.7 与商标风险；virus cleaner、cleaner for instagram 意图是杀毒/取关工具，与扬声器清洁无关，硬蹭有误导审核风险且转化差。clear 未单独占位（与 Clear Wave 品牌关联强），如 ASO 同事确认可安全使用再评估。

仍待点点核实热度的自有副词：`water eject`、`speaker test`、`sound test`、`dust cleaner`、`tone generator`、`volume boost`、`earpiece cleaner`、`muffled speaker`、`speaker fix`、`sonic speaker cleaner`、`stereo test`、`wet speaker`。

## 2. 元数据锁定规则

照 NoteScope 第 11 节原话规则：**名称、副标题、关键词只能随新版本改**，所以 v1.0 必须以定稿版元数据提审，上架后改词要等下个版本过审。

- 提审前：标题/副标题/关键词由 ASO 同事按点点复核后**一次定稿**，定稿后冻结，不再边打边改。
- 上架后前 14 天：只允许动**宣传文本、描述、截图**（这三样不发版可改）。排名/转化问题先用这三样和评分运营解，不轻易发版改词。
- 真要改词：攒到 v1.1，带着 14 天数据一起改（哪些词有曝光没排名、哪些组合带来下载），不凭感觉换词。
- IAP 显示名、订阅价格/试用与文案必须逐字对齐，改任何一处同步改元数据文件。

## 3. 上架前 ASO 自检清单（照 NoteScope 第 12 节格式）

状态图例：✅ 已核 / ⏳ 待外部回传 / ❌ 缺口需补。逐项对照 `tonepurge-app-store-metadata-EN.md`：

- ✅ **标题带主词**：`TonePurge: Speaker Cleaner Hz` 29/30，完整含 `speaker cleaner` + `hz`，品牌拆词 `tone` 在标题首位。
- ✅ **副标题高热词**：`Free Smart Cleaner for iPhone` 29/30，smart/free/iphone 为头部高热词，cleaner 与标题重复以组成 smart cleaner / free cleaner 短语（2026-12-15 用户指出原副标题 water eject/dust/sound test 热度低后更换，原词移入关键词栏）。
- ✅ **关键词栏零重复、无空格、无竞品品牌且填满**：100/100（2026-12-15 更新）。
- ⏳ **地区关键词**：目前仅 en-US；en-GB/en-CA/en-AU 是否补，待 ASO 同事按点点判断（NoteScope 是四套齐全，此项为当前缺口）。
- ✅ **宣传文本带主词与转化点**：168/170，开头 Speaker cleaner + water eject，含模式、安全音量、年付或终身双选。
- ✅ **IAP 显示名带可搜词且不超 30 字符**：年 Speaker Cleaner Pro Yearly、周 Water Eject Dust Pro Weekly、终身 Speaker Cleaner Lifetime，订阅组 Speaker Cleaner Pro（2026-12-15 修正，原稿 37 字符超限填不进去）。
- ✅ **无竞品品牌词**：标题/副标题/关键词/IAP 名均无 clear wave、sonicclear 等。
- ✅ **描述前三行卖定位**：premium 定位 + 首次排水免费；无 #1/best、无保证修复硬件、有限制说明段。
- ✅ **年付或终身双选可见**：描述、截图 6、付费墙首屏三处都有。
- ⏳ **订阅与文案对齐**：价格/3 天试用/终身非消耗型已写死，等 ASO 同事在后台建完三档后逐项核对；7 天挽留 offer 的商店配置方式待核实（元数据第 7 节标 VERIFY）。
- ✅ **分类**：主 Music、副 Utilities 已定（元数据第 2 节附理由）。
- ✅ **截图跟决策流**：大按钮 → 排水运行 → 五模式 → 声道测试 → 安全设计 → 付费墙，一图一标题；现为版式示意稿，真机图待猫哥 TestFlight 后替换。
- ✅ **红线**：无 iPhone Duo 宣称（真机适配确认后才可用）、无假社会证明（上架前换真实数据或去掉）。
- ⏳ **占名与 App ID**：未回传，元数据第 0 节全占位；占名前不建订阅 ID。

**元数据完整性核对结论**：12 节齐全（0 占位表 + 1 名称副标题宣传关键词 + 2 分类 + 3 描述 + 4 What's New + 5 截图 + 6 图标 + 7 订阅 IAP + 8 三页 URL + 9 审核备注 + 10 提审清单 + 11 上架 30 天计划 + 12 ASO 自检）。与 NoteScope 最终版的差异三处：①无地区关键词节（见上，待 ASO 判断）；②无 fallback 描述节（本品无后端，不需要）；③第 11 节只有 30 天框架、没有 14 天分层打法——由本文第 4 节补齐。

## 4. 上架后 14 天计划

打词节奏由 ASO 同事执行（成本/维持方式以他回传为准），Muse 记数据，用户拍板调整。

- **Day 0（上架当天）**：ASO 同事立即启动主词 `speaker cleaner` 打词；元数据冻结（第 2 节规则）；数据表当天开始记。
- **Days 0–3（收录期）**：标题/副标题/关键词进索引。盯三件事：主词是否被收录、初始排名在哪、音乐免费/畅销榜是否进榜。收录异常（搜全名都找不到）先查后台元数据与 Availability，不加打词量。
- **Days 3–10（主攻期）**：资源全压主词一个词簇，不分散到副词（OPC 策略：摊薄的预算什么都排不上）。打词量按 ASO 同事的节奏走、避免单日尖峰。目标：主词进前三并稳住；副词 `water eject` 等只观察自然排名。
- **Days 10–14（读数据调整）**：按第 5 节决策树动宣传文本/描述/截图；评分运营启动（第 6 节）。14 天复盘：主词排名、下载量级、试用→付费、每下载收入，对照 30 天杀掉标准判断是否在轨道上。

**每日记录**（Muse 记，口径与 NoteScope 同表）：日期 | 曝光 | 产品页浏览 | 下载 | 试用开始 | 付费转化 | 收入 | 每下载收入 | 退款 | 主词排名 | 音乐畅销榜位置。重点先看试用→付费转化和每下载收入，其次订阅投诉类退款/差评。

## 5. 30 天验证、杀掉标准与调整决策树

**杀掉标准（2026-12-14 已定）**：上架 30 天，主词进前三**且**日下载 >100，两条都满足才继续投入；任一不满足，停掉转 antique identifier，不恋战、不追加打词预算。

数据不好时先定位漏斗哪一环坏了，只改对应环节（前 14 天只动宣传文本/描述/截图，改词等 v1.1）：

| 症状 | 判断 | 动作 |
|---|---|---|
| 主词没收录 / 排名不动 | 元数据或打词问题 | 先查后台字段与地区可用性；再问 ASO 同事打词量/节奏是否到位，不先改文案 |
| 有曝光没点击 | 截图/标题不吸引 | 换前两张截图（大按钮图与排水图顺序、标题字号）；图标是否在同类中跳出来 |
| 有点击（产品页浏览）没下载 | 描述前三行/宣传文本没说服 | 改描述前三行（场景 + 免费一次排水 + 年付或终身双选）和宣传文本 |
| 有下载没试用 | 付费墙问题 | 查免费一次排水是否真完整、付费墙关闭钮/价格/试用条款是否清晰、年付默认与终身可见性；改付费墙属发版，攒 v1.1 |
| 有试用没付费 | 价值感或价格问题 | 先看试用期使用深度（模式是否都试了）；v1 定价不动（已定不打价格战），证据确凿再在 v1.1 测终身价/首年优惠 |
| 排名涨得快掉得也快 | 评分/维持问题 | 启动合规索评（第 6 节）；与 ASO 同事确认维持打法，不靠刷量尖峰 |
| 退款/差评集中在订阅投诉 | 条款透明度问题 | 查付费墙与描述的试用/取消文案是否足够显眼，必要时改文案（不发版可改描述） |

## 6. 评分评论运营

- **合规索评**：用苹果官方 `SKStoreReviewController`（uni-app 对应系统评分弹窗），时机放在**用户完成一次排水/清洁并看到完成态之后**，或第二次打开 App 时；不在首次打开、不在付费墙弹出前后、不在报错时弹。系统每年限弹次数，不用绕。
- **禁止刷评**：不买评论、不激励好评、不找人刷五星（Guideline 5.6 / 3.2.2，查到下架）。排名维持靠真实下载与评分。
- **差评回复**：上架后每周看一次评论，订阅投诉类逐条回（说明试用取消路径），功能问题转猫哥；回复不承诺修硬件、不提竞品。
- 评分量本身是排名信号：前 14 天目标不是刷分，是让真实满意用户有机会打分，配合主词打法稳住排名。

## 7. 待 ASO 同事回传清单

以下回传后回填本文与元数据第 0 节，Muse 同步更新 SYNC.md：

- [ ] TonePurge 占名结果（占不到则按 PurgeTone → GrilleTone 顺序换，并全量复查品牌名）
- [ ] App ID、Bundle ID、SKU 确认
- [ ] 主词打进前三的成本、周期与维持方式（决定 Day 0 打词节奏与预算）
- [ ] 标题/副标题/关键词按点点复核结果：下表各词热度（>4605 才算有热度，=4605 地板淘汰）、是否补 en-GB/en-CA/en-AU 地区词
- [ ] 三档 IAP 创建结果与产品 ID（年 $19.99/3 天试用、周 $4.99、终身 $34.99 非消耗型），7 天挽留 offer 配置方式核实结论
- [ ] 隐私/条款/支持三页部署 URL 与支持邮箱
- [ ] 提审与上架时间点（打词 Day 0 以实际发布为准）

---

来源：主词点点数据 2026-12-12、竞争格局与分类修正 2026-12-14、定价与杀掉标准 2026-12-12/14、结构照 `notescope-app-store-metadata-EN.md` 第 11/12 节、打法口径照 `opc-aso-strategy-2026-12-12.md`（一次只打一个主词簇）。副词/长尾热度未查，表中已逐项标注待查，未编造数字。
