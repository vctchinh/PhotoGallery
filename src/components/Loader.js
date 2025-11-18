import React from "react";

const Loader = () => (
  <div className="flex justify-center py-4">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
    <span className="ml-2">Loading more products...</span>
  </div>
);

export default Loader;
