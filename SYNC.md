# SYNC — TonePurge 协作状态

更新：2026-12-16（IAP P0/P1 审计修复已完成；Terms/Privacy/Support 公开 URL 仍待部署回传，猫哥待真机沙盒验证）

## 状态：重启，先行开发（2026-12-15 用户决定，两个方向都做，TonePurge 第一、MeowWoof 第二）
- 2026-12-14 下午因 ASO 同事反馈 speaker cleaner 拥挤、打词不好做而暂停；2026-12-15 ASO 同事判断宠物翻译方向不如 TonePurge：美区娱乐畅销榜前 100 无任何猫狗翻译产品，赚钱未被证明；而扬声器清洁头部在美区音乐畅销榜在榜（2026-12-15 查 Water Eject 第 47、Speaker Cleaner: Eject Water 第 74），赚钱已被证明。TonePurge 本地音频、无后端、无 AI 成本，执行更快，故重启先行。
- 拥挤问题不回避：上线后 ASO 打 speaker cleaner 的排名效果实测，30 天止损（主词未进前三或日下载 <100 停掉）。

## 已定
- 方向 speaker cleaner，主词点点美区 6160/47；拥挤度已知，上线实测排名效果，30 天止损。
- 名称 TonePurge: Speaker Cleaner Hz，App ID 6847550234、Bundle ID com.yuchetech.tonepurge 已由用户建好（2026-12-15）。
- 主分类 Music、副分类 Utilities（分类榜只按主分类计）。
- 定价周 $4.99（无试用，锚点）/ 年 $19.99（3 天试用，全功能不限次）/ 终身 $34.99；不打价格战，premium 定位。2026-12-15 用户确认先按现价与现试用结构跑数据，不改。元数据已按全字段索引原则重排（关键词 100/100、推广 168/170、描述埋 speaker cleaner 精确短语、IAP 显示名压到 30 字符内带主词）。
- uni-app，Muse 写完整工程，猫哥打包/签名/TestFlight/真机，ASO 同事管后台/元数据/提审/打词。

## 本次推送
- 上架资料包（英文元数据 + 中文对照）、隐私/条款/支持三页草稿、开跑清单。
- 图标已定稿（2026-12-14 用户选 Stitch 方案 02：手机底部格栅排水，深红底），store/assets/icon-1024.png；旧版图标与 A/B/C 候选已删除。宣传截图为版式示意稿，真机后替换。
- ASO 方案已入 store/tonepurge-aso-plan.md（关键词分层、14 天打法、30 天杀掉标准、待 ASO 回传清单）。

## 待办（按负责方）
- ASO 同事：占名结果/App ID/Bundle ID、标题关键词点点复核、三档 IAP 创建、三页部署 URL、提审打词。
- 猫哥：打包排期、TestFlight、IAP 沙盒、真机音频验证、真机截图。
- Muse：uni-app 工程已交付（`app/`，Bundle ID 已替换，产品 ID/URL 待 ASO 回传替换）；后续真机截图套版、数据表。PRD 已建 `docs/tonepurge-prd.md` 为现行依据；旧 checklist/store-copy-draft 已标注被取代；原型已更新为 TonePurge、无假社会证明，仅作视觉参考，以 PRD 和代码为准。
- 用户：真机体验、发布时间拍板。

## 验证标准
上架 30 天主词进前三且日下载 >100，不过停掉转 antique identifier。

## 代码检查结论（2026-12-15，独立检查，未真机验证）
已修复：免费排水改为开始即消耗（防 59 秒停掉重开无限白嫖）；运行中禁止切模式/重复启动（防计时与历史错位、双计时器）；音频 onError 处理 + play 后重设音量；wav 循环端点 20ms 渐变去爆音；购买校验 productid；Pro 权益带本地到期（周 7 天/年 365 天/终身无限），恢复购买按 transactionDate+周期算到期，过期订阅不再永久解锁；付费墙删掉未实现的"到期提醒"宣称；购买防连点；plus 未定义时链接兜底。JS/Vue 脚本 node --check 与 JSON 校验全过。
待猫哥真机：扬声器路由/静音开关/循环听感；appleiap API 表面（requestProduct/requestPayment/finishTransaction/restoreCompletedTransactions 及 transactionDate 字段名）与 HBuilderX 版本核对；tabBar 无图标显示；图标各尺寸生成。占位项未改（Bundle ID/appid/产品 ID/URL）。
剩余风险：无后端收据校验，本地权益可被改机/重装影响，订阅续费靠恢复购买刷新到期；v1 可接受，量起来后考虑服务端校验。

