# 泵识学院 · 化工泵识泵 30 天

自贡工业泵 · 采购视角的第一阶段学习站点（纯静态，无需联网、无需构建）。

## 打开方式

- **线上地址（推荐，手机也能开）**：https://1154538623-blip.github.io/pump-academy/
  - 仓库：https://github.com/1154538623-blip/pump-academy（公开）
- 本地：直接双击 `index.html` 即可（Chrome / Edge / Safari 均可）。
- 或运行本地服务（同一局域网手机也能看）：

  ```
  python serve.py          # http://127.0.0.1:8766
  ```
  或双击 `start-pump-site.bat`。

## 更新线上站点

改完内容（`content.js` / `schematics.js` / `template.html`）或收课刷新进度后：

```
cd pump-academy
../mentor site          # 重新打包 index.html（内含最新 data.js）
python deploy.py "更新说明"   # 提交并推送到 GitHub Pages（令牌从系统凭据管理器读取）
```

约 30 秒后 https://1154538623-blip.github.io/pump-academy/ 生效。

## 页面结构

| 路由 | 内容 |
|---|---|
| `#/home` 总览 | 今日计划（来自 learning.db）、学习进度、30 秒口诀、公司一瞥（官网图） |
| `#/today` 今日课堂 | **网站内直接上课**：14 课（读原理 → 看图（2–4 张，逐图带「看什么」图注、可放大）→ 10 题练习（选择 / 判断 / 看图 / 计算 / 场景，每题带解析 + 绑定的采购动作）→ 即时批改 → 答错自动进错题本 → 自动记分 + 简版间隔复习 3/1 天）；课程进度存 localStorage。顶栏/首屏「▶ 继续学习」直达。`lessons.js` 存 14 课内容与题库（由 `lessons_src/*.js` 生成） |
| `#/path` 学习地图 | 14 个概念 · 4 层 · 前置门控 · 点卡片看目标 / 证据 / 误解 |
| `#/atlas` 泵型图鉴 | 离心 / 轴流 / 混流 / 渣浆：官网实物照片 + 原创剖视 SVG + 30 秒识别要点 + 子型号 + 自贡型号 |
| `#/scenes` 实际工况 | 5 个工况：官网案例现场照片 + 原创流程图 + 工况特点 / 谁在干活 / 为什么选它 / 采购问清 |
| `#/compare` 对比·速查 | 四大泵型对比大表、两套命名（结构 vs 用途）、材质小抄、采购询价 8 问、市场速查（L3 提前看） |
| `#/quiz` 认泵测验 | 看图认泵 20 题（16 张官网实物 + 4 张剖视示意图）+ 快问快答 10 题，即时判分 + 解析 + 错题回看；最佳成绩存 localStorage |
| `#/cases` 实战案例库 | 5 个脱敏尽调案例（A–E 厂）：看现场照片找设备/红旗 → 选已见证据 → 25 分制自评 → 下结论/定风险 → 对照真实记录与高频误判（含采购动作）。判断错自动进错题本 |
| `#/review` 错题本 | 3/1 间隔复习：案例判断、认泵测验与课堂练习答错 → 1 天后到期；答对 → 3 天后；再答对 → 消除。到期项出现在「今日课堂」顶部；课堂错题可原题重考（含图片题） |
| `#/progress` 我的进度 | 已掌握 / 累计分钟 / 连续天数、7 天投入柱状图、到期复习、误解本、概念三分解、最近证据、错题本卡片 |

## 数据怎么更新

- **学习进度**（今日计划、概念状态、证据、误解）来自 `../data/learning.db`，由 `mentor` 生成到 `data.js`：
  - 每次 `mentor close-day` / `mentor dashboard` 会自动刷新 `data.js`；
  - 也可以手动运行 `mentor site`。
- **`index.html` 是打包产物**：`template.html`（外壳）+ `data.js` + `content.js` + `schematics.js` 内联拼成的单文件；`mentor site` 会自动重新打包（`close-day` / `dashboard` 也会触发）。单文件在桌面预览窗格和双击打开时都能完整运行（预览窗格不加载外部本地脚本，所以必须内联）。
- 改教学内容：编辑 `lessons_src/NN_<id>.js`（每课一个对象：one / figures / sections / mis / questions），运行 `python lessons_src/build_lessons.py` 生成 `lessons.js`（会自检题数、图片是否存在、SVG 是否存在），再 `cd .. && ./mentor site` 重新打包 `index.html`。`content.js`（图鉴 / 工况 / 对比 / 认泵测验题库）与 `schematics.js`（原创 SVG：4 泵型剖视 + 5 工况流程 + 第 1 课扬程构成 `system`）仍可直接改。
- **课堂数据结构**：`figures: [{ src | svg, cap, look }]`（look = 看图注「看什么」）；`sections: [{ h, p?, list?, table? }]`；`mis: [{ w, r }]`（常见误判）；`questions: [{ tag, q, opts, a, why, act, img?/imgCap?/svg?/svgCap? }]`（act = 绑定的采购动作）。答错的课堂题自动进错题本（`kind:"lesson"`，payload 指向课内原题，可原题重考）。
- **实战案例库**：`cases.js`（5 个案例数据，已脱敏：供应商称 A–E 厂，无名称/电话/价格）+ `assets/img/cases/`（a1–a5、b1–b5 现场照片，1280×960 webp）。
- **错题本**：存浏览器 localStorage（键 `pump_review_v1`），与 learning.db 的误解记录是两套。
- `assets/img/` 来自自贡工业泵官网（产品中心 / 客户案例），仅作个人学习使用。

## 备份与自检

- `learning.db` 每日 23:50 自动备份（Windows 计划任务「Hermes learning.db 每日备份」→ `~/AppData/Local/hermes/scripts/backup_learning_db.py`，副本在 `../scripts/`）：sqlite3 在线备份到 `../backups/learning-db/learning-YYYYMMDD.db`，校验 integrity_check + 各表行数，保留最近 30 份；日志 `../backups/learning-db/backup.log`。手动跑：`python scripts/backup_learning_db.py`。
- 部署后自检 `../scripts/verify_cases.py [base_url]`：200 次 HTTP 请求必须全 200 + 内容断言（5 案例、错题本入口、无手机号/供应商名）。

## 文件

```
pump-academy/
  index.html        打包后的单文件应用（直接打开这个）
  template.html     页面外壳（样式 + 逻辑；改样式/功能改这里）
  content.js        静态教学内容（泵型、工况、对比、测验题库）
  schematics.js     原创 SVG：4 个泵型剖视 + 5 个工况流程
  data.js           学习数据（由 mentor site 生成，勿手改）
  cases.js          脱敏实战案例库（5 例）
  assets/img/       products/ 官网产品图 · scenes/ 官网案例与厂区图 · cases/ 案例现场图
  serve.py          本地静态服务器（8766）
  start-pump-site.bat
```
