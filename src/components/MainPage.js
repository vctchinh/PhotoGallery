import React, { useEffect, useState } from "react";
import axios from "axios";
import InfiniteScroll from "react-infinite-scroll-component";
import { useNavigate } from "react-router-dom";
import { TERipple } from "tw-elements-react";
import Loader from "./Loader";
import BasePage from "./BasePage";
import { useImageContext } from "../contexts/ImageContext";

function MainPage() {
  const {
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
  } = useImageContext();

  const [showButton, setShowButton] = useState(false);
  const [apiError, setApiError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Chỉ fetch data nếu chưa có data
    if (listImage.length === 0) {
      const fetchData = async () => {
        try {
          setApiError(null);
          let res = await axios.get(
            `https://picsum.photos/v2/list?page=0&limit=24`
          );
          setListImage(res.data);
          const loadingStates = {};
          const errorStates = {};
          res.data.forEach((item) => {
            loadingStates[item.id] = true;
            errorStates[item.id] = false;
          });
          setImageLoading(loadingStates);
          setImageError(errorStates);
        } catch (error) {
          console.error("Error fetching data:", error);
          setApiError("Không thể kết nối đến server. Vui lòng thử lại sau.");
        }
      };
      fetchData();
    }
  }, [listImage.length, setListImage, setImageLoading, setImageError]);

  const handleScroll = () => {
    if (
      document.body.scrollTop > 20 ||
      document.documentElement.scrollTop > 20
    ) {
      setShowButton(true);
    } else {
      setShowButton(false);
    }
  };

  const backToTop = () => {
    document.documentElement.style.scrollBehavior = "smooth";
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleImageLoad = (imageID) => {
    setImageLoading((prev) => ({
      ...prev,
      [imageID]: false,
    }));
  };

  const handleImageError = (imageID) => {
    setImageLoading((prev) => ({
      ...prev,
      [imageID]: false,
    }));
    setImageError((prev) => ({
      ...prev,
      [imageID]: true, // Đánh dấu ảnh này bị lỗi
    }));
  };

  const handleCLick = (item) => {
    const photoData = {
      id: item.id,
      author: item.author,
      width: item.width,
      height: item.height,
      download_url: item.download_url,
    };
    console.log(photoData.width, photoData.height);
    navigate(`/photoInfo`, { state: { photoData } });
  };

  const fetchMoreData = async () => {
    try {
      setApiError(null);
      const res = await axios.get(
        `https://picsum.photos/v2/list?page=${numberOfPages}&limit=24`
      );
      setListImage((preItems) => [...preItems, ...res.data]);
      const newLoadingStates = {};
      const newErrorStates = {};
      res.data.forEach((item) => {
        newLoadingStates[item.id] = true;
        newErrorStates[item.id] = false;
      });
      setImageLoading((prev) => ({ ...prev, ...newLoadingStates }));
      setImageError((prev) => ({ ...prev, ...newErrorStates }));
      res.data.length > 0 ? setHasMore(true) : setHasMore(false);
      setNumberOfPages((preNumberOfPages) => preNumberOfPages + 1);
    } catch (error) {
      console.error("Error fetching more data:", error);
      setApiError(
        "Không thể tải thêm ảnh. Vui lòng kiểm tra kết nối và thử lại."
      );
      setHasMore(false); // Dừng infinite scroll khi có lỗi
    }
  };

  const getFallbackImage = (author) => {
    const initial = author.charAt(0).toUpperCase();
    return (
      <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
        {initial}
      </div>
    );
  };

  return (
    <BasePage>
      {/* Hiển thị thông báo lỗi API */}
      {apiError && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 max-w-md text-center">
          {apiError}
        </div>
      )}

      <InfiniteScroll
        dataLength={listImage.length}
        next={fetchMoreData}
        hasMore={hasMore}
        loader={<Loader />}
        endMessage={
          <div className="text-center py-12 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg mx-4 my-8 font-['Dancing_Script']">
            <p className="text-2xl font-bold text-gray-800 text-shadow-wide-glow mb-2">
              Bạn đã xem hết tất cả ảnh!
            </p>
            <p className="text-gray-800 text-shadow-wide-glow">
              Đã tải tổng cộng {listImage.length} ảnh
            </p>
            <button
              onClick={backToTop}
              className="mt-4 px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              Quay lại đầu trang
            </button>
          </div>
        }
      >
        <div className="min-h-screen w-full px-10 bg-gray-950">
          <div className="grid md:grid-cols-4 grid-cols-2">
            {listImage &&
              listImage.length > 0 &&
              listImage.map((item, index) => {
                return (
                  <div
                    className="aspect-square bg-gray-950 flex flex-col justify-start items-center box-border gap-4 p-4 shadow-md"
                    key={item.id}
                  >
                    <button
                      className="w-[80%] aspect-square bg-gray-200 rounded-xl hover:scale-105 hover:shadow-lg hover:shadow-gray-500/50 transition-all duration-300 relative overflow-hidden"
                      onClick={() => handleCLick(item)}
                    >
                      {imageLoading[item.id] && (
                        <div className="absolute inset-0 flex items-center justify-center bg-gray-300 rounded-xl z-10">
                          <span className="text-gray-600 font-medium">
                            Loading image...
                          </span>
                        </div>
                      )}
                      {imageError[item.id] ? (
                        getFallbackImage(item.author)
                      ) : (
                        <img
                          src={item.download_url}
                          alt={item.author}
                          className={`w-full h-full object-cover rounded-xl transition-opacity duration-300 ${
                            imageLoading[item.id] ? "opacity-0" : "opacity-100"
                          }`}
                          onLoad={() => handleImageLoad(item.id)}
                          onError={() => handleImageError(item.id)}
                        />
                      )}
                    </button>
                    <div className="text-lg text-center text-cyan-200 text-shadow-lg">
                      {item.author}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </InfiniteScroll>
      <button
        type="button"
        onClick={backToTop}
        className={` ${
          showButton ? `inline-block` : `hidden`
        } fixed bottom-[40px] right-[40px] p-3 bg-blue-500 text-cyan-200 font-medium text-xs leading-tight uppercase rounded-full shadow-md opacity-50 hover:opacity-100 hover:shadow-lg hover:scale-110 focus:bg-green-500 focus:shadow-lg focus:outline-none focus:ring-0 active:bg-green-500 active:shadow-lg transition duration-150 ease-in-out`}
      >
        <svg
          aria-hidden="true"
          focusable="false"
          data-prefix="fas"
          className="w-4 h-4"
          role="img"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 448 512"
        >
          <path
            fill="currentColor"
            d="M34.9 289.5l-22.2-22.2c-9.4-9.4-9.4-24.6 0-33.9L207 39c9.4-9.4 24.6-9.4 33.9 0l194.3 194.3c9.4 9.4 9.4 24.6 0 33.9L413 289.4c-9.5 9.5-25 9.3-34.3-.4L264 168.6V456c0 13.3-10.7 24-24 24h-32c-13.3 0-24-10.7-24-24V168.6L69.2 289.1c-9.3 9.8-24.8 10-34.3.4z"
          ></path>
        </svg>
      </button>
    </BasePage>
  );
}

export default MainPage;