## 2026-12-15 晚间状态
- 用户本人已建 Bundle ID com.yuchetech.tonepurge 与 App（Apple ID 6847550234），名称已改 TonePurge: Speaker Cleaner Hz、副标题 Free Smart Cleaner for iPhone、类别 Music 主 Utilities 副。
- 明天：ASO 同事继续填元数据、建三档内购回传产品 ID、部署隐私/条款/支持 URL；猫哥真机测音频 A 组。用户先休息。
- 2026-12-16 内购三档已建好（准备提交，未提交审核）：yearly2 自动续订 $19.99/年 3天试用、weekly2 自动续订 $4.99/周无试用、lifetime 非消耗 $34.99；家人共享三档全关。原 yearly 建成非消耗型、原 weekly 家人共享误开，均已删除作废，代码 ID 已同步 yearly2/weekly2。

## 2026-12-16 IAP P0/P1 审计修复
- 已修复：购买/恢复按 uni-app Transaction 结构读取 `payment.productid`，商品不匹配、未知商品、缺交易 ID/票据、订阅缺有效交易日期时 fail-closed 且不 finish。
- 已修复：购买设置 `manualFinishTransaction: true`，校验并写入权益后才 finish；恢复只 finish 已成功处理的已知交易，未知/无效交易保留重试。
- 已修复：恢复区分 owned/none/error；none 不把未过期本地权益当作已撤销，只清已过期订阅标记；error 保留权益。自动恢复防并发、6 小时节流，到期跨越后允许刷新；年付试用资格不符时，第 3 天后恢复可延长为年付权益。
- 已修复：价格只用 Apple `requestProduct` 返回值并按 `pricelocal` 本地化；三档价格未全部加载时禁止结账，可点击重试。控制台输出 `[TonePurge IAP]` 商品与交易摘要（不输出票据），供猫哥沙盒核对字段。
- 仍阻断提审：Terms/Privacy/Support 三页尚未部署回传公开 URL，`app/common/config.js` 仍为 example.com 占位；拿到 URL 后必须替换代码并同步 App Store Connect。uni-app appid 仍待猫哥在 HBuilderX 重新获取真实 DCloud appid。

## 2026-12-16 打包问题排查
- 猫哥反馈“包有问题，运行不起来”，但尚未回传具体报错/阶段。Muse 复查 `app/`：JS/Vue/JSON 静态检查通过，并用 uni-app Vue3 编译器完成 app-ios 构建，业务代码本身可编译。
- 已修复打包配置问题：manifest 所有 iOS 图标槽位原先都指向同一张 180px 图，现已生成并配置 1024/180/120/87/80/60/58/40 正确尺寸；`versionCode` 由字符串改为数字 100；补 iOS `inAppPurchase` capability；补标准 `index.html`。
- 当前最明确的打包阻断仍是 DCloud appid 占位：`__UNI__TONEPURGE_PLACEHOLDER` 未在 DCloud 登记，猫哥必须在 HBuilderX manifest 基础配置中登录 DCloud 后“重新获取”真实 appid，再云打包/制作自定义基座。若换 appid 后仍失败，必须回传失败阶段、HBuilderX 版本、运行方式、完整报错/日志及证书描述文件与 Bundle ID 匹配情况，不能只报“运行不起来”。

## 2026-12-17 TestFlight 首测与音频修复
- 猫哥已发出 TestFlight 邀请，用户已安装；用户报告订阅测试正常，但首页点击 Clean 没反应、没声音。
- 根因定位：`app/common/audio.js` 给 uni-app App 运行时只读的 `obeyMuteSwitch` 赋值，严格模式下在 `play()` 前抛错，按钮状态也来不及切换。已删除该赋值（App 运行时默认 `playback` 音频会话，静音开关下仍应出声）；错误监听改为设置 `src` 前注册，并加 `[TonePurge Audio]` 日志；Clean/Test 启动异常时回滚免费次数/状态并弹提示。
- 待猫哥拉最新代码重新打包出 TestFlight 后复测：Clean 按钮变 Stop 并倒计时、底部扬声器出声、静音开关下可听、停止立即静音；若仍无声，回传 `[TonePurge Audio]` 日志（含 MediaError errCode）。

