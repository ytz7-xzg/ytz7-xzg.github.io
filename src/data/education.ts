/**
 * 教育 / 经历列表的唯一来源。
 *
 * 中英文学术页都从这里取；分语言字段用 Bilingual 包一层，
 * zh 缺省时自动回退到 en。加一条经历只需要改这里。
 */

import type { Bilingual } from './publications'

export interface EducationEntry {
  /** 学校 */
  school: Bilingual
  /** 院系 / 实验室 */
  department: Bilingual
  /** 起止时间 */
  period: Bilingual
  /** 学位 / 身份（可选） */
  degree?: Bilingual
  /** 地点（可选） */
  location?: Bilingual
  /** 备注（可选） */
  note?: Bilingual
}

// 在这里填你的教育经历，首页会自动显示「Education」区块；留空数组则不显示。示例：
// {
//   school: { en: 'Your University', zh: '你的大学' },
//   department: { en: 'School of ...', zh: '某某学院 · 某某专业' },
//   period: { en: '2024.09 – present', zh: '2024.09 – 至今' },
//   location: { en: 'Qingdao, China', zh: '青岛' }
// }
export const education: EducationEntry[] = []

function pickText(value: Bilingual, isZh: boolean): string {
  return isZh ? (value.zh ?? value.en) : value.en
}

function pickOptional(value: Bilingual | undefined, isZh: boolean): string | undefined {
  return value ? pickText(value, isZh) : undefined
}

export function localizeEducation(locale?: string) {
  const isZh = locale === 'zh'
  return education.map((entry) => ({
    school: pickText(entry.school, isZh),
    department: pickText(entry.department, isZh),
    period: pickText(entry.period, isZh),
    degree: pickOptional(entry.degree, isZh),
    location: pickOptional(entry.location, isZh),
    note: pickOptional(entry.note, isZh)
  }))
}
