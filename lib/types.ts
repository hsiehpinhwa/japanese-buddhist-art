export interface Statue {
  id: number
  era: string
  year: string
  name_ja: string
  material: string
  sculptor: string
  location: string
  prefecture: string
  designation: string  // '国宝' | '重要文化財'
  type: string
  description: string
  explanation: string
  image_source: string
  image_url: string
  // 圖片授權（Wikimedia Commons）；無授權圖時皆為空字串
  image_author?: string
  image_license?: string
  image_license_url?: string
  image_page?: string
  image_note?: string
  // 圖片拍的是供奉本尊的佛堂或寺院，不是佛像本身
  image_is_hall?: boolean
  // 無授權圖時，外連到可看照片的官方頁（不轉載圖片）
  photo_link_url?: string
  photo_link_site?: string
}
