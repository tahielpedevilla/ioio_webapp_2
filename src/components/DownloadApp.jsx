import React, { useState, useEffect } from "react";
import Link from "next/link";
import { APP_STORE_LINK, HUAWEI_STORE_LINK, PLAY_STORE_LINK } from "config";
import { isIOS, isHuawei } from "react-device-detect";

const DownloadApp = () => {
  const [showComponent, setShowComponent] = useState(true);

  useEffect(() => {
    const alreadyClicked = localStorage.getItem("download-app-clicked");
    if (alreadyClicked) {
      setShowComponent(false);
    }
  }, []);

  const handleDownloadClick = () => {
    localStorage.setItem("download-app-clicked", true);
  };

  const DOWNLOAD_LINK = isIOS ? APP_STORE_LINK : isHuawei ? HUAWEI_STORE_LINK : PLAY_STORE_LINK;

  return (
    <>
      {showComponent && (
        <div className="w-full flex justify-center lg:hidden">
          <div className="py-4 px-10 w-full space-x-4 max-w-lg rounded-t-xl bg-white fixed bottom-0 shadow-[0px_-4px_30px_rgba(0,0,0,16%)] flex items-center justify-between">
            <button
              className="text-[#323BD9] hover:text-[#0D16B0] font-semibold text-sm"
              onClick={() => setShowComponent(false)}
            >
              En un ratito
            </button>
            <Link
              href={DOWNLOAD_LINK}
              onClick={handleDownloadClick}
              className="font-semibold text-sm bg-[#323BD9] hover:bg-[#0D16B0] px-4 py-[9px] text-white rounded-full"
              rel="noopener noreferrer"
            >
              Descargar la app
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default DownloadApp;
