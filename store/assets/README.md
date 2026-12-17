# TonePurge 图标与宣传截图（2026-12-14 生成）

视觉：Stitch 融合版方向——浅色 Apple HIG、深红/crimson 主色、大圆形清洁按钮、iOS 原生感；premium 工具定位。
全部代码绘制（`generate_assets.py`，PIL），文字准确无拼写错误；改文案后重跑脚本即可。
红线已守：无 #1/best、无保证修复、无 iPhone Duo 宣称、无假社会证明数据。

## 图标
| 文件 | 尺寸 | 说明 |
|---|---|---|
| `icon-1024.png` | 1024×1024 | App Store 上传规格：PNG、无透明（RGB）、无圆角、无文字。已定稿（2026-12-14 用户选 Stitch 方案 02）：深红底 + 手机底部扬声器格栅特写，一颗大水滴从格栅孔排出 + 白色声波弧线；满幅方形无圆角无白边，小尺寸语义直白，在同类蓝/黑底图标中靠高饱和红底跳出来。旧版图标与 A/B/C 候选已删除 |
| `icon-180.png` | 180×180 | 预览（@3x 桌面图标量级） |
| `icon-120.png` | 120×120 | 预览（@2x / 搜索结果量级） |

图标已定稿（方案 02）；占名若失败改名，图标无文字不用重做。

## 宣传截图（示意稿，真机截图后同版式替换）
`screenshots-1179x2556/` 为 1179×2556（App Store Connect 必填的 iPhone Dynamic Island 中尺寸槽位，ASO 2026-12-17 后台确认），`screenshots-6.9/` 为 1320×2868（大尺寸），`screenshots-6.7/` 为 1290×2796（同一版式缩放）。
上传时以 App Store Connect 当时要求为准；元数据文件第 5 节要求真机实拍，**本套为版式示意稿**：
猫哥出 TestFlight 后按下面每张的界面状态真机截图，替换手机框内 UI，标题/副标题版式保留（改 `generate_assets.py` 里 `ui_*` 函数或直接套版）。

| # | 标题 | 副标题 | 界面状态 |
|---|---|---|---|
| 01 | You get what you pay for. | Precision-tuned speaker cleaning. Built like a tool, not a toy. | 首页：大圆形 Clean 按钮 + 模式卡（Water Eject FREE / Dust·Deep PRO） |
| 02 | Water in your speaker? Eject it. | Guided 165 Hz water-eject mode with timer and haptics. First session free. | 排水运行中：进度环、165 Hz、倒计时、Stop |
| 03 | More than one generic tone. | Purpose-built modes for water, dust and deep cleaning, plus a full frequency sweep. | 五个模式列表 + 历史 |
| 04 | Hear left. Hear right. | Stereo channel test to check each speaker after cleaning. | 声道测试 L 播放中 / R 待播 |
| 05 | Safe by design. | Guided volume ramp-up, clear timers, stop anytime. No guesswork. | 音量渐强柱状 + 安全清单 + Stop |
| 06 | Annual, or pay once for lifetime. | Your choice. One-time lifetime available — no subscription required. | 付费墙首屏：年 $19.99 BEST VALUE 默认选中、终身 $34.99 一次性、周 $4.99，试用/取消/恢复购买文案可见 |

## 待替换 / 待核对
- [ ] 真机截图替换手机框内 UI（猫哥 TestFlight 后），截图 UI 须与提审构建一致（Guideline 2.3）
- [ ] 付费墙截图价格/试用与 App Store Connect 三档 IAP 逐项对齐（年 $19.99/3 天试用、周 $4.99、终身 $34.99 非消耗型）
- [x] 图标已定稿（Stitch 方案 02，2026-12-14）；旧版与候选已删除
- [ ] 必填槽位为 iPhone Dynamic Island 中尺寸 1179×2556（或 1206×2622），已生成 screenshots-1179x2556/；6.9 大尺寸为可选
