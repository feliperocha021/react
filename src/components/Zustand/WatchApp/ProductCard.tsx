import { useEffect, useState } from "react";
import { useWatchStore } from "../../../store/useWatchStore";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface Product {
  id: string;
  title: string;
  price: number;
  img: {
    black: string;
    [key: string]: string | undefined;
  }
}

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const {
    productStates,
    setProductImage, 
    setProductHover, 
    initializeProduct 
  } = useWatchStore()

  const productState = productStates[product.id] || {};
  const currentImage = productState.currentImage || product.img.black;
  const hover = productState.hover || false;
  const images = Object.values(product.img);

  const [direction, setDirection] = useState<"left" | "right">("right");

  useEffect(() => {
    initializeProduct(product.id, product.img.black)
  }, [product.id, product.img.black, initializeProduct]);

  const handlePrev = () => {
    setDirection("left");
    const currentIndex = images.indexOf(currentImage);
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    setProductImage(product.id, images[prevIndex] ?? product.img.black);
  }

  const handleNext = () => {
    setDirection("right");
    const currentIndex = images.indexOf(currentImage);
    const nextIndex = (currentIndex + 1) % images.length;
    setProductImage(product.id, images[nextIndex] ?? product.img.black);
  }

  return (
    <div
     className="relative w-md m-4 border-[#ECECEC] ml-12 p-4"
     onMouseEnter={() => setProductHover(product.id, true)}
     onMouseLeave={() => setProductHover(product.id, false)}
    >
      <div className="relative bg-gray-200 p-4 flex justify-center items-center">
        <img
          className={`object-cover w-48 h-48 rounded-md
            ${direction === "right" ? "animate-slideInRight" : "animate-slideInLeft"}`}
          key={currentImage}
          src={currentImage} 
          alt={product.title}
        />
        {hover && (
          <div className="absolute inset-0 flex items-center justify-between px-4">
            <button 
              className="text-white"
              onClick={handlePrev}
            >
              <FaChevronLeft className="bg-gray-300 rounded-full" />
            </button>
            <button 
              className="text-white"
              onClick={handleNext}
            >
              <FaChevronRight className="bg-gray-300 rounded-full" />
            </button>
          </div>
        )}
      </div>
      <div className="mt-4">
        <h2>{product.title}</h2>
        <p>${product.price}</p>
      </div>
    </div>
  )
}

export default ProductCard