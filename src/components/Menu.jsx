import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  CiCalculator1,
  CiCalendarDate,
  CiDatabase,
  CiTempHigh,
} from "react-icons/ci";
import { IoMenuSharp, IoClose, IoTimeOutline } from "react-icons/io5";
import { PiCubeThin, PiCurrencyInrThin, PiScalesThin } from "react-icons/pi";
import { MdOutlineDiscount, MdOutlineElectricBolt } from "react-icons/md";
import { GiThermometerScale } from "react-icons/gi";
import { AiOutlineFire } from "react-icons/ai";
import { BsSpeedometer2 } from "react-icons/bs";

const menuItems = [
  {
    title: "Calculator",
    links: [
      { to: "/", icon: <CiCalculator1 />, label: "Standard" },
      { to: "/date", icon: <CiCalendarDate />, label: "Date" },
      { to: "/discount", icon: <MdOutlineDiscount />, label: "Discount" },
      { to: "/finance", icon: <PiCurrencyInrThin />, label: "Finance" },
      { to: "/volume", icon: <PiCubeThin />, label: "Volume" },
    ],
  },
  {
    title: "Converter",
    links: [
      { to: "/currency", icon: <PiCurrencyInrThin />, label: "Currency" },
      { to: "/length", icon: <GiThermometerScale />, label: "Length" },
      { to: "/weight", icon: <PiScalesThin />, label: "Weight" },
      { to: "/temperature", icon: <CiTempHigh />, label: "Temperature" },
      { to: "/energy", icon: <AiOutlineFire />, label: "Energy" },
      { to: "/time", icon: <IoTimeOutline />, label: "Time" },
      { to: "/power", icon: <MdOutlineElectricBolt />, label: "Power" },
      { to: "/data", icon: <CiDatabase />, label: "Data" },
      { to: "/pressure", icon: <BsSpeedometer2 />, label: "Pressure" },
    ],
  },
];

export default function Menu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const wrapperRef = useRef(null);

  // Toggle Drawer
  const toggleDrawer = () => {
    setIsOpen((prev) => !prev);
  };

  // Close drawer when clicking outside or pressing "Escape"
  const handleOutsideClick = useCallback(
    (event) => {
      if (
        isOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    },
    [isOpen]
  );

  const handleKeyPress = useCallback(
    (event) => {
      if (isOpen && event.key === "Escape") {
        setIsOpen(false);
      }
    },
    [isOpen]
  );

  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyPress);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, [handleOutsideClick, handleKeyPress]);

  return (
    <div ref={wrapperRef} className="relative">
      {/* Menu Button */}
      <button
        onClick={toggleDrawer}
        className="text-3xl p-2 cursor-pointer"
        aria-label="Open Menu"
        aria-expanded={isOpen}
      >
        <IoMenuSharp />
      </button>

      {/* Sliding Drawer (relative to parent) */}
      <aside
        ref={menuRef}
        className={`absolute top-12 left-0 w-42 bg-white shadow-lg -z-50 transform transition-transform ease-in-out duration-300 ${
          isOpen ? "translate-x-0 z-50" : ""
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-2 border-b border-gray-300 ">
          <h2 className="font-semibold text-gray-500 cursor-default">Menu</h2>
          <button
            onClick={toggleDrawer}
            className="text-gray-500 cursor-pointer"
            aria-label="Close Menu"
          >
            <IoClose />
          </button>
        </div>

        {/* Menu Links */}
        <nav className="h-94 overflow-y-auto custom-scrollbar">
          {menuItems.map(({ title, links }) => (
            <div key={title} className="px-2 p-1 text-sm">
              <span className="font-semibold text-gray-500 block mb-1 p-1 cursor-default">
                {title}
              </span>
              <ul>
                {links.map(({ to, icon, label }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="flex items-center gap-2 p-1 rounded-md hover:bg-gray-100"
                      onClick={toggleDrawer}
                    >
                      {icon}
                      <span>{label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
    </div>
  );
}
