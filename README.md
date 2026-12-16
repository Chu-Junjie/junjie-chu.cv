# Junjie Chu — 通用个人作品与经历

纯静态中英文网站。网页完整保留项目目标、个人贡献、实现、方法、验证、复盘和原始证据；六个简历版本各提供一页中英文 PDF，中文版另附可编辑 Word。

## 维护

- `data.js`：中英文个人背景、经历、八个项目及简历版本。
- `script.js`：渲染、语言、章节导航、深链、下载和打印。
- `index.html` 包含中文公开正文。关闭 JavaScript 时仍可阅读和下载公开内容。
- `style.css`：桌面、手机、详细网页打印。
- `motion.js`：可选克制动效，支持减少动态效果设置。
- `assets/portrait-224.webp`、`portrait-336.webp`：原比例网页副本，约6.7/12.9KB；`photo.png` 原图保留。
- `assets/resumes/`：六个版本的中英文 PDF，以及中文 Word。英文 PDF 使用对应文件名的 `-en.pdf` 后缀。
- `assets/resume-previews/`、`assets/certificate-previews/`：由网站现有 PDF 生成的一页预览图。替换 PDF 后，在已安装 Poppler 的环境运行 `./scripts/render-pdf-previews.ps1` 更新预览。
- `assets/certificates/`：证书、奖项和 JCU 导师推荐信 PDF。推荐信按原件标明研究生申请用途。
- `assets/project-logos/`：SG-Navi 与 ScamWise Campus 使用原项目标志，其余六枚图标为作品集设计。
- `assets/evidence/`：原始项目截图、ERD、SQL 查询与榜单证据。

修改内容后，在具备 Playwright 的开发环境运行 `node scripts/sync-static.cjs`。默认 Edge，`RESUME_BROWSER` 可指定 Chromium 路径。
网站无需构建，可直接打开 `index.html` 或通过静态服务器访问。

## 阅读与下载

桌面与手机的页内链接平滑定位，保留可分享锚点、前进后退和键盘焦点。系统启用减少动态效果时直接定位。手机项目目录支持 Escape，选中后自动关闭。
版式采用白色与深蓝灰、系统无衬线字体。首页简介旁有五个精选项目。宽屏时，工作经历和证书每行三张卡片，作品集每行两张，作品集按项目结束月份倒序排列。有在线演示的项目在详情顶部显示演示入口。点击详情可在弹窗中滚动查看完整贡献、截图和验证结果。

“关于我” (`#personal`) 需要在支持 Web Crypto 的浏览器中输入密码。可通过 HTTPS、localhost 或本地文件访问。切换语言保留本页解锁状态，重新锁定、刷新或离开网页后需再次输入密码。

该部分的双语正文、链接和插画保存在 `data.js` 的 `DATA.personal` 中。使用 PBKDF2-SHA256 从 UTF-8 密码和随机盐派生 256 位密钥，以 AES-GCM 加密 JSON。盐、IV 和附带 16 字节认证标签的密文使用 Base64 编码。更新内容或换密码时应生成新的随机盐和 IV，勿将密码和解密后的文件放入发布目录。静态网页无法限制离线猜测，旧版本及 Git 历史中的内容也不会随之加密。
公开页教育栏列出学校、专业及学习时间；`?preview=graduate` 是有明显标识的毕业后页面预览，`?preview=graduate&lang=en` 为英文。实际取得学位后，核对授予年月、将 `DATA.graduation.confirmed` 设为 `true`，再运行静态同步并发布。
首屏的“预览个人简历”和联系方式旁的“下载个人简历”按当前语言使用软件开发版（`software-development.pdf` 或 `software-development-en.pdf`）。证书和简历预览默认显示完整一页，可使用两个放大镜逐级缩放并下载原始 PDF。简历预览还支持切换语言，中文另可下载 Word。无 JavaScript 时，项目和经历可在页面内展开，证书和简历可直接打开。
首页使用通用个人简介；主邮箱为 QQ，Gmail 为备用。证书区保留学历、职业培训、竞赛及校园服务认可的具体类别，未知颁发日期不补写。

## 稳定项目链接

| 内容 | 锚点 |
| --- | --- |
| SG-Navi 毕业项目 | `#sg-navi` |
| 反诈骗 Android 应用 | `#scamwise` |
| 产品负责人／推荐平台 | `#recommendation` |
| 计算机视觉 | `#wildlife` |
| 辍学模型 | `#dropout` |
| UI、前端与 Scrum | `#smartseat` |
| 航空数据库模型 | `#flyhigh` |
| 实际 SQL 与结果分析 | `#library-sql` |
| 测试细节 | `#scamwise-quality` |
| 生活 | `#personal` |
| 下载 | `#downloads` |

