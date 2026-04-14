# 项目记忆

## 趣味测试中心 (test-platform)
- 项目路径: `C:\Users\yangyh\Desktop\test-platform`
- 类型: 纯前端HTML/CSS/JS趣味测试网站
- 技术栈: 原生 HTML + CSS + JavaScript，无框架依赖
- 文件结构:
  - `index.html` — 首页（3个测试卡片展示 + 娱乐免责声明）
  - `results.html` — 结果汇总页（支持按测试类型筛选）
  - `css/style.css` — 全局样式（暗色主题，支持响应式）
  - `js/common.js` — 公共工具（localStorage存储结果、导航返回、测试注册表）
  - `tests/*.html` — 各测试页面
  - `js/*.js` — 各测试逻辑（题目+结果+评分引擎）

## 已完成的3个测试
1. **精神状态测试** — 40题 / 15种结果（精神状态S/A/B/C/D/E/F级 + 9种类型）
2. **无畏契约段位测试** — 36题 / 25种段位（真实游戏体系：黑铁Ⅰ~Ⅲ/青铜Ⅰ~Ⅲ/白银Ⅰ~Ⅲ/黄金Ⅰ~Ⅲ/铂金Ⅰ~Ⅲ/钻石Ⅰ~Ⅲ/超凡Ⅰ~Ⅲ/神话Ⅰ~Ⅲ/无畏战魂，共9大段27小段+最高无畏战魂）
3. **情商测试** — 45题 / 10种结果（基于Bar-On EQ模型）

## 扩展新测试的方法
1. 在 `tests/` 下新建 `xxx.html`
2. 在 `js/` 下新建 `xxx.js`，导出 `XXX_QUESTIONS`（数组）和 `XXX_RESULTS`（数组）
3. 在 `js/common.js` 的 `TEST_REGISTRY` 中注册新测试
4. 在 `results.html` 的 `ALL_RESULTS` 对象中添加新测试的所有结果数据

## 设计特点
- 暗色主题，紫/红/黄三色区分不同测试
- 背景装饰浮动光球
- 响应式布局（移动端适配）
- 测试结果用 localStorage 持久化存储
