import AttencionDown from "./icons/AttencionDown";
import Attention from "./icons/Attention";
import CheckToast from "./icons/CheckToast";

const Notification = ({ type, message, transparent }) => {
  switch (type) {
  case "warning":
    return (
      <div className={`flex items-center gap-3 ${transparent ? "" : "bg-[#FFFCE0]"} mt-4 flex-row justify-start w-full text-[#B52217] p-3 rounded-lg`}>
        <Attention />
        <span>{message}</span>
      </div>
    );
  case "success":
    return (
      <div className={`${transparent ? "" : "bg-[#DDF9ED]"} flex mt-4 flex-row items-center justify-start w-full gap-3 text-[#006B4F] p-3 rounded-lg`}>
        <CheckToast />
        <span>{message}</span>
      </div>
    );
  case "error":
    return (
      <div className={`${transparent ? "" : "bg-[#FFE3E3]"} flex mt-4 flex-row items-center justify-start w-full gap-3 text-[#B52217] p-3 rounded-lg`}>
        <AttencionDown />
        <span>{message}</span>
      </div>
    );
  };
};

export default Notification;
