import { useRef, useState } from 'react'
import './App.css'
import { useModalContext } from './components/modalContextProvider'

function App() {
  const [count, setCount] = useState(0)
  const { triggerModal } = useModalContext()

    
  const increment = () => {
    setCount(v => v+1)
  }
  const decrement = () => {
    setCount(v => v>0 ? v-1 : v)
  }

  return (<div className='w-full h-screen flex items-center justify-center'>
      <div className='p-5 w-full h-fit flex
      items-center
       gap-5 justify-center flex-col '>
        <p className="capitalize py-2 px-4 font-bold text-center font-medium">
          count : {count}
        </p>

        <div className='flex gap-5'>
          <button className='w-fit btn btn-neutral'
        onClick={() => triggerModal({message: "Confirmez-vous l'action ?" , fonction: increment, open: true }) }
        >Incrémenter</button>

        <button className='w-fit btn btn-neutral btn-outline'
        onClick={() => triggerModal({message: "Confirmez-vous l'action ?" , fonction: decrement, open: true }) }
        >decrémenter</button>
        </div>
      </div>
    </div>  )
}

export default App
