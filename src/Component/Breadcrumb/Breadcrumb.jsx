// components/Breadcrumb.jsx
import React from "react";
import { useLocation, Link } from "react-router-dom";

const Breadcrumb = () => {
  const location = useLocation();
  const path = location.pathname.split("/").filter(Boolean);
  const currentPage = path[path.length - 1] || "Home";

 
  const formatPageName = (name) => {
    return name.charAt(0).toUpperCase() + name.slice(1).replace(/-/g, " ");
  };

  return (
    <nav className="text-gray-600 text-sm mb-4">
      <Link to="/" className="hover:underline">
        Home
      </Link>
      {currentPage !== "home" && (
        <>
          <span className="mx-2 text-gray-400">{">"}</span>
          <span className="font-semibold text-black">
            {formatPageName(currentPage)}
          </span>
        </>
      )}
    </nav>
  );
};

export default Breadcrumb;
