# 开发与数据维护

切换机器或 agent 时，先阅读并在工作结束后更新 [HANDOFF.md](HANDOFF.md)，其中记录研究进度、用户要求、待办及验证状态。

Vite + React + TypeScript。DOM 卡片与 SVG 折线时间轴，横轴切换时卡片直接从原位置平滑移动至目标位置，CSS 3D 用于原卡片的详情翻面。无需后端，构建结果可部署到静态托管服务。

## 本地运行

```powershell
npm.cmd install --cache .npm-cache --include=dev
npm.cmd run dev -- --port 5186
```

开发地址为 `http://127.0.0.1:5186/`。默认端口是 5173，如被其他项目占用，可指定其他端口。

```powershell
npm.cmd exec --cache .npm-cache tsc -b
npm.cmd exec --cache .npm-cache vitest run
npm.cmd exec --cache .npm-cache vite build
```

`npm.cmd run build` 执行同样的 TypeScript 和 Vite 构建门禁。产物在 `dist/`；`base: './'` 支持 GitHub Pages 仓库子路径。应用与封面使用本地资源，不依赖运行时图片服务或在线字体。

## 修改数据

页面数据由 `data/catalog.toml` 的公共配置与 `data/works/*.toml` 的年代作品文件合并，保留原表全部 113 条作品。页面按初出年份排除 2001 年及之后的作品，当前显示 109 条；年代不明的作品暂时保留。修改后开发服务器自动刷新；部署前重新构建。

公共文件包含 `[[groups]]`（杂志大类）、`[[magazines]]`（杂志栏目），各年代文件包含 `[[works]]`（作品）及其来源、各话等子表。ID 用于关联与动画，应保持稳定。杂志的初版分类可直接修改 `group`，并未逐一做历史考证；原始刊物名称保留在作品的 `magazine_label` 中。跨刊作品目前按原记录的首个刊物排布，完整名称仍显示在详情中。

作品按时间轴日期归档：已核实的 `debut.release_date` 优先，否则使用 `start`；年代不明放在 `unknown.toml`。

| 文件 | 作品数 |
| --- | ---: |
| `data/works/1950s.toml` | 1 |
| `data/works/1960s.toml` | 2 |
| `data/works/1970s.toml` | 21 |
| `data/works/1980s.toml` | 25 |
| `data/works/1990s.toml` | 52 |
| `data/works/2000s.toml` | 8 |
| `data/works/unknown.toml` | 4 |

直接编辑对应年代文件。日期更正跨越年代时，将完整作品块及其所有子表移至目标文件，或执行 `node scripts/split-catalog.mjs` 自动重新归档。读入后按稳定ID还原顺序；保留原始值、图片路径及逐字段证据。公共文件不再放 `[[works]]`。维护脚本统一通过 `scripts/catalog.mjs` 读写；历史批次脚本仍遵循下文的重跑限制。

作品示例（放入 `data/works/1990s.toml`）：

```toml
[[works]]
id = "work-114"
title = "作品名称"
author = "作者"
start = "1995-06"
end = ""
date_basis = "issue"
magazine = "mag-08"
magazine_label = "りぼん"
issue_start = "6"
issue_end = ""
volumes = "短"
chapter_count = "1"
collection = "短篇集名称"
summary = "概要"
notes = "备注"
publication_details = ""
romance = ""
protagonist = ""
adult = ""
verified = ""
cover = "covers/work-114.png"
cover_source = ""
cover_image_url = ""
links = [{ category = "shop", label = "Amazon", url = "https://example.com/book" }]

[[works.chapters]]
date = "1995-06"
title = "第 1 话"
```

日期使用字符串 `"YYYY-MM"`、`"YYYY"` 或 `""`。年份不明的作品在“年代不明”区域；只知年份的锚点放在该年标签处，以虚线空心点区分，不声称日期精确到一月。年代范围随数据自动扩展。

初次导入时，明确的月份以及按月号记录的月刊数字转换为号年月，周刊期号保留原文，不推算月份。详情用“号年月”标明它与实际发售年月的差别。后续核对的首载期次与实际发行日分别放在 `works.debut.issue_date` 和 `works.debut.release_date` 中，后者可用 `YYYY-MM` 或 `YYYY-MM-DD`。页面优先用明确的实际发行月份定位，并按该年份判断世纪范围；没有实际发行证据时保持暂定年月。不得按当前刊期、月号固定减一两个月、单行本出版日或商店默认每月1日推算真实发售日。

