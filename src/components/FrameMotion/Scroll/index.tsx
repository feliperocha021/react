import { motion } from "framer-motion"

const Scroll = () => {
  return (
    <div>
      <h1 className="text-center text-3xl mb-4">
        Scroll Down To See The Animation
      </h1>
      <div className="h-screen"></div>
      <div
        className="flex justify-center items-start mt-120"
      >
        <div
          className="h-[200vh] w-full flex justify-center items-center"
        >
          <motion.div
            className="bg-white rounded-lg p-6 shadow-lg text-center"
            initial={{
              scale: 0.5,
              opacity: 0,
            }}
            whileInView={{
              scale: 1.1,
              opacity: 1,
              y: -200,
            }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold mb-2 text-black">
              Amazing Card
            </h2>
            <p className="text-gray-600">
              This card animates beautifully into view!
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Scroll
