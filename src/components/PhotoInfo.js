import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import BasePage from "./BasePage";

function PhotoInfo() {
  const location = useLocation();
  const navigate = useNavigate();
  const { state } = location;

  // Kiểm tra nếu không có state
  if (!state || !state.photoData) {
    return (
      <BasePage>
        <div className="min-h-screen bg-gray-500 flex items-center justify-center">
          <div className="text-white text-xl">No photo data found</div>
          <button
            onClick={() => navigate("/")}
            className="ml-4 px-4 py-2 bg-blue-500 text-white rounded"
          >
            Go Home
          </button>
        </div>
      </BasePage>
    );
  }

  const { photoData } = state;

  return (
    <BasePage>
      <div className="min-h-screen bg-gray-950">
        <div className="max-w-4xl mx-auto rounded-xl overflow-hidden">
          <div className="w-full text-cyan-200 p-6">
            {/* Ảnh */}
            <div className="flex justify-center mb-8">
              <img
                src={photoData.download_url}
                alt={photoData.author}
                className="max-w-full h-auto rounded-2xl shadow-2xl shadow-cyan-500/20 border border-cyan-500/30"
              />
            </div>

            {/* Thông tin */}
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/20 shadow-xl">
              <h1 className="text-4xl font-bold text-shadow-neon-glow text-white mb-8 text-center">
                📸 Photo Details
              </h1>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Cột trái */}
                <div className="space-y-4">
                  <div className="bg-gray-800/50 rounded-xl p-4 border border-cyan-500/10">
                    <p className="text-cyan-300 font-semibold mb-1">Author</p>
                    <p className="text-white text-lg font-medium">
                      {photoData.author}
                    </p>
                  </div>

                  <div className="bg-gray-800/50 rounded-xl p-4 border border-cyan-500/10">
                    <p className="text-cyan-300 font-semibold mb-1">Photo ID</p>
                    <p className="text-white text-lg font-mono">
                      {photoData.id}
                    </p>
                  </div>

                  <div className="bg-gray-800/50 rounded-xl p-4 border border-cyan-500/10">
                    <p className="text-cyan-300 font-semibold mb-1">
                      Dimensions
                    </p>
                    <div className="flex gap-4 text-white">
                      <div>
                        <p className="text-sm text-cyan-400">Width</p>
                        <p className="font-medium">
                          {photoData.width || "N/A"}px
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-cyan-400">Height</p>
                        <p className="font-medium">
                          {photoData.height || "N/A"}px
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cột phải */}
                <div className="space-y-4">
                  <div className="bg-gray-800/50 rounded-xl p-4 border border-cyan-500/10">
                    <p className="text-cyan-300 font-semibold mb-2">
                      Description
                    </p>
                    <p className="text-white/90 leading-relaxed">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Ipsam adipisci alias commodi dolor laborum! Impedit,
                      cupiditate! Repellendus harum, obcaecati ipsam modi ut hic
                      iusto id atque omnis vitae et quo!
                    </p>
                  </div>

                  <div className="bg-gray-800/50 rounded-xl p-4 border border-cyan-500/10">
                    <p className="text-cyan-300 font-semibold mb-2">
                      Original Image
                    </p>
                    {photoData.download_url ? (
                      <a
                        href={photoData.download_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-all duration-300 hover:scale-105"
                      >
                        <span>🔗</span>
                        View Original
                      </a>
                    ) : (
                      <p className="text-white/70">URL not available</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Nút Back */}
              <div className="flex justify-center mt-8">
                <button
                  onClick={() => navigate(-1)}
                  className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl hover:from-cyan-700 hover:to-blue-700 transition-all duration-300 hover:scale-105 shadow-lg shadow-cyan-500/25 font-semibold"
                >
                  <span>←</span>
                  Back to Gallery
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BasePage>
  );
}

export default PhotoInfo;
