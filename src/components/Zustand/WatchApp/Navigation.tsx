import { IoBagOutline, IoFilterOutline } from "react-icons/io5"

interface NavigationProps {
  toggleSidebar: () => void;
}

const Navigation = ({ toggleSidebar }: NavigationProps) => {
  return (
    <div
      className="mt-8 container w-[90%] ml-20 flex justify-between items-center"
    >
      <h1>
        <IoFilterOutline
        onClick={toggleSidebar}
          size={27} 
          className="cursor-pointer" 
        />
      </h1>

      <nav>
        <ul className="flex items-center mr-8 space-x-4">
          <li>Search</li>
          <li>Help</li>
          <li>My Account</li>
        </ul>
      </nav>

      <IoBagOutline size={24}/>
    </div>
  )
}

export default Navigation