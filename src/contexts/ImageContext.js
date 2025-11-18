import React, { createContext, useContext, useState } from "react";

const ImageContext = createContext();

export const useImageContext = () => {
  const context = useContext(ImageContext);
  if (!context) {
    throw new Error("useImageContext must be used within an ImageProvider");
  }
  return context;
};

export const ImageProvider = ({ children }) => {
  const [listImage, setListImage] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [numberOfPages, setNumberOfPages] = useState(1);
  const [imageLoading, setImageLoading] = useState({});
  const [imageError, setImageError] = useState({});

  return (
    <ImageContext.Provider
      value={{
        listImage,
        setListImage,
        hasMore,
        setHasMore,
        numberOfPages,
        setNumberOfPages,
        imageLoading,
        setImageLoading,
        imageError,
        setImageError,
      }}
    >
      {children}
    </ImageContext.Provider>
  );
};