`works.debut` 还包含 `status`、`checked_at`、`notes` 和 `sources`。状态包括 `release_confirmed`（发行日／月有明确资料）、`issue_confirmed`（仅期次有依据）、`partial`、`conflict` 和 `not_applicable`（例如贷本单行本）。修正前的导入字段保留在 `works.original`。范围内109部已完成首轮逐项检索，其中8部有实际发行日／月资料、48部仅有首载期次依据、50部只有部分线索、2部来源冲突、1部非杂志初出；并非全部日期已补全。逐项证据、状态和待查队列见 [核对记录](../data/research.md)，全部原表字段差异见 [差异清单](../data/changes.md)。第三批关键词与检索结果在 `data/research-attempts.toml`，关键词不是逐字查询日志。`research-batch-*.mjs` 是可审阅的批次录入记录，会覆盖该批记录，不用于日常手工维护。`node scripts/research-report.mjs` 按固定初始提交重新生成报告。

详情字段后面的问号使用 `works.sources` 对应字段的来源，允许多个链接。只有查到支持该字段的依据时才填写；例如发行日和杂志期号往往需要不同来源。封面问号另读取 `cover_source`，各话另读 `chapters.sources`。未有依据的原表信息不附无关链接。

收录集名称填写普通文本，详情自动加『』。`summary` 仅填写可读的作品概要，其来源放入 `works.sources.summary`，问号显示在概要文字后。原表阅读随记、价格等保留在 `works.original.summary`，不展示为概要。`links` 使用上例的对象数组，`category` 可填 `shop`（商店）、`review`（评论）、`reference`（资料），`label` 为站点或文章名。只有概要用途的页面放在概要来源，不重复放入链接栏；初出和封面证据也不自动加入相关链接。空栏目自动隐藏。

```toml
[works.sources]
start = ["https://example.com/release-record"]
release_date = ["https://example.com/release-record"]
issue_start = ["https://example.com/issue-contents"]
magazine_label = ["https://example.com/issue-contents"]
collection = ["https://example.com/collected-edition"]
```

`chapters` 只收录明确提供的各话初出年月，不按起止日期补齐中间月份。每话可另填 `release_date`；作品切换为实际发行时间后，仅高亮有发行日证据的各话与首话，不把未核实的月号混入同一组实际发行点。原始月号仍在详情保留。原表的确认、持有、阅读等字段保留在 TOML 中，页面目前不使用它们分组。

内容关系按「恋／主役」原标记组合：`O/O`、`O/X`、`O/空白或其他`、`△`、`X`，其余均待确认。没有根据概要推断分类，`△` 也不擅自解释其含义。规则在 `src/data.ts`。

## 封面

封面位于 `public/covers/`，每部作品有独立的同名 PNG，空白图是透明 PNG。可以直接覆盖文件，也可以修改 TOML 的 `cover` 路径。覆盖占位图后若要启用封面样式，可填写 `cover_source`（来源页面 URL）；完全本地的自备封面可填 `"local"`，详情只把有效的 HTTP(S) 来源显示为链接。

已找到的109张书影采用现有可取得的单行本／再版封面，不代表初刊装帧。短篇可采用已核实包含该篇的收录集封面，版本说明放在 `cover_edition` 并显示于详情。来源页面、原图地址和缩略图大小记录在 `data/cover-sources.json`，各作品也保留来源。原下载脚本限制尺寸在420×580内；研究批次新增的102张限制在320×448内，原图较小则不放大，新增文件最大约100KiB。已目视剔除出版社与电商缺图占位及宣传横图；「ひとりぼっちのパンドラ」采用第2卷书影并明确注明。当前范围内109部均已有书影。2026-12-14从日本亚马逊新增35张，逐项核对商品作者、卷次和版本，并目视剔除一张“COVER COMING SOON”占位；详见 [亚马逊封面记录](../data/amazon-cover-research.md)。随后按用户提供链接补入6张，见 [指定封面记录](../data/user-cover-links.md)；随后按收录集重查两站，再补16部，见 [收录集封面复查](../data/collection-cover-research.md)，其中新增《サユリさんの悩み》的收录集来源。候选项可用 `crop = [left, top, width, height]` 保存原图裁切坐标，重下载时保持一致。

新核对的封面清单在 `data/cover-candidates.toml`，可用 `node scripts/fetch-researched-covers.mjs` 重新获取这批已审核图源，也可在命令后指定作品ID只下载这些条目；新增候选必须核对作者、版本和实际图像后再纳入清单。

需要再次获取脚本所列书影时：

```powershell
node scripts/fetch-covers.mjs
```

该脚本仅接受标题匹配的封面，网络失败时保留现有文件；不覆盖其他作品的手动图片。它会重写 TOML 的格式，但保留数据字段。

`scripts/import-markdown.mjs <源文件.md>` 是一次性导入工具，重新运行会覆盖当前 TOML 的手工修改和封面来源，不用于日常更新。

## 交互与排布