## 2026-12-17 真机音频 MediaError -5 根因与修复
- 用户真机复测：Clean 点击后报 `MediaError -5`（`/static/audio/deep.wav`、`sweep.wav`），并再次出现 `TypeError: Attempted to assign to readonly property`。
- 真机排查结论：`TypeError` 来自旧调试包/旧 bundle 残留（当前源码已无只读属性赋值；Clean 的 `selectMode/toggleMain/start/stop` 与 `playTone` 全链路已加 try/catch，在设备上逐项执行无异常）。
- `MediaError -5` 根因：HBuilderX App 运行时的 `uni.createInnerAudioContext()` 先 `plus.audio.createPlayer('')`，之后再赋 `audio.src`；在该 iOS 设备/基座上，空 src 创建后再赋值固定触发 `IO错误 -5`（本地 WAV、AAC m4a、HTTPS 均复现）。`plus.audio.createPlayer({ src, loop: true, volume, autoplay: false })` 在创建时传入真实 `file://.../_www/static/audio/...` 路径可正常 `play`。
- 修复：`app/common/audio.js`（及同步调试工程 `lishuo-xiangmu2/common/audio.js`）App 端改用 `plus.audio` 直接创建播放器（本地路径经 `plus.io.convertLocalFileSystemURL('_www')` 解析）；音量渐变改用原生 `player.setStyles({ volume })`（赋 `player.volume` 只写 JS 属性，不影响原生音量）；`setSessionCategory('playback')` 在 `play()` 前调用；`stop()` 后 `close()`；循环由 `loop: true` 提供，不在 `ended` 时停止；Web/H5 分支保留 `uni.createInnerAudioContext` 兜底。
- 真机验证（诊断基座自动同步）：`play` 事件触发、无 error；播放位置 2.5s=2.35s、6.5s=0.15s（已循环）、8.5s=2.15s 且 `paused=false`；音量渐变 `getStyles().volume` 0.15→0.83；连续 3 次启停无报错。
- 待办：重新打 versionCode 112 的 TestFlight 包并上传后真机复测（旧 build 111 不含此修复）。

## 2026-12-17 云打包 112 校验失败（uni统计被 HBuilderX 写回）
- 校验失败 2 项：`DCLOUD_UNISTATISTICS` 存在、`uni统计代码残留=1`。解开 112 IPA 对比 111 发现，112 的 `www/manifest.json` 丢了 `"uniStatistics":{"enable":false}`，Info.plist 因此被云打包写入 `DCLOUD_UNISTATISTICS=true` 并把 uni 统计运行时编入。
- 根因：HBuilderX 图形界面保存/迁移 manifest 时按勾选状态重写了 `lishuo-xiangmu2/manifest.json`（13:38:22，打包前），删掉了 `uniStatistics.enable=false`、`infoPlist.ITSAppUsesNonExemptEncryption=false`、`capabilities.inAppPurchase=true`，并把图标路径改成 `unpackage/res/icons/...`。
- 处理：`tools/sync-manifest.sh` 从权威 `app/manifest.json` 恢复调试工程 manifest 并断言关键字段；已恢复。恢复后不要在 HBuilderX 里打开/保存 manifest 页面，直接 发行 → 云打包；每次打包前可先跑一次该脚本，打完后先跑 `./tools/verify-ipa.sh`，27/27 通过再 altool 上传。
- 注意：同一 versionCode 112 未成功上传过，可直接重打 112（无需再 bump）。

## 2026-12-17 版本号自动递增
- `tools/sync-manifest.sh` 改为默认自动把 `app/manifest.json` 的 `versionCode` +1 后再同步到 `lishuo-xiangmu2/manifest.json`（`--no-bump` 仅同步不加号），从机制上保证每次重新打包都是新的 CFBundleVersion，避免苹果 409。
- 当前 `versionCode` 已升到 113（112 未上传且校验失败，作废）；下次打包前运行 `./tools/sync-manifest.sh` 若又加一次为 114，同样有效，只要比上一包大即可。
- 指南 md 与线上 `ios-signing-guide.html` 已同步更新。

## 2026-12-17 IPA 版本号仍是旧值（快速安心打包）
- 现象：manifest 113、IPA 内 `www/manifest.json` 也是 `{code:113}`，但 `Info.plist CFBundleVersion=112`，校验 `[02/27]` 失败。
- 根因：HBuilderX 云打包勾选了「快速安心打包」（日志 `lpkg`/`ios fastmode: true`）。它把 `Set :CFBundleVersion 113` 写到 `Payload/HBuilder.app/Info.plist`，而最终 App 目录是 `Payload/UNIA69F6DE.app`，补丁没落在目标 Info.plist 上，沿用旧基座版本（111/112）。13:46、14:00 两次复现；13:38 的正确 112 来自传统云打包（`rpkg`）。
- 处理：云打包对话框取消勾选「快速安心打包」，走传统云打包；manifest 当前 113 无需再改（若再跑 sync-manifest.sh 会变 114，同样有效）。已写入指南 8.1 与线上文档。
