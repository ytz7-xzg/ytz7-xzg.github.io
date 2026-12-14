/**
 * 论文列表的唯一来源（single source of truth）。
 *
 * 中英文学术页都从这里取数据：
 *   - 共享：作者、年份、venue 类型、状态、**链接**（链接只维护这一份，避免两边写岔）
 *   - 分语言：标题、摘要、venue 显示名（如 Automation of Electric Power Systems / 电力系统自动化）
 *
 * 之前两份页面各写一遍数据，结果同一条 arXiv 链接在中文页被标成 website，
 * 还缺了 GitHub / ModelScope / ICML 入口——所以统一到这里。
 */

export interface PublicationLink {
  type: string
  href: string
}

export interface PublicationAuthor {
  name: string
  isMe?: boolean
  isEqual?: boolean
  isCoreContributor?: boolean
  role?: 'corresponding' | 'project-leader'
}

/** 同一个字段的中英文两版；zh 缺省时回退到 en */
export interface Bilingual {
  en: string
  zh?: string
}

export interface Publication {
  title: Bilingual
  authors: PublicationAuthor[]
  venue: Bilingual
  year: string
  type: 'conference' | 'journal' | 'workshop' | 'preprint'
  status: 'published' | 'accepted' | 'under-review' | 'preprint'
  links: PublicationLink[]
  abstract: Bilingual
}

export const publications: Publication[] = []

/** 按语言把双语字段展开成 PublicationSection 需要的扁平结构 */
export function localizePublications(locale: string | undefined) {
  const isZh = locale === 'zh'
  return publications.map((pub) => ({
    ...pub,
    title: isZh ? (pub.title.zh ?? pub.title.en) : pub.title.en,
    venue: isZh ? (pub.venue.zh ?? pub.venue.en) : pub.venue.en,
    abstract: isZh ? (pub.abstract.zh ?? pub.abstract.en) : pub.abstract.en
  }))
}
