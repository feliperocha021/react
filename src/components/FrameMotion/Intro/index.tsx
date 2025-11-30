import { motion } from "framer-motion"

import styles from "./intro.module.css"

const Intro = () => {
  return (
    <div>
      <motion.div 
        className={styles.box}
        initial={{x: 0}}
        animate={{ x: 100 }}
        transition={{ delay: 2, duration: 1, ease: "linear" }}
      />
    </div>
  )
}

export default Intro