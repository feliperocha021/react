import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"

const ToastNotification = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const showToast = () => {
    setIsVisible(true);
    setTimeout(() => {
      setIsVisible(false);
    }, 3000);
  }

  return (
    <div className="flex flex-col items-center">
      <button
        className="mb-4 p-2 bg-teal-500 text-white rounded"
        onClick={showToast}
      >
        Show Notifications
      </button>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className="fixed top-4 right-4 p-4 bg-green-500 text-white rounded"
            initial={{ opacity: 0, y: -20}}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            Notification: Action Successfull!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ToastNotification