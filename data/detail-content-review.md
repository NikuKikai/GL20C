# 详情概要与链接整理

2026-12-14。原始113条，页面仍显示109条。初出、作者、收录集、封面及各话数据未改动。

- 原表28条非空概要为未经来源整理的备注，归档于 original.summary，不再直接展示；9个旧关联链接以JSON字符串归档于 original.links。
- 补入14条简短概要，逐条附 sources.summary。依据为二次资料，未视作初刊原文；不从作者页、杂志页、别作或短篇集的其他篇目推导剧情。
- links改为category、label、url对象，按商店、评论、资料分组；空栏目不显示。商品链接来自对应封面版本或原关联链接，不自动加入初刊杂志商品页。
- 概要专用页只留在文字后的问号中；初出和封面证据留在各自字段问号中。
- 唇的作者旧介绍页与linkclub书目页返回404，未凭空补写内容，原URL保留于original；名香智子目录返回403，保留为资料链接，待恢复查证。

## 新增概要

|作品|概要来源|
|---|---|
| work-003 ガラスの城 | [来源](https://mangal-db.com/manga/garasu-no-shiro) |
| work-008 摩耶の葬列 | [来源](https://mangal-db.com/manga/maya-no-souretsu) |
| work-013 花のようなリリベット | [来源](https://mangal-db.com/manga/hana-no-youna-lilibeth) |
| work-015 おにいさまへ… | [来源](https://mangal-db.com/manga/onii-sama-e) |
| work-034 白薔薇ロマン | [来源](https://mangal-db.com/manga/shirobara-roman) |
| work-039 櫻の園 | [来源](https://mangal-db.com/manga/sakura-no-sono) |
| work-042 パロスの剣 | [来源](https://mangal-db.com/manga/paros-no-ken) |
| work-048 Moonlight Flowers 月下美人 | [来源](https://mangal-db.com/manga/moonlight-flowers) |
| work-071 リカって感じ！？ | [来源](https://en.wikipedia.org/wiki/Rica_'tte_Kanji!%3F) |
| work-076 シーツの隙間 | [来源](https://mangal-db.com/manga/sheets-no-sukima) |
| work-082 ひみつの階段 | [来源](https://ja.wikipedia.org/wiki/ひみつの階段) |
| work-093 禁断のくちづけ | [来源](http://occult-atoaji.sakura.ne.jp/?p=6910) |
| work-097 デッサン | [来源](https://mangal-db.com/manga/dessin) |
| work-101 ピエタ | [来源](https://mangal-db.com/manga/piet) |

## 分类数量

- shop: 75
- review: 26
- reference: 2

## 维护与验证

直接修改年代TOML。scripts/detail-content-update.mjs是本次审核迁移记录，会重设对应概要，不要覆盖后续人工维护。Markdown导入不再把私人备注当成概要，也不自动发布未经分类的链接。

45项测试、TypeScript与Vite生产构建通过。桌面1280×720、手机390×844核实概要问号、来源弹窗、书名号和评论分组，初始打开详情无页面溢出，无项目控制台错误。数据对比确认仅概要、关联链接、概要来源和新增原始归档有变化。
