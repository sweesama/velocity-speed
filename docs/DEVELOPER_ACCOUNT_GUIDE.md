# Velocity 开发者账号申请与商店上架永久指南

> 这份指南已永久保存在你的代码仓库（`docs/DEVELOPER_ACCOUNT_GUIDE.md`）中，换对话、换电脑都不会丢失。
> 针对**中国大陆独立开发者**实测优化，包含 **Google Play Console** 和 **Apple Developer Program（免 Mac 上架方案）** 的完整步骤。

---

## 1. 两大商店开发者账号全景对比

| 维度 | Google Play Console | Apple Developer Program |
| :--- | :--- | :--- |
| **注册费用** | **\$25 一次性买断**（终身有效） | **¥688 / 年**（\$99 / 年，按年续费） |
| **大陆最稳付款方式** | 实体 Visa / Mastercard 双币信用卡（支持美元扣款） | **iPhone 上用 Apple Developer App 走支付宝/微信付人民币** |
| **账号类型建议** | 个人账号（独立开发者直接选这个，无需邓白氏码） | 个人账号（Individual） |
| **身份核验材料** | 身份证或护照 + 可收国际短信手机号 + Gmail | 开启双重认证的 Apple ID + 身份证 + iPhone/iPad 刷脸 |
| **下号审核周期** | 通常 1–3 个工作日（偶尔需补充地址证明） | 通常 1–2 个工作日（App 刷脸最快当天通过） |
| **上架前硬性门槛** | **个人新号必须：12 名测试者 × 连续 14 天封闭测试** | 无需 14 天内测，提交 TestFlight 即可分发，过审直接上架 |
| **Velocity 工程就绪度** | ✅ 已配好 `.github/workflows/mobile-release.yml` 与正式签名 Keystore，可一键出 `.aab` | ✅ 已备齐隐私/支持页与 Capacitor 工程，下号后配 Cloud CI Secrets 即可免 Mac 打 `.ipa` |

---

## 2. Google Play Console 注册与上架全流程（\$25 一次性）

### 2.1 注册前准备清单
- 一个长期稳定使用的 **Gmail** 邮箱（不要用刚注册 1 天的新号，容易触发风控）。
- 一张 **本人实名的 Visa / Mastercard 实体双币信用卡**（⚠️ 切勿使用虚拟卡，极易被封号连坐）。
- **身份证或护照**（用于后续 Google 实名核验）。
- 一个能正常收国际短信的手机号。
- 固定、干净的网络环境（尽量全程用同一个地区节点，不要频繁切换国家）。

### 2.2 个人账号 vs 企业账号（D-U-N-S）
- **选个人账号（推荐）**：Velocity 是独立工具项目，个人账号无需营业执照和邓白氏编码（D-U-N-S），成本最低。唯一区别是新号发布第一个正式版前需要完成「12 人 × 14 天封闭测试」。
- **企业账号**：如果你未来有海外公司主体且想跳过 14 天测试，才考虑企业号（需申请 D-U-N-S 编码，周期 2–4 周）。