- 滚轮沿时间移动；Shift + 滚轮水平移动；Ctrl/Command + 滚轮与双指缩放调整卡片大小（保持其余 UI 尺寸恒定）。
- 鼠标或手机单指拖拽平移；顶栏集成作品计数、搜索、年代跳转与折叠（含 20%–100% 纵向尺度滑条）、栏目导航、缩放倍率与复位按钮。
- 顶部大类标题或栏目导航菜单可合并杂志大类；收起后保留卡片并允许有限重叠。
- 卡片悬停或键盘聚焦时置顶放大，高亮对应列背景、单线边界、列头、已录入的各话时间点及原有年份标签；点击或手机轻点翻面查看详情。Escape、关闭按钮或点击面板外部返回。
- 原卡片翻面展开／收回为 480ms，横轴切换平滑移动为 600ms；系统开启“减少动态效果”时仅关闭时间点的装饰性循环脉冲，不取消这两项过渡。
- 顶栏搜索支持作品、作者、杂志和收录短篇集；选择结果定位卡片，页面上的搜索计数按钮可清除筛选。

时间轴范围为 1957–2000 年（去除前后空白年份）。卡片先经确定性力导向松弛计算共享时间纵坐标与各维度横坐标：卡片碰撞判定考虑跨列最小带宽，XY 分权重向时间轴对应点靠拢，同列卡片沿连线方向施加横向平直趋势，并经拓扑投影确保零重叠与列顺序不交叉。随后按定稿卡片位置生成可随密度变宽／变窄的共享折线列边界，并拉紧消除多余弯折；相邻列以单线区隔，顶部列头实时采样对应高度的折线位置。初始视图位于 1971 年附近，时间轴悬浮固定在视口中央并带半透明白色描边，不占用画布与列头静态留空；卡片与折线列在显示坐标层面平滑避让时间轴，跨轴切换左右侧时带 280ms 过渡动画，连线始终从固定轴连到避让后的卡片上角。

右上角可切换中文、英文、日文，并在本机记住选择。界面、分组与详情标签随语言切换，作品原名、作者及原始备注保留原文；翻译定义在 `src/i18n.tsx`。字体采用 Google Fonts 的 [Noto Sans SC](https://fonts.google.com/noto/specimen/Noto+Sans+SC) 与 [Noto Sans JP](https://fonts.google.com/noto/specimen/Noto+Sans+JP)，通过 Fontsource 本地打包可变字体，正文和标题采用较厚字重，无需运行时访问 Google 服务。字体遵循包内 OFL 许可。

横轴切换时，卡片直接从来源视图位置线性平滑移动至目标视图位置（共用时间坐标 Y），背景折线列平面随进度交叉淡入淡出，支持切换中途反向返回。

详情没有独立的弹窗卡片副本。现有 `.work-card` 节点通过原生 Popover 顶层显示，原来的 `.card-front` 保留在同一个翻转容器内，背面信息成为该节点的背面。起点采用点击瞬间封面的实际视口矩形，终点是留出边距的视口矩形；展开时同步插值位置、宽高和 0→180° 翻转，收回沿同一条路径反向运行，到进度严格为 0 后才退出顶层。不依赖固定超时提前卸载。

新增横轴在 `src/dimensions.ts` 增加定义，提供分组、栏目、作品对应栏目与中央轴插入位置即可。布局、切换动画和折叠状态共用，不限制为两个维度。

《唇》采用用户提供的彩色跨页扉页：卡片为左半边裁图，详情可通过TOML的 `detail_image` 指向压缩后的完整图，仍等比缩小置于左侧书影栏。完整图不影响卡片正面与淡化背景使用的裁图。该本地来源在清单中标记为 `local:FnMQC0FXEAAni_V.jpg`，重下载脚本会跳过它并保留文件；直接编辑时同时维护封面PNG与详情WebP。

2026-12-14纠漏复查后，当前109部展示作品全部有图，详见[封面纠漏记录](../data/cover-recheck.md)。此前缺图数字为历史批次状态。候选可选 `size = [width, height]` 控制更小的缩略图；未指定仍限320×448，均不放大。

作品可设置 `cover_blur = true`，同时模糊卡片、详情书影和淡化背景，文字与角标保持清晰；目前仅電波ブギ1,2、エスケープ、リベルラ启用。`adult = "O"` 的作品在卡片右上角显示红底白字R18，详情在标题后显示并保留成人向来源问号，标签栏不再显示R18；空白、?和X不显示角标。

横向平移范围依据源布局的真实折线坐标、卡片宽度、悬停与避让余量生成稳定范围，左右极限留有空隙。切换横轴、折叠、缩放或窗口变更时更新；持续拖动不会用相机相关的动态避让结果反向重算极限，避免震荡。

发布阶段暂时隐藏“关系分类”横轴切换按钮；相关数据、维度定义、布局和切换逻辑保留。默认显示杂志维度，恢复入口只需移除Timeline.tsx中按钮列表对relationship的过滤。本文中的代码和数据路径均相对于仓库根目录。

GitHub Pages发布：`npm run deploy`会先构建，再将dist发布到gh-pages分支。个人信息在data/profile.toml维护；浏览器图标为public/favicon.png和favicon.ico。
