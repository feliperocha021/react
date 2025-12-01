import { motion } from "framer-motion"

const Gestures = () => {
  return (
    <div className="flex flex-col gap-20">
      {/* WHILE HOVER */}
      <motion.div
        className="w-[300px] h-[300px] bg-yellow-300"
        whileHover={{
          scale: 1.2,
          rotate: 10,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
        }}
      >
      </motion.div>
      {/* WHILE TAP */}
      <motion.div
        className="w-[300px] h-[300px] bg-yellow-300"
        whileTap={{
          scale: 0.8,
          backgroundColor: "red",
        }}
        transition={{
          type: "spring",
          stiffness: 300,
        }}
      >
      </motion.div>
      {/* WHILE DRAG */}
      <motion.div
        className="w-[300px] h-[300px] bg-yellow-300"
        drag
        dragConstraints={{
          top: -50,
          left: -50,
          right: 50,
          bottom: 50,
        }}
      >
      </motion.div>
    </div>
  )
}

export default Gestures