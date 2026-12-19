// 文化財指定的顯示名稱；資料為空字串時表示查無國家指定
export function designationLabel(d: string): string {
  if (d === '国宝') return '國寶'
  if (d === '重要文化財') return '重要文化財'
  return '未指定'
}
