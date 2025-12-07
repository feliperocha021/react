import { motion } from "framer-motion"

const SpinnerLoader = () => {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{
        repeat: Infinity,
        duration: 1,
        ease: "linear",
      }}
      style={{
        width: 50,
        height: 50,
        border: "4px solid #ccc",
        borderTop: "4px solid transparent",
        borderRadius: "50%",
      }}
    />
  )
}

export default SpinnerLoader