基址为 `https://chu-junjie.github.io/junjie-chu.cv/`。英文在锚点前加 `?lang=en`。
旧的 `#skills`、`#leadership` 仍可定位；语言切换保留项目展开状态。

## 技能与证据

`data.js` 中的 `skillCatalog` 通过稳定 ID 引用同一文件里的公开项目、工作经历和教育背景。`skillEvidence` 指向项目已有的公开验证材料。技能详情可用 `#skill-python` 等锚点直达。Kaggle 链接指向实验笔记本，排行榜记录保存在 DrivenData 项目证据中。

Python、ONNX Runtime 和 Excel 分别使用 [Python Software Foundation](https://www.python.org/community/logos/)、[ONNX Runtime](https://onnxruntime.ai/docs/reference/citing.html) 和 [Microsoft Excel 产品页](https://www.microsoft.com/en-us/microsoft-365/excel) 发布的标志。其他技能标志来自 [Devicon v2.17.0](https://github.com/devicons/devicon/tree/v2.17.0)，随附 [MIT 许可](assets/skill-logos/LICENSE-devicon.txt)。标志的商标权归各品牌所有。

## 本轮证据及内容核验

- 工作经历按时间倒序展示 Basilos、STAS 和徐州华夏电子。STAS 显示为运营与行政实习生，保留认证材料审核、3场展会付款、市场调研、供应商及配置测试。华夏电子的每日十余份报告、约200名员工工作数据、Excel及车间沟通由用户确认；未加入未确认的异常案例、处理成果或效率百分比。
- BCA PDF 原件的准确名称为 Internal Quality Audit based on ISO 9001 / ISO 14001 / ISO 45001 Standards，属于课程结业证书，日期2023-08-18；与此前 ISO 条目合并，未写成企业 ISO 认证或审核员执业资质。
- 六项证书／奖项均有可打开的PDF。按原件核正：O-Level 为 Furen International School 强化预备课程结业证书（2020-10-02），WSQ 为 LearnCollab 课程（2023-11-18至26）；EMAS 为2026年第2学期感谢证书，BCA文凭日期2024-11-19。EMAS与WSQ的网页展示副本安全移除学号／FIN号码，原文件未修改。
- DrivenData 官方练习赛为 Conser-vision Practice Area: Image Classification。用户提供截图显示账号 ChuJunjie 排名48、Log Loss1.0136，末页名次810；用户明确要求统一采用48/810，旧排名已替换。
- 截图于2026-10-15收录，真实截图拍摄日期未知；网页作为静态成绩记录，不宣称实时名次。`leaderboard-record.json` 保存来源和口径。
- 野生动物项目为五人团队；个人职责为数据处理与训练协作，团队结果不写成个人独立成果。
- FlyHigh 原始 ERD、.mwb 支持22表建模。这里只展示课程概念设计和约束，不把触发器方案、SQL执行或其他课程输出混写为已经实现的航空系统。
- SQL分析证据来自本人 CP2404 Practical8 原始提交：SQL-10、SQL-21、SQL-23及原始结果截图；本轮未重跑数据库。
- 书目5236有12次借阅；读者1183为3次借阅／1种书。周期查询先筛选至少3条借阅记录，再对已归还记录求平均，截图结果2–7天；未写为运营改善。
- CP1407 使用 DL4J MLP RunC 的10折结果；普通MLP的66%划分另行说明。混淆矩阵1172/1421识别、249漏识别来自原始结果。
- SmartSeat 的前端、结对编程、曾任SM，以及独立16屏原型／3轮60人次均获用户确认。
- GPA 5.85/7.00、系内前 5%、JCU 算法辅导和 BCA 相关课程按用户提供的信息更新。JCU 学习时间为 2025.01–2027.02；公开页未标注已取得学位。既有下载版简历未随本轮网页修改。未加入 FarmLink 或 Bega。
- SG-Navi 是 6 人跨学科团队毕业项目（3 名开发、3 名商科）。个人职责以用户确认及项目 README 为准：开发团队产品负责人、RAG、来源、共享契约与技术验收。商科组员负责金融报价等分析；团队验证数据标明仓库记录和日期。
- SG-Navi 的四张手机流程截图由用户提供，顺序为问题输入、事实确认、材料准备及后续选项。Basilos 实习期间为 2026.07–2026.12，AI 平台名为 Tyrion.ai，调研与测试工具来自用户确认。
- 网页中英文均以QQ为主邮箱、Gmail为备用。六份对应英文PDF由当前中文简历翻译并逐页检查；中文原件、外部ZIP和源材料未覆盖。

发布须包含 `data.js`、`motion.js`、全部 `assets`。原始材料、临时脚本及QA截图保存在任务临时目录，不随网站发布。
