import { motion } from "framer-motion"

const Keyframe = () => {
  return (
    <motion.div
      className="w-[300px] h-[300px] bg-yellow-300"
      animate={{
        scale: [1, 2, 2, 3, 4, 3, 2, 1],
        rotate: [0, 0, 270, 270, 0],
        borderRadius: ["28%", "20%", "50%", "55%", "20%"]
      }}
      transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
    />
  )
}

export default Keyframe