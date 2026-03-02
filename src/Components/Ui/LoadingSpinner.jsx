import React from 'react'

const LoadingSpinner = ({text='Loading...'}) => {
  return (
    <>
      <div className="flex flex-col items-center justify-center h-96">
        <div className="w-12 h-12 border-3 border-[#fcf2f2] border-t-[#fcd31d] rounded-full
        animate-spin"></div>
        <p className='mt-4 text-gray-500 text-sm'>{text}</p>

      </div>
    </>
  )
}

export default LoadingSpinner
