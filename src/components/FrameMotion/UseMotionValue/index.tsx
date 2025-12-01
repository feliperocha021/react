import { motion, useMotionValue } from "framer-motion"
import type { ChangeEvent } from "react"

const UseMotionValue = () => {
  const scale = useMotionValue(1)

  const changeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    scale.set(Number(e.target.value))
  }

  return (
    <div className="flex flex-col justify-center items-center">
      <motion.button 
        className="w-[300px] h-[300px] bg-yellow-300 mt-8 rounded-[50%]"
        style={{ scale: scale }}
      />
      <div className="mt-24">
        <input 
          type="range" 
          min={0.5} 
          max={2} 
          step={0.1} 
          defaultValue={1}
          onChange={changeHandler}
        />
      </div>
    </div>

  )
}

export default UseMotionValue