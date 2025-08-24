import React from 'react'
import bg1 from '/background1.png'

const ImageBackground = () => {
  return (
    <>
      <div
        style={{ backgroundImage: `url(${bg1})` }}
        className="relative h-[100vh] w-[100vw] bg-center font-std font-medium text-gray-300 ">
        <div className='absolute h-full w-full flex flex-col justify-center items-center '>
          <div className='flex flex-col items-center'>
            <h1 className='text-6xl m-1 '>Aftertone</h1>
            <h3 className='text-3xl m-1 '>Just take a slow deep breath</h3>
          </div>
          <div className='relative top-40'>
            <h2 className='text-4xl '>We need rest in life</h2>
          </div>
        </div>
      </div>
    </>
  )
}

export default ImageBackground