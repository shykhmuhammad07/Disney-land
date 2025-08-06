import { useState, useEffect, useRef } from "react";
import { MdEmail, MdLocalPhone, MdSearch } from "react-icons/md";
import { IoMdArrowDropdown, IoMdMenu, IoMdClose } from "react-icons/io";
import { FaFlag } from "react-icons/fa";
import logo from '../public/logo.png'

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const drawerRef = useRef(null);

  // Close drawer when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (drawerOpen && drawerRef.current && !drawerRef.current.contains(e.target)) {
        setDrawerOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [drawerOpen]);

  // Handle search functionality
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchValue.trim()) {
      alert(`Searching for: ${searchValue}`);
      setSearchValue("");
      setSearchOpen(false);
    }
  };

  return (
    <div className="bg-white shadow-md w-full sticky top-0 z-50">
      {/* Top Contact Bar */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-4 py-2 text-sm gap-2">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
            <a href="mailto:inquiries@altayer-travel.com" className="flex items-center gap-2 hover:text-orange-300 transition-colors">
              <MdEmail className="text-base flex-shrink-0" />
              <span className="truncate">inquiries@altayer-travel.com</span>
            </a>
            <a href="tel:+97142055000" className="flex items-center gap-2 hover:text-orange-300 transition-colors">
              <MdLocalPhone className="text-base flex-shrink-0" />
              <span>+971 4 2055000 | 2 2222900</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <button className="hover:text-orange-300 transition-colors">العربية</button>
            <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-4 py-1.5 rounded-md flex items-center space-x-1 shadow-md hover:shadow-lg transition-all">
              <span>BOOK NOW</span>
              <IoMdArrowDropdown size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className=" mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <div className="flex-shrink-0">
          <img src={logo} alt="" />
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-6">
          <NavLink href="#">HOLIDAY PACKAGES</NavLink>
          <DropdownLink title="SPECIAL DEALS">
            <div className="grid grid-cols-2 gap-4 p-4 w-[600px]">
              <DropdownItem href="#" title="Summer Specials" description="Limited time offers for summer vacations" />
              <DropdownItem href="#" title="Winter Getaways" description="Early bird discounts for winter holidays" />
              <DropdownItem href="#" title="Family Packages" description="All-inclusive family vacation deals" />
              <DropdownItem href="#" title="Honeymoon Specials" description="Romantic getaway packages" />
            </div>
          </DropdownLink>
          <SpecialLink icon={<FaFlag className="text-green-600" />} href="#">EMIRATIS SPECIAL</SpecialLink>
          <NavLink href="#">WHOLESALE PRODUCTS</NavLink>
          <NavLink href="#">DISNEY DESTINATIONS</NavLink>
          <NavLink href="#">SCHOOL GROUPS</NavLink>
          <NavLink href="#">CRUISES</NavLink>
        </div>

        {/* Search & Mobile Menu Toggle */}
        <div className="flex items-center space-x-3">
          {/* Search Bar - Hidden on mobile when not active */}
          <div className={`${searchOpen ? 'flex' : 'hidden'} md:flex items-center bg-gray-100 rounded-full pl-4 pr-2 py-1.5 transition-all duration-300`}>
            <form onSubmit={handleSearch} className="flex items-center">
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search destinations..."
                className="bg-transparent outline-none text-sm w-32 md:w-40 focus:w-48 transition-all"
              />
              <button type="submit" className="p-1.5 text-blue-900 hover:text-orange-500 rounded-full hover:bg-blue-50 transition-colors">
                <MdSearch className="text-xl" />
              </button>
            </form>
          </div>
          
          {/* Search Toggle Button - Visible on mobile */}
          <button 
            onClick={() => setSearchOpen(!searchOpen)}
            className="md:hidden p-2 text-blue-900 hover:text-orange-500 rounded-full hover:bg-blue-50 transition-colors"
          >
            <MdSearch className="text-xl" />
          </button>
          
          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-blue-900 hover:text-orange-500 rounded-full hover:bg-blue-50 transition-colors"
            onClick={() => setDrawerOpen(true)}
          >
            <IoMdMenu className="text-2xl" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div 
        ref={drawerRef}
        className={`fixed inset-y-0 left-0 z-50 lg:hidden transform ${
          drawerOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out w-64 bg-white shadow-xl`}
      >
        <div className="h-full flex flex-col p-4 space-y-4 relative overflow-y-auto">
          <button
            className="absolute top-4 right-4 text-blue-900 hover:text-orange-500"
            onClick={() => setDrawerOpen(false)}
          >
            {/* <IoMdClose size={24} /> */}
          </button>
          
          <div className="mt-12">
            <NavLink href="#">HOLIDAY PACKAGES</NavLink>
            <DropdownLink title="SPECIAL DEALS" mobile>
              <div className="space-y-2 pl-4 mt-2">
                <a href="#" className="block py-2 hover:text-orange-500">Summer Specials</a>
                <a href="#" className="block py-2 hover:text-orange-500">Winter Getaways</a>
                <a href="#" className="block py-2 hover:text-orange-500">Family Packages</a>
                <a href="#" className="block py-2 hover:text-orange-500">Honeymoon Specials</a>
              </div>
            </DropdownLink>
            <SpecialLink icon={<FaFlag className="text-green-600" />} href="#">EMIRATIS SPECIAL</SpecialLink>
            <NavLink href="#">WHOLESALE PRODUCTS</NavLink>
            <NavLink href="#">DISNEY DESTINATIONS</NavLink>
            <NavLink href="#">SCHOOL GROUPS</NavLink>
            <NavLink href="#">CRUISES</NavLink>
          </div>
          
          <div className="mt-auto pt-6 border-t border-gray-200">
            <div className="flex flex-col space-y-3">
              <a href="mailto:inquiries@altayer-travel.com" className="flex items-center gap-2 text-blue-900 hover:text-orange-500">
                <MdEmail className="text-base" />
                <span>inquiries@altayer-travel.com</span>
              </a>
              <a href="tel:+97142055000" className="flex items-center gap-2 text-blue-900 hover:text-orange-500">
                <MdLocalPhone className="text-base" />
                <span>+971 4 2055000</span>
              </a>
              <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-4 py-2 rounded-md flex items-center justify-center space-x-1 shadow-md hover:shadow-lg transition-all mt-2">
                <span>BOOK NOW</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Backdrop for mobile drawer */}
      {drawerOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setDrawerOpen(false)}
        />
      )}
    </div>
  );
};

