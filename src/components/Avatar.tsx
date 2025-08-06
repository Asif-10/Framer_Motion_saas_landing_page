import React, { HtmlHTMLAttributes } from 'react'
import { twMerge } from 'tailwind-merge'

const Avatar = (props: HtmlHTMLAttributes<HTMLDivElement>) => {
  const {className, children,...otherProps}=props
    return (
    <div className={twMerge("size-20 overflow-hidden rounded-full border-4 border-blue-500 p-1 bg-neutral-900",className)}{...otherProps}>{children}</div>
  )
}

export default Avatar