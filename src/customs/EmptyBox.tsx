import React from 'react'

const EmptyBox = ({title}: {title: string}) => {
  return (
    <div className='flex flex-col items-center'>
     <div className='text-2xl font-bold'>{title}</div>
    </div>
  )
}

export default EmptyBox