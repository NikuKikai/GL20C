import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

export type Locale = 'zh' | 'en' | 'ja'

const zh = {
  description: '整理20世纪GL与百合相关漫画的初出时间、刊载杂志、收录集、封面及资料来源。',
  source: '查证来源',
  aboutProject: '关于本项目', closeInfo: '关闭信息面板', profileLinks: '个人链接', homepage: '主页', constructionNotice: '本项目仍在建设中，资料可能存在遗漏或错误，请以所附来源为准。欢迎通过邮件或 Twitter 提供更正与补充。',
  releaseDate: '首载杂志发行日', dateResearch: '初出核对', notApplicable: '不适用',
  title: '20世纪 GL 漫画年表', reset: '回到初始位置', dimensions: '横轴维度', magazine: '杂志', relationship: '关系分类', works: '部作品', search: '搜索作品', columns: '栏目导航', language: '语言', searchPlaceholder: '作品 / 作者 / 杂志', clearSearch: '清除搜索', noResults: '没有匹配作品', canvas: '漫画时间轴画布', firstAppearance: '初出', decades: '年代', yScale: '纵向尺度', unknownDate: '年代不明', unknownDecade: '未定', zoomIn: '放大', zoomOut: '缩小', resetZoom: '重置缩放', viewControls: '视图控制', collapse: '收起', expand: '展开', closeDetails: '关闭详情', issueDate: '号年月', end: '终刊', issueStart: '初出期号', volumes: '卷数', chapters: '话数', shortStory: '短篇', volumeUnit: '卷', summary: '概要', collection: '收录短篇集', chapterDebuts: '各话初出', publicationRecord: '初出记录', notes: '备注', links: '相关链接', shopLinks: '商店', reviewLinks: '评论', referenceLinks: '资料', cover: '书影', missingCover: '封面待补', romance: '恋爱', protagonist: '主角', unknown: '待确认', unknownMagazine: '刊物不明', shojo: '少女漫画', josei: '女性漫画', other: '其他', main: '恋爱 · 主角', support: '恋爱 · 非主角', romanceGroup: '恋爱 · 主角待确认', ambiguous: '恋爱 △', no: '恋爱 ×', yearSuffix: '年代', chapterWord: '话',
}
type Message = keyof typeof zh
const messages: Record<Locale, Record<Message, string>> = {
  zh,
  en: {
    description: 'A research catalog of 20th-century GL and yuri manga, including first appearances, magazines, collected editions, covers, and sources.',
    source: 'Verify source',
    aboutProject: 'About this project', closeInfo: 'Close information panel', profileLinks: 'Profile links', homepage: 'Homepage', constructionNotice: 'This project is under construction. Information may be incomplete or incorrect; please check the cited sources. Corrections and additions are welcome by email or Twitter.',
    releaseDate: 'First issue on sale', dateResearch: 'Publication research', notApplicable: 'Not applicable',
    title: '20th-century GL manga', reset: 'Reset view', dimensions: 'Horizontal dimension', magazine: 'Magazine', relationship: 'Relationship categories', works: 'works', search: 'Search works', columns: 'Browse columns', language: 'Language', searchPlaceholder: 'Title / author / magazine', clearSearch: 'Clear search', noResults: 'No matching works', canvas: 'Manga timeline canvas', firstAppearance: 'Debut', decades: 'Decades', yScale: 'Y scale', unknownDate: 'Date unknown', unknownDecade: 'Undated', zoomIn: 'Zoom in', zoomOut: 'Zoom out', resetZoom: 'Reset zoom', viewControls: 'View controls', collapse: 'Collapse', expand: 'Expand', closeDetails: 'Close details', issueDate: 'issue date', end: 'Last appearance', issueStart: 'First issue', volumes: 'Volumes', chapters: 'Chapters', shortStory: 'Short story', volumeUnit: 'vol.', summary: 'Summary', collection: 'Collected in', chapterDebuts: 'Chapter debuts', publicationRecord: 'Publication record', notes: 'Notes', links: 'Related links', shopLinks: 'Shops', reviewLinks: 'Reviews', referenceLinks: 'References', cover: 'Book cover', missingCover: 'Cover pending', romance: 'Romance', protagonist: 'Protagonist', unknown: 'Unverified', unknownMagazine: 'Magazine unknown', shojo: 'Shōjo manga', josei: 'Josei manga', other: 'Other', main: 'Romance · lead', support: 'Romance · supporting', romanceGroup: 'Romance · role unknown', ambiguous: 'Romance △', no: 'Romance ×', yearSuffix: 's', chapterWord: 'Chapter',
  },
  ja: {
    description: '20世紀のGL・百合関連漫画の初出、掲載誌、収録作品集、書影と出典を整理する資料集。',
    source: '出典を確認',
    aboutProject: 'このプロジェクトについて', closeInfo: '情報パネルを閉じる', profileLinks: 'プロフィールのリンク', homepage: 'ホームページ', constructionNotice: '本プロジェクトは現在整備中です。情報に不足や誤りがある可能性がありますので、記載の出典をご確認ください。訂正・補足はメールまたは Twitter でお知らせください。',
    releaseDate: '初出誌の発売日', dateResearch: '初出調査', notApplicable: '該当なし',
    title: '20世紀GL漫画年表', reset: '初期位置に戻る', dimensions: '横軸の切り替え', magazine: '掲載誌', relationship: '関係性の分類', works: '作品', search: '作品を検索', columns: '掲載誌を探す', language: '言語', searchPlaceholder: '作品 / 作者 / 掲載誌', clearSearch: '検索をクリア', noResults: '該当する作品はありません', canvas: '漫画年表キャンバス', firstAppearance: '初出', decades: '年代', yScale: '縦スケール', unknownDate: '年代不明', unknownDecade: '未詳', zoomIn: '拡大', zoomOut: '縮小', resetZoom: '倍率をリセット', viewControls: '表示操作', collapse: '折りたたむ', expand: '展開', closeDetails: '詳細を閉じる', issueDate: '雑誌の年月', end: '最終掲載', issueStart: '初出号', volumes: '巻数', chapters: '話数', shortStory: '短編', volumeUnit: '巻', summary: '概要', collection: '収録短編集', chapterDebuts: '各話の初出', publicationRecord: '掲載記録', notes: '備考', links: '関連リンク', shopLinks: '書店・配信', reviewLinks: '感想・レビュー', referenceLinks: '資料', cover: '書影', missingCover: '書影未登録', romance: '恋愛', protagonist: '主役', unknown: '未確認', unknownMagazine: '掲載誌不明', shojo: '少女漫画', josei: '女性漫画', other: 'その他', main: '恋愛 · 主役', support: '恋愛 · 脇役', romanceGroup: '恋愛 · 主役未確認', ambiguous: '恋愛 △', no: '恋愛 ×', yearSuffix: '年代', chapterWord: '話',
  },
}

