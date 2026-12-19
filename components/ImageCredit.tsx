import { Statue } from '@/lib/types'

const linkStyle = { color: '#9a8870', textDecoration: 'underline' }

// 圖片授權標示：CC BY / BY-SA 須標作者、授權名稱與條款連結
export default function ImageCredit({ statue, marginTop }: { statue: Statue; marginTop: string }) {
  const wrap = {
    marginTop, fontSize: '9px', color: '#aaa', lineHeight: 1.7,
    fontFamily: 'var(--font-noto-sans)', letterSpacing: '0.05em',
  }

  if (!statue.image_url) {
    return <div style={wrap}>本尊暫無可公開使用的授權圖片。</div>
  }
  if (!statue.image_page) return null

  return (
    <div style={wrap}>
      圖片：{statue.image_author || '作者不詳'}／
      {statue.image_license_url ? (
        <a href={statue.image_license_url} target="_blank" rel="noopener noreferrer license" style={linkStyle}>
          {statue.image_license}
        </a>
      ) : (
        statue.image_license
      )}
      ／
      <a href={statue.image_page} target="_blank" rel="noopener noreferrer" style={linkStyle}>
        Wikimedia Commons
      </a>
      {statue.image_note && <div>{statue.image_note}</div>}
    </div>
  )
}
