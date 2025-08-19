import React from "react";
import { Link } from "react-router-dom";

const Breadcrumb2 = () => {
  return (
    <nav className="text-gray-600 text-sm mb-4">
      <Link to="/" className="hover:underline">
        Home
      </Link>
    </nav>
  );
};

export default Breadcrumb2;