const groupKeys: Record<string, Message> = { shojo: 'shojo', josei: 'josei', other: 'other', unknown: 'unknown', main: 'main', support: 'support', romance: 'romanceGroup', ambiguous: 'ambiguous', no: 'no' }

const LocaleContext = createContext<{ locale: Locale; setLocale: (locale: Locale) => void } | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setCurrentLocale] = useState<Locale>(() => {
    try { const stored = localStorage.getItem('gl20c.language'); if (stored === 'zh' || stored === 'en' || stored === 'ja') return stored } catch { /* Storage can be unavailable in private browsing. */ }
    if (typeof navigator !== 'undefined') {
      for (const language of navigator.languages?.length ? navigator.languages : [navigator.language]) {
        const primary = language.toLowerCase().split(/[-_]/)[0]
        if (primary === 'zh' || primary === 'en' || primary === 'ja') return primary
      }
    }
    return 'en'
  })
  const setLocale = (next: Locale) => {
    setCurrentLocale(next)
    try { localStorage.setItem('gl20c.language', next) } catch { /* Keep the manual choice in memory when storage is unavailable. */ }
  }
  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : locale
    document.title = messages[locale].title
    const metadata = {
      'meta[name="description"]': messages[locale].description,
      'meta[property="og:title"]': messages[locale].title,
      'meta[property="og:description"]': messages[locale].description,
      'meta[property="og:locale"]': { zh: 'zh_CN', en: 'en_US', ja: 'ja_JP' }[locale],
      'meta[name="twitter:title"]': messages[locale].title,
      'meta[name="twitter:description"]': messages[locale].description,
    }
    for (const [selector, content] of Object.entries(metadata)) {
      document.querySelector(selector)?.setAttribute('content', content)
    }
  }, [locale])
  return <LocaleContext.Provider value={{ locale, setLocale }}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) throw new Error('LocaleProvider is missing')
  const { locale } = context
  const t = (key: Message) => messages[locale][key]
  return {
    ...context, t,
    date: (value: string) => value ? value.replaceAll('-', '.') : t('unknownDate'),
    group: (id: string, fallback: string) => groupKeys[id] ? t(groupKeys[id]) : fallback,
    lane: (id: string, label: string, dimension: string) => dimension === 'relationship' && groupKeys[id] ? t(groupKeys[id]) : label === '掲載誌不明' ? t('unknownMagazine') : label,
    decade: (year: number) => `${year}${t('yearSuffix')}`,
    action: (collapsed: boolean, label: string) => `${t(collapsed ? 'expand' : 'collapse')} ${label}`,
    chapter: (title: string) => title.replace(/^第 (\d+) 话$/, (_, n: string) => locale === 'en' ? `Chapter ${n}` : locale === 'ja' ? `第${n}話` : `第 ${n} 话`),
  }
}