### 2.3 注册与身份验证步步拆解
1. 打开 [Google Play Console 注册入口](https://play.google.com/console/signup)，登录你的 Gmail。
2. 选择账号类型：**Personal（个人）**。
3. 按提示填写开发者公开名称（例如 `Velocity Studio` 或个人英文名）、联系邮箱（可用 `sweeyeah@gmail.com`）、手机号、地址信息（用真实拼音地址，和信用卡账单尽量一致）。
4. 勾选开发者协议并点击 **Create account and pay**，用 Visa/Mastercard 支付 **\$25**。
5. 付款成功后进入控制台，按顶部横幅完成 **Verify your identity（身份验证）** 和 **Verify your phone number（手机验证）**，上传清晰的身份证或护照照片。通常 1–3 天通过。

### 2.4 攻克「12 名测试者 × 14 天封闭测试」
个人新账号必须通过此步骤才能点亮“申请正式版发布（Apply for production）”：
1. 在 Play Console 左侧进入 **Test and release → Testing → Closed testing**，新建一个 Track（如 `Founding Beta`）。
2. 上传我们由 GitHub Actions 自动构建好的签名 `.aab` 安装包：
   - 进入 GitHub 仓库 → **Actions** → 运行 **Mobile Release Build** → 下载产出的 `Velocity-Android.aab`。
   - 目前仓库 `sweesama/velocity-speed` 的 4 个 Android 签名 Secrets 已全部配置就绪，打出的包自带正式签名。
3. 创建测试人员邮件列表（Email List）：
   - 利用我们已上线的 [`https://velocitygps.dev/beta`](https://velocitygps.dev/beta) 页面、小红书帖子和朋友群收集 **15–20 个真实 Gmail**（多找几个防中途退出或换手机）。
4. 复制封闭测试加入链接发给测试者，提醒他们：**必须点击接受加入 → 从 Google Play 安装 App → 手机保留至少 14 天并偶尔打开一次**。
5. 连续满 14 天后，Play Console 会出现 **Apply for production** 按钮，如实填写 3 个简短问答（测试渠道、收集的反馈、做的改动），一般 1–3 天获批正式上架。

### 2.5 Play Console 提审必填链接（已上线，直接复制）
- **隐私政策 URL**：`https://velocitygps.dev/privacy`
- **应用官网 / 支持页**：`https://velocitygps.dev/support`
- **Data Safety（数据安全声明）**：选择 **No（不收集任何用户数据、不与第三方共享）**。
- **权限说明**：仅申请精确定位（`ACCESS_FINE_LOCATION`）与粗略定位（`ACCESS_COARSE_LOCATION`），用途为前台实时计算速度与海拔，无后台追踪、无广告 SDK。

---

## 3. Apple Developer Program 注册与免 Mac 上架全流程（¥688/年）

### 3.1 注册前准备清单
- 一个开启了 **双重认证（2FA）** 的 Apple ID（地区建议与中国大陆身份证一致）。
- **本人有效身份证**。
- 一部 **iPhone 或 iPad**（iOS 15+）。
- 支付宝或微信内准备 **¥688**。

### 3.2 中国大陆最稳下号秘籍（避开网页绑卡失败！）
> **关键提示**：千万不要在电脑网页上绑国内银行卡付 \$99，失败率和人工审核率都很高！
> **正确姿势**：全程在 **iPhone** 上操作，走人民币内购通道：

1. 在 iPhone 的 App Store 搜索并下载苹果官方应用 **Apple Developer**。
2. 打开 App → 点击底部 **账户（Account）** → 登录你的 Apple ID。
3. 点击 **立即注册（Enroll Now）**。
4. 按提示填写中文/拼音姓名、联系地址、邮箱、手机号。
5. **实体类型选择「个人（Individual）」**。
6. 按界面指引拍摄身份证正反面并完成人脸识别核验。
7. 核验提交后进入支付环节，直接通过 App Store 使用 **支付宝 / 微信支付 ¥688 / 年**。
8. 通常几小时到 2 个工作日内就会收到苹果的 Welcome 邮件，账号正式激活。

### 3.3 零 Mac / 免装 Xcode 云端打包上传 TestFlight & App Store 方案
你不需要买 Mac 电脑，也不用自己装几十 GB 的 Xcode！下号后按下面 4 步接通云端打包（GitHub Actions `macos-latest` 或 Codemagic 免费额度）：

1. **创建 App ID（Bundle Identifier）**：
   - 登录 [developer.apple.com](https://developer.apple.com/account) → **Certificates, Identifiers & Profiles → Identifiers → `+`**。
   - 选择 **App IDs → App**，Description 填 `Velocity`，Bundle ID 选 Explicit 并填 `dev.velocitygps.app`（与项目配置一致）。
2. **创建 App Store Connect 应用记录**：
   - 登录 [appstoreconnect.apple.com](https://appstoreconnect.apple.com/) → **Apps → `+` → New App**。
   - 平台选 iOS，名称填 `Velocity`，主语言选 English (U.S.) 或 Simplified Chinese，Bundle ID 选刚才创建的 `dev.velocitygps.app`，SKU 填 `velocity-ios-001`。
3. **生成 App Store Connect API Key（免密码云端上传凭证）**：
   - 在 App Store Connect 顶部点 **Users and Access → Integrations → App Store Connect API → Generate API Key**。
   - 名称填 `Velocity Cloud CI`，权限选 **App Manager**。
   - 生成后立刻下载 `.p8` 私钥文件（**只能下载一次，务必妥善备份！**），同时记下 **Issuer ID** 和 **Key ID**。
4. **接入云端构建（二选一）**：
   - **方案 A（推荐 · GitHub Actions `macos-latest` + Fastlane）**：把 API Key（`.p8` Base64）、Key ID、Issuer ID、证书与描述文件填入仓库 Secrets，由云端 macOS Runner 自动签名、打包 `.ipa` 并推送到 TestFlight。
   - **方案 B（更可视化 · Codemagic）**：连接 GitHub 仓库 `sweesama/velocity-speed`，填上述 App Store Connect API Key，勾选 **Automatic Code Signing**，点一下 Start Build 即可全自动构建并直传 TestFlight（每月自带 500 分钟免费 macOS 构建额度）。

### 3.4 App Store 提审合规必填项（已上线，直接复制）
- **Support URL（技术支持）**：`https://velocitygps.dev/support`
- **Privacy Policy URL（隐私政策）**：`https://velocitygps.dev/privacy`
- **Marketing URL（官网）**：`https://velocitygps.dev/`
- **App Privacy（隐私营养标签）**：选择 **Data Not Collected（不收集数据）**。
- **定位权限说明**：仅在使用期间（When In Use）读取 GPS 速度与海拔，零后台常驻。
- **给审核员的备注（Review Notes）示例**：
  > Velocity is an offline-first GPS speedometer, WGS84 geometric altimeter, and windshield optical HUD. No account or login is required. Because indoor reviewers may not have moving GNSS signals, you can also test the UI states and speed cards inside the app directly. All calculations remain strictly on-device with zero data collection.

---

## 4. 建议推进顺序与时间表

1. **本周（Day 1）**：优先注册 **Apple Developer（App 内支付宝 ¥688）** + **Google Play Console（\$25 信用卡）**，两个审核可以并行走。
2. **下号后（Day 2–3）**：
   - Android：从 GitHub Actions 下载 `Velocity-Android.aab` 上传 Google Play 封闭测试，开启 **12 人 × 14 天** 倒计时（同步从 `velocitygps.dev/beta` 与小红书招募）。
   - iOS：在 App Store Connect 建应用 + 导出 `.p8` API Key，配置云端打包直推 **TestFlight**，苹果用户马上就能装原生版。
3. **第 17–20 天**：Google Play 申请正式发布过审、App Store 提交正式版审核，双端商店全面上线；官网继续保留 Android 直装 APK 作为国内免商店通道。
