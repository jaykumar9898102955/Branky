import Image from 'next/image'
import Link from 'next/link'

type Props = {
  tag: string
  title: React.ReactNode
  text?: string
  image: { src: string; alt: string; width: number; height: number }
  crumb?: React.ReactNode
  children?: React.ReactNode
}

export default function PageHeader({ tag, title, text, image, crumb, children }: Props) {
  return (
    <header className="b-head">
      <div className="b-wrap b-two" style={{ '--cols': 'minmax(0,1.2fr) minmax(0,1fr)' } as React.CSSProperties}>
        <div className="b-stack b-load">
          {crumb}
          <div className="tag tag-blue">{tag}</div>
          <h1 className="b-h1">{title}</h1>
          <div className="b-bars" aria-hidden="true"><i /><i /></div>
          {text && <p className="b-p" style={{ maxWidth: 600 }}>{text}</p>}
          <div className="b-btns">
            <Link href="/contact" className="btn btn-orange btn-lg">Book Free Demo →</Link>
            {children}
          </div>
        </div>
        <div className="b-photo">
          <Image className="b-img" src={image.src} alt={image.alt} width={image.width} height={image.height} preload fetchPriority="high" />
        </div>
      </div>
    </header>
  )
}
