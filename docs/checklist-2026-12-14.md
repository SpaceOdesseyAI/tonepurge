> ⚠️ 已被取代（2026-12-15）：本文含 SonicClear 旧名/暂停状态等过期信息，仅作历史记录。现行依据：`docs/tonepurge-prd.md` + `store/tonepurge-app-store-metadata-EN.md` + `app/` 代码。

# Speaker Cleaner 周一开跑清单（2026-12-14，修正版）

用户 2026-12-12 拍板：融合版（Stitch 视觉 + 强付费墙）本周开发上架。
⚠️ 原暂定名 **SonicClear 已被同类占用**（SonicClear: Speaker Cleaner，id6756390704），
用户 2026-12-14 定名标准：ASO 收录覆盖与同类品牌词热度优先，其次好记好理解。按此选 **TonePurge**（见下），占名成功后生效；占不到再换候选。
定名之前：不建订阅 ID、不转发带旧名的消息、不开工写带品牌名的代码。

## 今天的顺序（按依赖关系，别跳步）

1. **定新名 TonePurge**（用户标准：ASO 覆盖/热度优先，其次好记）
- 品牌词本身新词热度为零，拼的是拆词收录：标题驼峰自动拆 tone+purge，tone 是同类相关搜索词且排标题首位权重最高；PurgeTone 同词但 purge 占首位且近 PureTone/PurgeWave；GrilleTone 的 grille 热度低、拼写易错。
- 标题建议 TonePurge: Speaker Cleaner Hz（29字符，加 hz 词）；副标题 Water Eject, Dust & Sound Test（30字符，与标题零重复）；关键词栏草稿 frequency,generator,vibration,muffled,grill,earpiece,volume,boost,fix,remove,wet,lint,stereo,sweep（98字符）。朋友按点点数据复核后定稿。
→ App Store Connect 建 App 占名 TonePurge，以占名结果为准，占不到依次换 PurgeTone / GrilleTone。
2. **建订阅 ID**（占名成功后，ID 里带新名小写）：
- 周付 $4.99（锚点价）
- 年付 $19.99，默认选中、标 Best Value，3 天试用
- 终身 $34.99（一次性，非订阅）
- 付费墙关闭挽留：7 天试用出口 offer
3. **开发路线已确认（2026-12-14）**：uni-app（同 NoteScope 栈），Muse 直接写完整工程
（预生成音频 + InnerAudioContext + 内置 appleiap，无 UTS 原生插件），
Antigravity 只做本地编译/调试兜底，猫哥负责打包/签名/IAP 沙盒/真机。
启动条件：ASO 同事确认 speaker cleaner 打前三成本/维持 OK + TonePurge 占名成功。
苹果后台主要由 ASO 同事操作（占名/订阅/文案/提审/打词）；主分类 Music、副分类 Utilities（2026-12-14 修正：分类榜只按主分类计，赚钱头部在音乐畅销前100，工具畅销门槛过高进不去；副分类只帮搜索收录）。
宣传加 iPhone Duo 新机型优化点（截图/描述，功能须真实适配）。公开 GitHub 仓库同 NoteScope 模式，密钥不入库。
验证标准：上架 30 天主词进前三且日下载 >100，不过停掉转古董鉴定。
4. **转发猫哥**（占名成功后发，见下）。
5. **转发 ASO 朋友**（见下）。
6. **商店文案换名定稿**：`sonicclear-store-copy-2026-12-12.md` 全局替换品牌名，
保留品质定位（You get what you pay for / built like a tool, not a toy）和年付/终身双选展示。
标题「TonePurge: Speaker Cleaner」26–27 字符，主词权重不丢。
7. **数据表建好**（上架前先建，上架当天开始记）：
日期 | 曝光 | 产品页浏览 | 下载 | 试用开始 | 付费转化 | 收入 | 每下载收入 | 退款 | 主词排名
重点看：试用→付费转化、每下载收入；和 NoteScope 同表口径，方便横向比。

## 转发猫哥（占名成功后发）
猫哥，本周首发扬声器清洁TonePurge: Speaker Cleaner，融合原型已定稿（Stitch 视觉 + 强付费墙）。
无 AI 无后端，本地音频：165Hz 排水、除尘、深度扫频、声道测试、历史、设置。
付费墙照原型：年 $19.99 默认 Best Value、周 $4.99、终身 $34.99、关闭挽留 7 天试用。
uni-app 开发，麻烦确认 2–3 天出 TestFlight 包的时间，IAP 沙盒一起测，签名和真机验证靠你。

## 转发 ASO 同事（现在就发，一条含确认+占名+订阅）
本周首发扬声器清洁 TonePurge: Speaker Cleaner Hz，主词 speaker cleaner 点点美区 6160/47（七麦 6438/50），
自然第 1 名变现极弱、第 2 名 Clear Wave 收入 >$1 万/月且进美区音乐畅销前 100。
麻烦你确认三件事：1）主词打进前三的成本和维持方式，值不值得打；2）标题/副标题/关键词覆盖
（草稿标题 TonePurge: Speaker Cleaner Hz，副标题 Water Eject, Dust & Sound Test）；
3）确认可打后请在后台占名 TonePurge 并建订阅：周 $4.99、年 $19.99（3 天试用）、终身 $34.99，
主分类 Music、副分类 Utilities（2026-12-14 修正：分类榜只按主分类计，赚钱头部在音乐畅销前100，工具畅销门槛过高进不去；副分类只帮搜索收录）。占名结果和 App ID 发我，我们这边立即开工开发，上架后立即打词。

## 今天另外两条线（不用你操心，我盯着）
- 09:49 NoteScope 美区搜索收录复查（周六发布，今早已超 24 小时窗口；
若仍未收录，下一步是核对 App Store Connect 关键词字段和 Availability 地区）。
- 13:42 起 163 邮箱苹果邮件检查（小商家计划决定也在这个通道，明天 12-15 有专门跟进）。

## 还没定的（不阻塞今天开跑）
- NoteScope 后端 DeepSeek 直连切换：等你点头，社交引流在此之前先 hold。
- NoteScope 条款/支持页重新部署：等同事。
