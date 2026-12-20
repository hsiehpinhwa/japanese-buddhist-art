// 圖片是佛堂或寺院、不是佛像本身時，疊在圖上的小標
export default function HallBadge({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const sm = size === 'sm'
  return (
    <span style={{
      position: 'absolute', bottom: sm ? '2px' : '8px', zIndex: 1,
      ...(sm ? { left: '2px' } : { right: '8px' }),
      background: 'rgba(26,21,16,0.78)', color: '#f5efe2',
      fontSize: sm ? '7px' : '9px', padding: sm ? '1px 3px' : '2px 6px',
      letterSpacing: '0.08em', fontFamily: 'var(--font-noto-sans)', borderRadius: '1px',
    }}>
      {sm ? '佛堂' : '佛堂照片'}
    </span>
  )
}
