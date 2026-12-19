# Helpwish

## 帮付 · 互助心愿墙

一个互助平台：有需要的人发布需要付钱的物品，愿意帮忙的人浏览、认领，并直接替对方付款。

- 支持简体中文、English、Español、日本語、한국어，右上角切换。
- 金额统一用美元（USD）。
- 任何人都能浏览；用 **邮箱 + 密码** 注册登录后可以发布、认领、付款、确认收到（Google 登录按钮保留，需要在 Firebase 开启后才能用）。
- 物品的钱由帮忙的人直接付给商家或对方，平台不经手；平台只按物品金额收取 **1% 手续费**，帮付人付到管理员在“平台管理”里填写的收款方式，管理员可以标记手续费已到账。

流程：发布需要 → 有人认领（“我来帮付”）→ 进入 **PayPal 付款页**（第一步付物品的钱给发布者，第二步付 1% 手续费给平台，第三步点“我已付款”）→ 发布者确认收到。

**私信**：联系方式不再公开。登录后在卡片上点“私信”，就能和发布者一对一聊天（网址 `…/#chat-<需求ID>_<用户ID>`）；右上角“消息”（`…/#messages`）列出所有对话并显示未读数。对话只有发布者和那位帮付人能读写，由 `firestore.rules` 保证。

付款页的网址是 `…/#pay-<需求ID>`。PayPal 按钮只是跳到 PayPal 官网付款的链接：填 PayPal.me 用户名会生成 `paypal.me/用户名/金额USD`，填 PayPal 邮箱会生成 PayPal 付款链接。

### 文件

| 文件 | 用途 |
| --- | --- |
| `index.html` | 网站本体（GitHub Pages），用 Firebase Authentication 和 Firestore |
| `firebase-config.js` | Firebase 网页应用 `helpwish-web` 的配置（项目 `helpwish-d79f2`） |
| `firebase.json`、`.firebaserc` | Firebase CLI 配置：邮箱密码登录、Firestore（`nam5`）、规则文件 |
| `firestore.indexes.json` | Firestore 索引（目前没有） |
| `firestore.rules` | 数据库安全规则：谁能读、谁能改什么 |
| `claude-artifact.html` | 在 Claude 页面里运行的旧版本（用 Claude 账号登录） |

### Firebase（已完成）

- 项目 `helpwish-d79f2` 里注册了网页应用 `helpwish-web`，配置在 `firebase-config.js`。
- Authentication 开启了邮箱 + 密码登录；授权域名里加了 `j20231014-glitch.github.io`。
- Firestore 数据库建在 `nam5`（美国），`firestore.rules` 已部署。

修改规则后重新部署：

```bash
firebase deploy --only firestore
```

### 还需要做的

1. **开启 GitHub Pages**：在 GitHub 打开本仓库 **Settings → Pages**，Source 选 **Deploy from a branch**，分支选 `main`、文件夹 `/ (root)`，保存。一两分钟后网站就在 <https://j20231014-glitch.github.io/J/>。
2. **把自己设为管理员**：在网站上注册登录，页面最下方会显示“你的用户 ID”。在 Firebase 控制台 **Firestore Database → 数据** 新建集合 `admins`，文档 ID 填你的用户 ID，加一个字段（比如 `role` = `owner`），保存。刷新网站就能看到“平台管理”。
3. **填写平台 PayPal**：在“平台管理”的“平台 PayPal”里填你的 PayPal.me 用户名或 PayPal 邮箱，点保存。之后每个付款页的第二步都会出现“用 PayPal 付手续费”按钮，钱直接进你的 PayPal。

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
