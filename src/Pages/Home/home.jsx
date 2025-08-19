import React, { useState, useRef, useEffect } from "react";
import { HiMenuAlt3 } from "react-icons/hi";
import { MdOutlineDashboard, MdHistory } from "react-icons/md";
import { AiOutlineUser } from "react-icons/ai";
import { FiShoppingCart, FiChevronDown, FiChevronRight } from "react-icons/fi";
import { TbBox } from "react-icons/tb";
import { FaUserCircle } from "react-icons/fa";
import { BiWallet } from "react-icons/bi";
import { Link, Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { logout } from "../../Store/Auth/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { TbUserSquare } from "react-icons/tb";
function Home() {
  const [open, setOpen] = useState(true);
  const [Ismbscreen, setIsmbscreen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [walletOpen, setWalletOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  // const user = useSelector((state) => state.auth.user);

  // useEffect(() => {
  //   if (!user) {
  //     toast.success("Logged out successfully");
  //     navigate("/login");
  //   }
  // }, [user]);

  const Junpto = () => {
    setDropdownOpen(!dropdownOpen);
    navigate("/changepassword");
  };
  const Handalsidebar = () => {
    setOpen(!open);
  };

  const handleLogout = () => {
    setDropdownOpen(!dropdownOpen);
    dispatch(logout());
    toast.success("Logged out successfully");
    setTimeout(() => {
      navigate("/login");
    }, 100);
  };
  const [isMdOrAbove, setIsMdOrAbove] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 768px)").matches
      : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const handleChange = (event) => {
      setIsMdOrAbove(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);
  const userData = JSON.parse(localStorage.getItem("USER_DATA"));

  const isAdmin = userData?.role === "Admin";
  const allMenus = [
    { name: "Dashboard", link: "/dashboard", icon: MdOutlineDashboard },
    { name: "User", link: "/userlist", icon: AiOutlineUser },
    { name: "Purchase", link: "/purchase", icon: FiShoppingCart },
    { name: "Products", link: "/products", icon: TbBox },
    { name: "Salesman", link: "/salesman", icon: TbUserSquare },
  ];

  const menus = isAdmin
    ? allMenus
    : allMenus.filter((menu) => ["Purchase", "Products"].includes(menu.name));

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setOpen(window.innerWidth >= 768);
      setIsmbscreen(window.innerWidth < 768);
    };

    handleResize();

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  return (
    <>
      <div className="w-full  bg-gray-200">
        <header className="bg-gradient-to-tr from-[#032e43] to-[#04739a] px-4 text-white flex justify-between items-center">
          <div
            className={`${
              Ismbscreen ? (open ? "w-30" : "w-16") : open ? "w-56" : "w-16"
            } flex items-center justify-between gap-3`}
          >
            <div className={`${open ? "block" : "hidden"}`}>
              <h1 className="text-xl font-bold">My App</h1>
            </div>
            <div className="py-3 flex justify-end pe-4">
              <HiMenuAlt3
                size={26}
                className="cursor-pointer"
                onClick={Handalsidebar}
              />
            </div>
          </div>

          {/* User Icon & Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={toggleDropdown}
              className="text-3xl focus:outline-none"
            >
              <FaUserCircle />
            </button>

            {dropdownOpen && (
              <div className="absolute z-10 right-0 mt-2 w-48 bg-white text-black shadow-lg rounded-lg overflow-hidden">
                <ul>
                  <li
                    onClick={Junpto}
                    className="px-4 py-2 hover:bg-gray-200 cursor-pointer"
                  >
                    Change Password
                  </li>
                  <li
                    onClick={handleLogout}
                    className="px-4 py-2 hover:bg-gray-200 cursor-pointer"
                  >
                    Logout
                  </li>
                </ul>
              </div>
            )}
          </div>
        </header>

        <div className="flex transition-all  duration-300 relative">
          <div className="relative">
            <div
              className={`flex gap-6 h-full  ${
                Ismbscreen ? (open ? "block" : "hidden") : ""
              }`}
            >
              {open && (
                <div
                  className="fixed top-[50px] inset-0 bg-black bg-opacity-50 z-[998] md:hidden"
                  onClick={() => setOpen(false)}
                />
              )}

              <div
                className={`fixed md:relative z-[999] bg-white min-h-screen ${
                  Ismbscreen ? (open ? "w-30" : "w-16") : open ? "w-56" : "w-16"
                } duration-500 text-gray-100 px-4 transition-all`}
              >
                <div className="mt-4 flex flex-col gap-4 relative">
                  {menus?.map((menu, i) => (
                    <Link
                      to={menu?.link}
                      key={i}
                      onClick={() => setOpen(!open)}
                      style={{ border: "1px solid  #032e43" }}
                      className={`group flex items-center text-sm gap-3.5 text-[#032e43]  font-medium p-2 hover:bg-[#f2f2f2] hover:text-[#219eaf] rounded-md`}
                    >
                      <div>
                        {React.createElement(menu?.icon, { size: "20" })}
                      </div>
                      <h2
                        style={{ transitionDelay: `${i + 3}00ms` }}
                        className={`whitespace-pre duration-500 ${
                          !open && "opacity-0 translate-x-28 overflow-hidden"
                        }`}
                      >
                        {menu?.name}
                      </h2>
                      <h2
                        className={`${
                          open && "hidden"
                        } absolute left-48 bg-white font-semibold whitespace-pre text-gray-900 rounded-md drop-shadow-lg px-0 py-0 w-0 overflow-hidden group-hover:px-2 group-hover:py-1 group-hover:left-14 group-hover:duration-300 group-hover:w-fit`}
                      >
                        {menu?.name}
                      </h2>
                    </Link>
                  ))}

                  {/* Wallet Menu */}
                  {isAdmin && (
                    <div className="relative group">
                      <div
                        onClick={() => {
                          setOpen(true);
                          setWalletOpen(!walletOpen);
                        }}
                        style={{ border: "1px solid  #032e43" }}
                        className="cursor-pointer flex items-center text-sm gap-3.5 font-medium p-2 text-[#032e43] hover:bg-[#f2f2f2] hover:text-[#219eaf] rounded-md"
                      >
                        <div className={`${open ? "" : "mx-auto"}`}>
                          <BiWallet size={20} />
                        </div>

                        {open && (
                          <h2 className="whitespace-pre duration-500">
                            Wallet
                          </h2>
                        )}

                        {open && (
                          <span className="ml-auto">
                            {walletOpen ? (
                              <FiChevronDown />
                            ) : (
                              <FiChevronRight />
                            )}
                          </span>
                        )}
                      </div>

                      {!open && (
                        <h2
                          className="absolute left-14 top-0 text-[#032e43] font-semibold whitespace-pre  rounded-md drop-shadow-lg 
                       px-0 py-0 w-0 overflow-hidden opacity-0 group-hover:px-2 group-hover:py-1 group-hover:w-fit group-hover:opacity-100 group-hover:duration-300"
                        >
                          Wallet
                        </h2>
                      )}

                      {walletOpen && open && (
                        <div className=" mt-2 flex flex-col gap-2 text-sm text-white">
                          {/* <Link
                          style={{ border: "1px solid  #032e43" }}
                          onClick={() => {
                            setOpen(!open);
                          }}
                          to="/deposit"
                          className=" text-[#032e43] hover:bg-[#f2f2f2] hover:text-[#219eaf] rounded-md p-1 px-2"
                        >
                          Deposit
                        </Link> */}
                          <Link
                            style={{ border: "1px solid  #032e43" }}
                            onClick={() => {
                              setOpen(!open);
                              setWalletOpen(!walletOpen);
                            }}
                            to="/transactionhistory"
                            className="text-[#032e43] hover:bg-[#f2f2f2] hover:text-[#219eaf] rounded-md p-1 px-2"
                          >
                            Transactions
                          </Link>

                          <Link
                            style={{ border: "1px solid  #032e43" }}
                            onClick={() => {
                              setOpen(!open);
                              setWalletOpen(!walletOpen);
                            }}
                            to="/salesHistory"
                            className="text-[#032e43] hover:bg-[#f2f2f2] hover:text-[#219eaf] rounded-md p-1 px-2"
                          >
                            Sales Hisotory
                          </Link>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-300   ${
              !isMdOrAbove
                ? "w-full"
                : open
                ? "w-[calc(100%-224px)]"
                : "w-[calc(100%-64px)]"
            }`}
          >
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
