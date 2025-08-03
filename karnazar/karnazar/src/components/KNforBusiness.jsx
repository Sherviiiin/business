import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from "react-router-dom"; // اضافه کن

const KNforBusiness = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef();
  const navigate = useNavigate(); // اضافه کن

  // بستن منو با کلیک بیرون
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className=" relative inline-block text-left z-50 " ref={menuRef}>
      {/* دکمه */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex justify-center items-center w-full rounded-md  px-4 py-2  text-black  hover:[background-color:#E30E0E] focus:outline-none h-[40px] font-bold text-[20px]"
      >
        KN for business
        <svg
          className="ml-2 -mr-1 h-5 w-5 text-gray-500"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* منو کشویی */}
      <div
        className={`absolute right-0 mt-2 w-48 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 transition-all duration-200 ease-out transform ${
          isOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'
        }`}
      >
        <div className="py-1">
          <button
            onClick={() => { setIsOpen(false); navigate("/addbusiness"); }}
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
          >
            add a business
          </button>
          <button
            onClick={() => { setIsOpen(false); navigate("/loginbusiness"); }}
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
          >
            log in to business
          </button>
        </div>
      </div>
    </div>
  );
};

export default KNforBusiness;
