import { motion } from "framer-motion"

const BouncingLoader = () => {
  return (
    <div className="flex justify-center items-center space-x-2">
      {[...Array(3)].map((_, index) => {
        return (
          <motion.div
            key={index}
            className="w-4 h-4 bg-teal-500 rounded-full"
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 0.5,
              ease: "easeInOut",
              repeat: Infinity,
              delay: index * 0.5,
              repeatDelay: 1
            }}
          >
          </motion.div>
        )
      })}
    </div>
  )
}

export default BouncingLoader