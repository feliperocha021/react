import { motion, useMotionValue, useTransform } from "framer-motion"

const UseTransform = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const backgroundColor = useTransform(x, [-100, 100], ["#ff0000", "#00ff00"]);

  return (
    <motion.div 
      className="w-32 h-32 flex items-center justify-center rounded-lg
      shadow-lg cursor-pointer bg-yellow-300"
      drag
      dragConstraints={{
        left: -200,
        right: 200,
        top: -200,
        bottom: 200,
      }}
      style={{ 
        x: x,
        y: y,
        backgroundColor,
       }}
    >
      <span className="text-white">
        Drag Me!
      </span>
    </motion.div>
  )
}

export default UseTransform