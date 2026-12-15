# TonePurge PRD（2026-12-15，现行版）

> 本文件为现行产品依据，取代旧 checklist 与 store-copy-draft 中的过期信息（SonicClear 旧名、暂停状态等）。原型 artifact 仍是 SonicClear 旧名 + 演示社会证明，仅作视觉参考，以本 PRD、元数据文件与 `app/` 代码为准。

## 1. 状态与定位
- 2026-12-15 用户决定：TonePurge 与 MeowWoof 两个方向都做，**TonePurge 先行**（本地音频、无后端、无 AI 成本，执行最快；扬声器清洁头部在美区音乐畅销榜在榜，赚钱已被证明），MeowWoof 第二。
- 产品：iPhone 扬声器清洁工具——排水、除尘、深度清洁、频率扫频、左右声道测试。英文界面，浅色 Apple HIG + crimson 主色。
- 定位：premium 工具，不打价格战。"You get what you pay for. Built like a tool, not a toy."
- 分类：主 **Music**、副 **Utilities**（分类榜只按主分类计）。
- 主词：`speaker cleaner`（点点美区 6160/47）。标题 `TonePurge: Speaker Cleaner Hz`，副标题 `Free Smart Cleaner for iPhone`，关键词栏 100/100、推广文本 167/170、描述自然分布高热词（详见 `store/tonepurge-app-store-metadata-EN.md`）。覆盖词按头部产品高热词（>4605）选；商标/品牌词（airpods、instagram、cleartune、claro）与无关词（virus cleaner）不覆盖。

## 2. 功能（v1）
五模式，本地预生成 wav + `uni.createInnerAudioContext` 循环播放，`obeyMuteSwitch=false`，不用 UTS 原生插件，无后端、无账号、离线可用：
| 模式 | 频率 | 时长 | 层级 |
|---|---|---|---|
| Water Eject 排水 | 165 Hz | 60s | 免费一次完整会话，之后 Pro |
| Dust Clean 除尘 | 240–400 Hz 扫频 | 45s | Pro |
| Deep Clean 深度 | 120–1200 Hz 扫频 | 90s | Pro |
| Frequency Sweep | 20 Hz–20 kHz | 60s | Pro |
| Stereo Test 左右声道 | 440 Hz 分声道 | 手动停 | Pro |

页面：个性化引导（问题选择）→ 付费墙 → Clean / Test / History / Settings 四 Tab。音量渐强、安全提示、计时、震动、随时停止。本地存储免费次数、Pro 状态、历史、设置。
红线：不保证修复硬件；无假社会证明（无真实数据不放）；iPhone Duo 优化宣称须真机适配确认后才可用。

## 3. 定价（2026-12-15 用户确认先按此跑数据）
- 周 $4.99，**无试用**，锚点价（`tonepurge.pro.weekly`）
- 年 $19.99，**3 天免费试用、试用期全功能不限次**，默认选中 Best Value（`tonepurge.pro.yearly`）
- 终身 $34.99 一次性非消耗型，不在订阅组，付费墙首屏同屏可见（`tonepurge.pro.lifetime`）
- 免费层：一次完整排水；其余模式情境锁定，点锁定模式弹付费墙。

## 4. 付费墙转化设计（保障苹果审核前提下最强引导）
- 个性化引导先问问题（进水/除尘/音量变小/检查），付费墙标题按场景与触发来源变化（锁定模式名、免费排水完成后的高光时刻）。
- Free vs Pro 对比表、试用时间线（今天 $0 → Day 2 提醒 → Day 3 开始计费）、年付默认选中放大 + Best Value/省 92% 徽标、终身同屏可见、CTA 随所选档位变化并注明"今天不收费/随时取消"。
- 首次关闭挽留弹窗重申 3 天试用价值。**延长试用（7 天）offer 须 ASO 在 App Store Connect 配置确认后文案才可承诺**，配置未核实前不承诺无法兑现的权益。
- 合规红线（Guideline 3.1.2）：订阅价格、试用、自动续费、取消路径（设置 > 订阅）、恢复购买、条款/隐私链接必须存在且可达；排版可以低调不抢眼，**绝不能隐藏或误导**。关闭按钮清晰可见。
- 触发点：引导完成、点锁定模式、免费排水完成、设置页升级入口。

## 5. 分工与占位项
- 用户：决策，已把占名转发话发给 ASO 同事。
- ASO 同事：开发者后台建 Bundle ID、App Store Connect 占名（TonePurge，占不到备选 PurgeTone → GrilleTone）、建三档 IAP、部署隐私/条款/支持三页、上线打主词。**App ID / Bundle ID 待回传**，代码中为占位（`com.placeholder.tonepurge`、`__UNI__TONEPURGE_PLACEHOLDER`、条款/隐私 URL 占位），回传后替换。
- Muse：uni-app 工程（`app/`）、元数据、材料。
- 猫哥：HBuilderX 打包/签名/TestFlight/沙盒 IAP/真机验证（见 `app/README.md` Day-1 验证门）。

## 6. 验证与止损
- Day-1 门：165 Hz 真机扬声器出声（非听筒）、静音开关下可听、循环无爆音；沙盒拉到三档价格。代码交付 ≠ 可上架，以猫哥真机验收为准，未真机验证前不宣称通过。
- 上线 30 天止损：主词 `speaker cleaner` 进前三 **且** 日下载 >100，两条都满足才继续；否则停掉转下一方向。
