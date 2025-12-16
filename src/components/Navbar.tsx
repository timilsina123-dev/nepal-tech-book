import { useEffect, useState } from "react";
import NavImage from "./../assets/navImage.svg";
import { Search, ShoppingCart, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useData } from "../context/DataContext";
function Navbar() {
  const [show, setShow] = useState(false);
  const { cart } = useData();
  const cartLength = cart.length;
  useEffect(() => {
    if (show) {
      document.body.classList.add("overflow-x-hidden");
    } else {
      document.body.classList.remove("overflow-x-hidden");
    }
  }, [show]);
  function handleToggle() {
    setShow(false);
  }
  return (
    <>
      <div>
        <div className="mt-5 flex items-center justify-between rounded-full bg-[#E5E7EB] px-5 py-1 shadow-md sm:py-2">
          <NavLink to="/">
            <div className="flex items-center gap-1 text-[0.8rem] text-[#333333] sm:text-base">
              <img
                src={NavImage}
                alt="Nav logo"
                className="h-8 w-8 object-cover"
              />

              <h2 className="font-semibold">Nepali Tech Book</h2>
            </div>{" "}
          </NavLink>
          <div className="hidden items-center sm:flex">
            <ul className="flex gap-5 text-[#4B5563]">
              <NavLink
                to="/template"
                className={({ isActive }) =>
                  isActive ? "font-semibold text-[#4B5563]" : "text-[#4B5563]"
                }
              >
                <li>Template</li>
              </NavLink>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>
          <div className="flex items-center gap-4 pr-3">
            <button>
              <Search className="max-sm:h-5 max-sm:w-5" />
            </button>
            <Link to="/cart">
              <button className="relative">
                <ShoppingCart className="max-sm:h-5 max-sm:w-5" />
                {cartLength > 0 && (
                  <span className="absolute -top-1 left-4 rounded-full bg-[#EC4899] px-1 text-xs">
                    {cartLength}
                  </span>
                )}
              </button>
            </Link>
            <Link to="/signin">
              <button className="hidden rounded bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] px-4 py-1 text-white sm:block">
                Sign In
              </button>
            </Link>
            <button className="sm:hidden" onClick={() => setShow(true)}>
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
        <div
          className={`fixed top-5 right-0 z-50 h-full w-1/2 transform bg-[#E5E7EB] transition-all duration-300 ease-in-out ${
            show ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex justify-end p-4">
            <button onClick={() => setShow(false)}>
              <X className="h-6 w-6 text-gray-700" />
            </button>
          </div>
          <ul className="flex flex-col items-center gap-6 text-lg text-[#4B5563]">
            <NavLink
              to="/template"
              className={({ isActive }) =>
                isActive ? "font-semibold text-[#4B5563]" : "text-[#4B5563]"
              }
              onClick={handleToggle}
            >
              <li>Template</li>
            </NavLink>
            <li>About</li>
            <li>Contact</li>
            <Link to="/signin" onClick={handleToggle}>
              <button className="rounded bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] px-8 py-1 text-white">
                Sign In
              </button>
            </Link>
          </ul>
        </div>
        <div
          className={`fixed inset-0 bg-black bg-opacity-40 z-40 ${
            show ? "block" : "hidden"
          }`}
          onClick={() => setShow(false)}
        />
      </div>
    </>
  );
}

export default Navbar;
