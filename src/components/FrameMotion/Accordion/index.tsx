import { useState } from "react";
import { motion } from "framer-motion";

const Accordion = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-64 mx-auto">
      {/* Cabeçalho fixo */}
      <button
        onClick={() => setIsOpen(prev => !prev)}
        className="flex items-center justify-between w-full p-3 bg-blue-500 text-white rounded rounded-b-none"
      >
        <span>Learn More</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          ▼
        </motion.span>
      </button>

      {/* Conteúdo absoluto abaixo */}
      <motion.div
        className="absolute left-0 right-0 bg-gray-100 text-gray-800 rounded-b
        overflow-hidden top-full"
        initial={false}
        animate={{
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <div className="p-3">
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Praesentium impedit aut quas ipsa laudantium iste architecto commodi, voluptatem ut, quidem pariatur libero eaque iure similique in cupiditate sequi dignissimos. Aperiam?
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Accordion;
