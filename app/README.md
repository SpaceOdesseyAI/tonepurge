# TonePurge uni-app 工程

HBuilderX 打开本目录（`app/`）即可打包。Vue 3 uni-app，本地音频 + 内置 appleiap，无后端。

## 占位项（ASO 回传后替换，替换前不能提审）
| 占位 | 位置 | 替换为 |
|---|---|---|
| `__UNI__TONEPURGE_PLACEHOLDER` | `manifest.json` appid | HBuilderX 重新获取的 uni-app appid |
| `com.yuchetech.tonepurge` | `manifest.json` ios.bundleIdentifier、`common/config.js` BUNDLE_ID | ASO 回传的 Bundle ID |
| 产品 ID `tonepurge.pro.weekly2/yearly2/lifetime` | `common/config.js` | 已与 App Store Connect 创建结果逐字核对 |
| 条款/隐私 URL `example.com/...` | `common/config.js` | 三页部署后的公开 URL |
| 图标 | `static/icon-1024.png` + `static/icons/iphone-*.png` | 已按 1024/180/120/87/80/60/58/40 正确尺寸配置 |

## Day-1 验证门（猫哥真机，先过再铺量）
1. 165 Hz 排水：真机扬声器出声（不走听筒）、静音开关打开仍可听、循环无爆音/断点、音量渐强正常、停止立即静音。
2. 沙盒 IAP：`requestProduct` 拉到周/年/终身三档真实本地化价格，三档未齐时付费墙禁止结账；年付试用、周付、终身各买一次成功解锁；恢复购买可用。控制台 `[TonePurge IAP]` 摘要须回传核对：商品 ID 是否在 `payment.productid`、`transactionState` 实际值、`transactionDate` 原始格式与时区、交易 ID/票据是否存在；交易 finish 后不重复弹窗，未知/无效交易不得被 finish。
3. 若音频路由失败：备选 UTS AVAudioEngine 插件（本地 Xcode），排期 +1 天，先回报再动手。

## 打包清单（猫哥）
- [ ] **先在 HBuilderX 的 manifest 基础配置里“重新获取”真实 DCloud appid**；仓库里的 `__UNI__TONEPURGE_PLACEHOLDER` 只是占位，未登记到 DCloud，不能直接云打包/制作自定义基座。Bundle ID 已填 `com.yuchetech.tonepurge`；Payment + appleiap + iOS inAppPurchase capability 已预置，核对即可
- [ ] 证书/描述文件签名，云打包或离线打包出 IPA
- [ ] TestFlight 内测，用户真机体验
- [ ] 沙盒账号测三档购买/恢复（沙盒账号只在付款弹窗登录，不作主 Apple ID）
- [ ] 真机截图替换 `store/assets` 版式示意稿（同版式，UI 与提审构建一致）
- [ ] 审核录屏：引导 → 免费排水 → 付费墙 → 购买/恢复路径完整可见

## 结构
- `pages/clean` 大圆形清洁按钮 + 模式卡（情境锁定）/ `pages/test` 左右声道 / `pages/history` / `pages/settings`
- `pages/onboarding` 个性化问题引导 → `pages/paywall` 强付费墙（合规条款齐全，见 PRD 第 4 节）
- `common/audio.js` 音调播放（playback 音频会话、音量渐强；勿给只读 obeyMuteSwitch 赋值）/ `common/iap.js` appleiap / `common/store.js` 本地存储 / `common/config.js` 占位与模式表
- `static/audio/*.wav` 预生成音调（165 Hz / 除尘 / 深度 / 扫频 / 左右声道）

## 打包运行不起来时先回传
不要只说“包有问题”。请回传：失败阶段（编译/云打包/安装/启动白屏/闪退）、HBuilderX 版本、运行方式（标准基座/自定义基座/云打包 IPA/TestFlight）、完整报错截图或控制台日志、manifest 里是否已换成真实 DCloud appid、证书与描述文件是否匹配 `com.yuchetech.tonepurge`。

2026-12-16 Muse 已用 uni-app Vue3 编译器对 `app/` 做 app-ios 构建验证，代码可编译；同时修复 manifest：`versionCode` 改为数字 100、补齐各尺寸 iOS 图标、开启 iOS inAppPurchase capability，并补标准 `index.html`。
