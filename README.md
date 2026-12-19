# Helpwish

## 帮付 · 互助心愿墙

一个互助平台：有需要的人发布需要付钱的物品，愿意帮忙的人浏览、认领，并直接替对方付款。

- 支持简体中文、English、Español、日本語、한국어，右上角切换。
- 金额统一用美元（USD）。
- 任何人都能浏览；用 **Google 账号登录** 后可以发布、认领、付款、确认收到。
- 物品的钱由帮忙的人直接付给商家或对方，平台不经手；平台只按物品金额收取 **1% 手续费**，帮付人付到管理员在“平台管理”里填写的收款方式，管理员可以标记手续费已到账。

流程：发布需要 → 有人认领（“我来帮付”）→ 进入 **PayPal 付款页**（第一步付物品的钱给发布者，第二步付 1% 手续费给平台，第三步点“我已付款”）→ 发布者确认收到。

付款页的网址是 `…/#pay-<需求ID>`。PayPal 按钮只是跳到 PayPal 官网付款的链接：填 PayPal.me 用户名会生成 `paypal.me/用户名/金额USD`，填 PayPal 邮箱会生成 PayPal 付款链接。

### 文件

| 文件 | 用途 |
| --- | --- |
| `index.html` | 网站本体（GitHub Pages），用 Firebase 做 Google 登录和数据库 |
| `firebase-config.js` | 你的 Firebase 项目配置（需要自己填） |
| `firestore.rules` | 数据库安全规则：谁能读、谁能改什么 |
| `claude-artifact.html` | 在 Claude 页面里运行的旧版本（用 Claude 账号登录） |

### 上线步骤（大约 15 分钟）

1. **创建 Firebase 项目**：打开 <https://console.firebase.google.com>，用你的 Google 账号登录，点“添加项目”，按提示建好（Google Analytics 可以关掉）。
2. **添加网页应用**：项目首页点 `</>`（网页）图标，起个名字，注册。页面会显示一段 `firebaseConfig = {...}`，把里面的值复制到本仓库的 `firebase-config.js`，替换掉 `YOUR_...`。
3. **打开 Google 登录**：左侧 **Authentication → 开始使用 → Sign-in method → Google → 启用**，填一个支持邮箱，保存。
4. **允许你的网址登录**：**Authentication → Settings → Authorized domains → Add domain**，填 `j20231014-glitch.github.io`。
5. **创建数据库**：左侧 **Firestore Database → 创建数据库**，选离用户近的位置，选“生产模式”。建好后打开 **规则（Rules）** 标签，把本仓库 `firestore.rules` 的全部内容粘贴进去，点 **发布**。
6. **开启 GitHub Pages**：在 GitHub 打开本仓库 **Settings → Pages**，Source 选 **Deploy from a branch**，分支选 `main`、文件夹 `/ (root)`，保存。一两分钟后网站就在 <https://j20231014-glitch.github.io/J/>。
7. **把自己设为管理员**：打开网站，用 Google 登录，页面最下方会显示“你的用户 ID”。回到 Firebase 的 **Firestore Database → 数据**，新建集合 `admins`，文档 ID 填你的用户 ID，随便加一个字段（比如 `role` = `owner`），保存。刷新网站，就能看到“平台管理”。
8. **填写平台 PayPal**：在“平台管理”的“平台 PayPal”里填你的 PayPal.me 用户名或 PayPal 邮箱（还可以在“手续费收款方式”里写别的方式），点保存。之后每个付款页的第二步都会出现“用 PayPal 付手续费”按钮，钱直接进你的 PayPal。

### 怎么收 1% 手续费

1. 帮付人在付款页点“用 PayPal 付手续费”，1% 直接付到你填的 PayPal 账户。
2. 帮付人点“我已付款”时可以勾选“我也已经支付手续费”。
3. 你登录 PayPal 核对收款，确认后在网站对应卡片上点“手续费已到账”。“平台管理”会显示应收、已报已付、已确认到账三个总数。

手续费不是自动扣的，帮付人可以不付，所以要靠你自己对账。要做到自动收款、自动分账，需要 PayPal 商家账户加上后端服务器（例如 PayPal Commerce Platform），这个仓库目前不包含。

### 注意

- `firebase-config.js` 里的值会公开在网页上，这是 Firebase 的正常设计，不是密码；数据安全靠 `firestore.rules`。
- 手续费不会自动扣，要靠帮付人自己转账；勾选“已付手续费”只是他们的说法，到账要你自己核对后再点“手续费已到账”。
- Firebase 免费额度（Spark 方案）对小网站一般够用。
- 对捐助类付款收手续费，可能涉及当地税务、慈善或资金方面的规定，正式运营前请先了解。
