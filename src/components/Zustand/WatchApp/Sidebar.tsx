import { useState } from "react";
import Navigation from "./Navigation"
import { useFilterStore } from "../../../store/useFilterStore";
import { FiChevronDown, FiX } from "react-icons/fi";
import { data } from "../../../db/data"; 

interface FilterState {
  selectedCountries: string[];
  selectedColors: string[];
  selectedPriceRange: { min: number; max: number } | null;
  setSelectedCountries: (countries: string[]) => void;
  setSelectedColors: (colors: string[]) => void;
  setSelectedPriceRange: (range: { min: number; max: number } | null) => void;
  clearFilters: () => void;
}

interface Product {
  country: string;
  price: number;
  img: {
    black: string;
    [key: string]: string | undefined;
  }
}

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [countryDropdown, setCountryDropdown] = useState<boolean>(false);
  const [colorDropdown, setColorDropdown] = useState<boolean>(false);
  const [priceDropdown, setPriceDropdown] = useState<boolean>(false);

  const { 
    selectedCountries,
    selectedColors,
    selectedPriceRange,
    setSelectedCountries,
    setSelectedColors,
    setSelectedPriceRange,
    clearFilters
  } = useFilterStore();

  const uniqueCountries = Array.from(
    new Set(data.map((item: Product) => item.country))
  )
  
  const toggleSidebar = () => setIsOpen(prev => !prev);
  const toggleCountryDropdown = () => setCountryDropdown(prev => !prev);
  const toggleColorDropdown = () => setColorDropdown(prev => !prev);
  const togglePriceDropDown = () => setPriceDropdown(prev => !prev);

  const handleCountrySelection = (country: string) => {
    setSelectedCountries(selectedCountries.includes(country) ? selectedCountries.filter((c) => c !== country) :
    [...selectedCountries, country]);
  }

  const handleColorSelection = (color: string) => {
    setSelectedColors(selectedColors.includes(color) ? selectedColors.filter((c) => c !== color) :
    [...selectedColors, color]);
  }

  const handlePriceRangeSelection = (range: { min: number; max: number; label: string } | null ) => {
    setSelectedPriceRange(range);
  }

  return (
    <div>
      <Navigation toggleSidebar={toggleSidebar} />

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-80 bg-white shadow-lg transform
          ${isOpen ? "translate-x-0" : "-translate-x-full"} transition-transform
          duration-300 ease-in-out z-3`}
      >
        {/* Header with close button */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">Filters</h2>
          <button className="text-xl" onClick={toggleSidebar}>
            <FiX />
          </button>
        </div>

        {/* Filters */}
        <div className="p-4 space-y-6">
          {/* Country Filter */}
        <div>
          <button 
            className="flex justify-between items-center w-full text-left cursor-pointer"
            onClick={toggleCountryDropdown}
          >
            <span className="font-medium">Country</span>
            <FiChevronDown 
              className={`transform ${countryDropdown ? "rotate-180" : "rotate-0"}`}
            />
          </button>

          {countryDropdown && (
            <div className="mt-2 space-y-2">
              {uniqueCountries.map((country, index) => (
                <div 
                  className="flex items-center"
                  key={index}
                  onClick={() => handleCountrySelection(country)}
                >
                  <input 
                    className="mr-2"
                    type="checkbox"
                    checked={selectedCountries.includes(country)}
                    onChange={() => handleCountrySelection(country)}
                  />
                  <span>{country}</span>
                </div>
              ))}
            </div>
          )}
        </div>

          {/* Color Filter */}
          <div>
            <button
              className="flex justify-between items-center w-full text-left"
              onClick={toggleColorDropdown}
            >
              <span className="font-medium">Color</span>
              <FiChevronDown className={`transform ${colorDropdown ? "rotate-180" : "rotate-0"}`}/>
            </button>

            {colorDropdown && (
              <div className="mt-2 space-y-2">
                {["black", "brown", "red", "white", "golden"].map((color) => (
                  <div 
                    className="flex items-center" 
                    key={color}
                    onClick={() => handleColorSelection(color)}
                  >
                    <input
                      className="mr-2"
                      type="checkbox"
                      checked={selectedColors.includes(color)}
                      onChange={() => handleColorSelection(color)}
                    />
                    <span>{color}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Price Filter */}
          <div>
            <button 
              className="flex justify-between items-center w-full text=left"
              onClick={togglePriceDropDown}
            >
              <span className="font-medium">Price</span>
              <FiChevronDown className={`transform ${priceDropdown ? "rotate-180" : "rotate-0"}`} />
            </button>
            {priceDropdown && (
              <div className="mt-2 space-y-2">
                {[
                  { label: "Bellow $300", min: 0, max: 300 },
                  { label: "$300 - $600", min: 300, max: 600 },
                  { label: "Above $600", min: 600, max: Infinity }
                ].map((range) => (
                  <div
                    className="flex items-center"
                    key={range.label}
                    onClick={() => handlePriceRangeSelection(range)}
                  >
                    <input
                      className="mr-2"
                      type="radio"
                      checked={selectedPriceRange?.label === range.label} 
                      onChange={() => handlePriceRangeSelection(range)}
                    />
                    <span>{range.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t flex justify-between">
            <button 
              className="bg-black text-white px-4 py-2 rounded"
              onClick={clearFilters}
            >
              Clear All
            </button>
          </div>
        </div>
      </div>
      {/* Background Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-2"
          onClick={toggleSidebar}
        >
        </div>
      )}
    </div>
  )
}

export default Sidebar