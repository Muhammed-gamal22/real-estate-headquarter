import { ChildrenType } from '@/types'
import React from 'react'
const CardLayout = ({children,className}:ChildrenType & {className?:string}) => {
  return (
    <div className={`p-4 shadow-md bg-white rounded-lg ${className}`}> 
        {children}
    </div>
  )
}

export default CardLayout