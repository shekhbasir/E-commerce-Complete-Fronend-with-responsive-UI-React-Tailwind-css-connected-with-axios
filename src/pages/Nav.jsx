//here i amgoignnnt oo wrting the code for the navigation
import React from "react";
import logo1 from "../assets/logo1.gif";
import { Search, ShoppingCart, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

function Nav() {
  return (
    <div className="h-[70px] w-full bg-amber-500 flex justify-between">
      <div className="w-[50vw] flex justify-evenly  ">
        <div>
          <img className="h-[70px] w-[150px] rounded-[10px] " src={logo1} />
        </div>
        <div className="mt-[20px]">
          <form>
            <div className="relative w-[350px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />

              <input
                type="text"
                placeholder="Search..."
                className="h-[30px] w-full bg-amber-50 hover:bg-amber-100 pl-10 rounded-lg outline-none"
              />
            </div>
          </form>
        </div>
      </div>
      <div className="w-[50vw] flex justify-evenly m-3.5">
        <Link to="/">
          <div className="h-[30px] w-[70px] bg-gray-400 flex justify-center rounded-[10px] shadow-[5px_5px_black] hover:bg-gray-300 cursor-pointer hover:duration-200">
            Home
          </div>
        </Link>

        <div className="h-[30px] w-[70px] bg-gray-400 flex justify-center rounded-[10px] shadow-[5px_5px_black] hover:bg-gray-300 cursor-pointer hover:duration-200">
          About
        </div>
        <div className="h-[30px] w-[70px] bg-gray-400 flex justify-center rounded-[10px] shadow-[5px_5px_black] hover:bg-gray-300 cursor-pointer hover:duration-200">
          <Link to="/signup">Login</Link>
        </div>
        <div className="h-[30px] w-[70px] bg-gray-400 flex justify-center rounded-[10px] shadow-[5px_5px_black] hover:bg-gray-300 cursor-pointer hover:duration-200">
          About
        </div>
        <div className="h-[30px] w-[120px] bg-gray-400 flex justify-center rounded-[10px] shadow-[5px_5px_black] hover:bg-gray-300 cursor-pointer hover:duration-200">
          <ShoppingCart className="mr-2 mt-0.5 " />
          cart
        </div>
      </div>
    </div>
  );
}

export default Nav;

//here i amgoing to wrting the code for the signuppage
