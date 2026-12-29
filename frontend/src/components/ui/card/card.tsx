import React from 'react'
import './card.scss'

type CardProps = {
  type: 'wide' | 'square' | 'tall',
  width?: number | string,
  height?: number | string,
  shadow?: boolean,
  background?: string,
  innerLayout?: 'rowStart' | 'rowCenter' | 'rowEnd' | 'columnStart' | 'columnCenter' | 'columnEnd',
  children?: React.ReactNode
}

export const Card = ({type, width, height, shadow, background, innerLayout, children}: CardProps) => {
  return (
    <div className={`c-card c-card__type--${type} c-card__innerLayout--${innerLayout} ${shadow ? 'c-card__shadow-active' : ''}`} style={{width: width, height: height, backgroundColor: background}}>
      {children}
    </div>
  )
}