import ProductCard from "../components/Zustand/WatchApp/ProductCard";
import Sidebar from "../components/Zustand/WatchApp/Sidebar";
import { data } from "../db/data";
import { useFilterStore } from "../store/useFilterStore";

interface Product {
  id: string;
  country: string;
  img: {
    black: string;
    [key: string]: string | undefined;
  }
  price: number;
}


const WatchApp = () => {
  const {
    selectedCountries,
    selectedColors,
    selectedPriceRange
   } = useFilterStore((state) => state);

  const filteredData = data.filter((item: Product) => {
    const matchesColor =
      selectedColors.length === 0 ||
      Object.keys(item.img).some((color) => selectedColors.includes(color));

    const matchesCountry =
      selectedCountries.length === 0 ||
      selectedCountries.includes(item.country);

    const matchesPrice = selectedPriceRange
      ? item.price >= selectedPriceRange.min &&
        item.price <= selectedPriceRange.max
      : true;

    return matchesColor && matchesCountry && matchesPrice;
  });

  return (
    <div>
      <Sidebar />
      <div className="p-4 flex flex-wrap justify-center items-center">
        {filteredData.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default WatchApp