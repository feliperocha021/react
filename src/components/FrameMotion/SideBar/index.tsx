import { motion } from "framer-motion"
import { useState } from "react"

const SideBar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="flex">
      <button
        className="mb-4 p-2 bg-blue-500 text-white rounded cursor-pointer"
        onClick={() => setIsOpen(prev => !prev)}
      >
        Toggle Sidebar
      </button>

      <motion.div
        className="fixed left-0 top-0 h-full bg-gray-700 text-white p-4"
        initial={{ x: "-100%" }}
        animate={{ x: isOpen ? "0%" : "-100%" }}
        transition={{
          duration: 0.5,
          ease: "easeInOut"
        }}
      >
        <h2 className="text-lg font-bold">Sidebar</h2>
        <p>Some random content that will goes here.</p>
      </motion.div>

    </div>
  )
}

export default SideBar