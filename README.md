# 20世纪 GL 漫画年表

切换机器或 agent 时，先阅读并在工作结束后更新 [HANDOFF.md](HANDOFF.md)，其中记录研究进度、用户要求、待办及验证状态。

Vite + React + TypeScript。DOM 卡片与 SVG 时间轴，横轴切换由三维坐标绕 Y 轴旋转后的正交投影驱动，CSS 3D 用于原卡片的详情翻面。无需后端，构建结果可部署到静态托管服务。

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

唯一页面数据源是 `data/catalog.toml`，保留原表全部 113 条作品。页面按初出年份排除 2001 年及之后的作品，当前显示 109 条；年代不明的作品暂时保留。修改后开发服务器自动刷新；部署前重新构建。

文件包含 `[[groups]]`（杂志大类）、`[[magazines]]`（杂志栏目）、`[[works]]`（作品）。ID 用于关联与动画，应保持稳定。杂志的初版分类可直接修改 `group`，并未逐一做历史考证；原始刊物名称保留在作品的 `magazine_label` 中。跨刊作品目前按原记录的首个刊物排布，完整名称仍显示在详情中。

作品示例：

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
links = ["https://example.com/book"]

[[works.chapters]]
date = "1995-06"
title = "第 1 话"
```

日期使用字符串 `"YYYY-MM"`、`"YYYY"` 或 `""`。年份不明的作品在“年代不明”区域；只知年份的锚点放在该年标签处，以虚线空心点区分，不声称日期精确到一月。年代范围随数据自动扩展。

初次导入时，明确的月份以及按月号记录的月刊数字转换为号年月，周刊期号保留原文，不推算月份。详情用“号年月”标明它与实际发售年月的差别。后续核对的首载期次与实际发行日分别放在 `works.debut.issue_date` 和 `works.debut.release_date` 中，后者可用 `YYYY-MM` 或 `YYYY-MM-DD`。页面优先用明确的实际发行月份定位，并按该年份判断世纪范围；没有实际发行证据时保持暂定年月。不得按当前刊期、月号固定减一两个月、单行本出版日或商店默认每月1日推算真实发售日。

`works.debut` 还包含 `status`、`checked_at`、`notes` 和 `sources`。状态包括 `release_confirmed`（发行日／月有明确资料）、`issue_confirmed`（仅期次有依据）、`partial`、`conflict` 和 `not_applicable`（例如贷本单行本）。修正前的导入字段保留在 `works.original`。范围内109部已完成首轮逐项检索，其中8部有实际发行日／月资料、48部仅有首载期次依据、50部只有部分线索、2部来源冲突、1部非杂志初出；并非全部日期已补全。逐项证据、状态和待查队列见 [核对记录](data/research.md)，全部原表字段差异见 [差异清单](data/changes.md)。第三批关键词与检索结果在 `data/research-attempts.toml`，关键词不是逐字查询日志。`research-batch-*.mjs` 是可审阅的批次录入记录，会覆盖该批记录，不用于日常手工维护。`node scripts/research-report.mjs` 按固定初始提交重新生成报告。

详情字段后面的问号使用 `works.sources` 对应字段的来源，允许多个链接。只有查到支持该字段的依据时才填写；例如发行日和杂志期号往往需要不同来源。封面问号另读取 `cover_source`，各话另读 `chapters.sources`。未有依据的原表信息不附无关链接。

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

已找到的34张书影采用现有可取得的单行本／再版封面，不代表初刊装帧。短篇可采用已核实包含该篇的收录集封面，版本说明放在 `cover_edition` 并显示于详情。来源页面、原图地址和缩略图大小记录在 `data/cover-sources.json`，各作品也保留来源。原下载脚本限制尺寸在420×580内；研究批次新增的27张限制在320×448内，原图较小则不放大，新增文件均小于90KB。已目视剔除出版社与电商缺图占位及宣传横图；「ひとりぼっちのパンドラ」采用第2卷书影并明确注明。剩余75部保留独立透明PNG占位。

新核对的封面清单在 `data/cover-candidates.toml`，可用 `node scripts/fetch-researched-covers.mjs` 重新获取这批已审核图源，也可在命令后指定作品ID只下载这些条目；新增候选必须核对作者、版本和实际图像后再纳入清单。

需要再次获取脚本所列书影时：

```powershell
node scripts/fetch-covers.mjs
```

该脚本仅接受标题匹配的封面，网络失败时保留现有文件；不覆盖其他作品的手动图片。它会重写 TOML 的格式，但保留数据字段。

`scripts/import-markdown.mjs <源文件.md>` 是一次性导入工具，重新运行会覆盖当前 TOML 的手工修改和封面来源，不用于日常更新。

## 交互与排布

- 滚轮沿时间移动；Shift + 滚轮水平移动；Ctrl/Command + 滚轮缩放。
- 鼠标或手机单指拖拽平移，手机双指缩放；右下角提供缩放与复位按钮。
- 左侧点击年代跳转，旁边加减按钮收起／展开该年代。顶部大类标题或栏目导航菜单可合并杂志大类；收起后保留卡片并允许重叠。
- 卡片悬停或键盘聚焦时置顶放大，高亮对应栏目标题、已录入的各话时间点及原有年份标签；点击或手机轻点翻面查看详情。Escape、关闭按钮或点击面板外部返回。
- 原卡片翻面展开／收回为 900ms，横轴完整转动为 1100ms；系统开启“减少动态效果”时仅关闭时间点的装饰性循环脉冲，不取消这两项过渡。
- 右上搜索支持作品、作者、杂志和收录短篇集；选择结果定位卡片，页面上的搜索计数按钮可清除筛选。

卡片先按准确的时间锚点与栏目定位，在原杂志栏目内计算有限的纵向避让，并让所有横轴共用这一 Y 坐标。随后按时间区间分配横向槽位，复用不会严重遮挡的槽位，允许少量边缘重叠；栏目按槽位数量自动撑宽，卡片另有小幅确定性错位。每个杂志栏目有独立底色、边界与间隙。折叠年代时将作品排入三个疏开的行，并按需要重新分配横向槽位；折叠大类时合并栏目，按时间区间计算紧凑槽位，避免大面积遮挡。中央轴位于合并大类内部时仍保留轴两侧排布，折叠栏目不自动横移画布。列头位置直接跟随相机，与栏目背景同步，无独立位置缓动。连线保留真实锚点，并连接卡片靠轴一侧的上角。相同数据与折叠状态生成相同的布局。初始视图位于 1971 年附近，时间轴独立于画布，横向始终固定在视口中央，纵向仍与作品日期同步滚动和缩放。杂志栏目与列头可穿过中央，作品在三维投影后按视口坐标避让轴两侧各44px的区域，预留悬停放大空间；跨过中央时按卡片中心切换到另一侧，未受影响的作品保持原位。避让仅作用于显示坐标，不修改原始布局或三维旋转数据，连线始终从固定轴连到避让后的卡片上角。

右上角可切换中文、英文、日文，并在本机记住选择。界面、分组与详情标签随语言切换，作品原名、作者及原始备注保留原文；翻译定义在 `src/i18n.tsx`。字体采用 Google Fonts 的 [Noto Sans SC](https://fonts.google.com/noto/specimen/Noto+Sans+SC) 与 [Noto Sans JP](https://fonts.google.com/noto/specimen/Noto+Sans+JP)，通过 Fontsource 本地打包可变字体，正文和标题采用较厚字重，无需运行时访问 Google 服务。字体遵循包内 OFL 许可。

横轴切换时，以来源视图的卡片中心作为 X、目标视图的卡片中心作为 Z，共用时间坐标 Y。整批卡片只更新一个角度 θ：`x = X cosθ + Z sinθ`、`z = -X sinθ + Z cosθ`、`y = Y`；采用正交投影，卡片以面向观察者的方式保持文字可读，遮挡顺序由旋转后的 Z 决定。背景栏目平面和连线端点跟随同一角度，卡片位置不使用独立的 CSS 缓动。反向切换沿相同三维轨迹返回，也支持转动中反向。

详情没有独立的弹窗卡片副本。现有 `.work-card` 节点通过原生 Popover 顶层显示，原来的 `.card-front` 保留在同一个翻转容器内，背面信息成为该节点的背面。起点采用点击瞬间封面的实际视口矩形，终点是留出边距的视口矩形；展开时同步插值位置、宽高和 0→180° 翻转，收回沿同一条路径反向运行，到进度严格为 0 后才退出顶层。不依赖固定超时提前卸载。

新增横轴在 `src/dimensions.ts` 增加定义，提供分组、栏目、作品对应栏目与中央轴插入位置即可。布局、切换动画和折叠状态共用，不限制为两个维度。
