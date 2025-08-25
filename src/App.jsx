import { useEffect, useState } from 'react'
import './App.css'
import ImageBackground from './components/ImageBackground'

function App() {
  const [scroll, setScroll] = useState(true)

  useEffect(() => {
    console.log("ehe")
    const handleKeyDown = (e) => {
      console.log("Keypress: ", e.key)
      // TODO: [Bug][Solved] Arrow key press are not registered. Resolved. 
      // Note: keypress - does not consider arrow keys. keydown - consider every key
      if (e.key == 'ArrowUp') setScroll(false);
      else setScroll(true)
    }

    window.addEventListener('keydown', handleKeyDown);
    // window.addEventListener('scroll', (e) => console.log(e.target)) // sad, my mouse scroll is broken

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])



  return (
    <div className='h-[100vh] w-[100vw] lg:px-[10vw] flex flex-col items-center bg-black '>
      <div
        id='image-background-container'
        className={`transition-all duration-150 ${scroll ? "h-full w-[90%] mt-[2vh]  rounded-4xl overflow-hidden " : "h-[100vh] w-[100vw] "} `

        }>
        <ImageBackground />
      </div>
      {scroll ?
        <div className={` ${scroll ? 'flex' : 'hidden' } h-[20vh] w-[90%] mb-[2vh] transition-all duration-150 text-gray-300 flex flex-col gap-[2vh]`}>
          <div id="title" className='text-4xl font-semibold'>Breathing.</div>
          <div id="info" className='flex flex-col md:flex-row justify-between text-2xl '>
            <div id="channel-info" className='flex flex-row gap-2'>
              <div id="dp" className='h-15 w-15 rounded-full overflow-hidden'><img src='dp.png' className='' ></img></div>
              <div id="channel">
                <div id="channel-name">Aftertone</div>
                <div id="sub-count" className='text-xl text-gray-500 '>69.23k subscribers</div>
              </div>
              <div id="subscribe-button" className='px-3 py-1 bg-gray-100 text-gray-900 flex rounded-full'><button>Subscribe</button></div>
            </div>
            <div id="buttons" className='flex gap-2 my-1'>
              <div id="toggle-bg" className='bg-slate-600 px-3 py-1 flex rounded-full ' ><button>Toggle Bg</button></div>
              <div id="personal-contact" className='bg-slate-600 px-3 py-1 flex gap-1 rounded-full'>
                <div id="cv-site" ><button>CV Site</button></div>
                <div>|</div>
                <div id="hire-me" ><button>Hire Me</button></div>
              </div>
            </div>
          </div>
        </div>
        : <></>
      }
    </div>
  )
}

export default App
