
import Image from "next/image";
import { TiClipboard } from "react-icons/ti";
import { IoMdNotificationsOutline } from "react-icons/io";
import { GiHamburgerMenu } from "react-icons/gi";

const Navbar = () => {
  return (
    <div className="h-full flex items-center justify-between px-4 sm:px-8 md:px-12 lg:px-32 2xl:px-64">
      <div className="bg-white w-full flex items-center justify-between h-16">
        {/* left side */}
        <div className="flex items-center space-x-4">
          {/* three line button */}
          <div className="cursor-pointer"><GiHamburgerMenu /></div>
          {/* logo */}
          <div className="logo cursor-pointer">
            <Image src="/images/logo.webp" alt="logo" width={100} height={40} />
          </div>
        </div>

        {/* right side */}
        <div className="flex items-center space-x-4">
            {/* 1 */}
          <button className="bg-red-700 text-white p-1 text-sm rounded cursor-pointer">Select City</button>
          {/* 2 */}
          <div className="font-bold text-2xl cursor-pointer"><TiClipboard /></div>
          {/* 3 */}
          <div className=" font-bold text-2xl cursor-pointer"><IoMdNotificationsOutline /></div>
        </div>
      </div>
    </div>
  );
};
export default Navbar;
