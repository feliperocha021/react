import { motion } from "framer-motion"
import { useState } from "react"

const FlippingCard = () => {
  const [isFlipped, setIsFlipped] = useState<boolean>(false)

  return (
    <motion.div
      className="perspective-1000"
      onClick={() => setIsFlipped(prev => !prev)}
    >
      <motion.div
        className="relative w-64 h-40 rounded-lg shadow-lg preserve-3d"
        variants={{
          front: { rotateY: 0 },
          back: { rotateY: 180 },
        }}
        initial="front"
        animate={isFlipped ? "back" : "front"}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        {/* Frente: visível quando o container está em 0° */}
        <div className="absolute inset-0 bg-white flex items-center justify-center text-xl font-bold backface-hidden text-black">
          Front Side
        </div>

        {/* Verso: rotacionado 180°, visível quando o container está em 180° */}
        <div className="absolute inset-0 bg-blue-500 flex items-center justify-center text-xl font-bold rotate-y-180 backface-hidden">
          Back Side
        </div>
      </motion.div>
    </motion.div>
  )
}

export default FlippingCard
