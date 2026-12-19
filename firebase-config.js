// 把 Firebase 控制台里 "项目设置 → 你的应用 → SDK 配置" 中的内容填到这里。
// Paste the config from Firebase console: Project settings → Your apps → SDK setup and configuration.
// 这些值本来就会公开在网页里，不是密码；数据安全靠 firestore.rules。
// These values are public by design (not secrets); data is protected by firestore.rules.
window.FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