// Reusable NavLink
function NavLink({ href, children }) {
  return (
    <a href={href} className="relative group font-medium text-blue-900 hover:text-orange-500 transition-colors py-2 block">
      {children}
      <span className="absolute left-0 bottom-0 h-0.5 bg-orange-500 w-0 group-hover:w-full transition-all duration-300"></span>
    </a>
  );
}

// Dropdown link
function DropdownLink({ title, children, mobile }) {
  const [open, setOpen] = useState(false);
  
  if (mobile) {
    return (
      <div className="relative">
        <button 
          className="flex items-center justify-between w-full font-medium text-blue-900 hover:text-orange-500 py-2"
          onClick={() => setOpen(!open)}
        >
          <span>{title}</span>
          <IoMdArrowDropdown 
            size={16} 
            className={`transform transition-transform ${open ? "rotate-180" : ""}`} 
          />
        </button>
        {open && children}
      </div>
    );
  }
  
  return (
    <div className="relative group">
      <button className="flex items-center gap-1 font-medium text-blue-900 hover:text-orange-500 transition-colors">
        <span>{title}</span>
        <IoMdArrowDropdown size={14} className="group-hover:rotate-180 transition-transform" />
      </button>
      <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-auto bg-white shadow-xl rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-20 border border-gray-100">
        {children}
      </div>
    </div>
  );
}

// Dropdown item
function DropdownItem({ href, title, description }) {
  return (
    <a href={href} className="p-3 hover:bg-blue-50 rounded-lg transition-colors group">
      <h4 className="font-semibold text-blue-900 group-hover:text-orange-500 transition-colors">{title}</h4>
      <p className="text-sm text-gray-600 mt-1">{description}</p>
    </a>
  );
}

// Special link
function SpecialLink({ href, icon, children }) {
  return (
    <a href={href} className="flex items-center gap-2 group font-medium text-blue-900 hover:text-orange-500 transition-colors relative py-2">
      {icon}
      <span>{children}</span>
      <span className="absolute left-0 bottom-0 h-0.5 bg-orange-500 w-0 group-hover:w-full transition-all duration-300"></span>
    </a>
  );
}

export default Navbar;