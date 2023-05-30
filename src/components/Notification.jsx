import AttencionDown from "./icons/AttencionDown";
import Attention from "./icons/Attention";
import CheckToast from "./icons/CheckToast";
import Info from "./icons/Info";

const Notification = ({ type, message, transparent, className, children }) => {
  const backgroundColors = {
    warning: transparent ? "" : "bg-[#FFFCE0]",
    success: transparent ? "" : "bg-[#DDF9ED]",
    error: transparent ? "" : "bg-[#FFE3E3]",
    info: transparent ? "" : "bg-[#F2F8FF]"
  };

  const textColors = {
    warning: "text-[#B52217]",
    success: "text-[#006B4F]",
    error: "text-[#B52217]",
    info: "text-[#323BD9]"
  };

  const icons = {
    warning: <Attention />,
    success: <CheckToast />,
    error: <AttencionDown />,
    info: <Info />
  };

  const backgroundColor = backgroundColors[type];
  const textColor = textColors[type];
  const icon = icons[type];

  return (
    <div
      className={`p-3 flex items-center gap-3 ${backgroundColor} mt-4 flex-row justify-start w-full ${textColor} rounded-lg ${className}`}
    >
      <div className="shrink-0">
        {icon}
      </div>
      <div className="w-full flex flex-col gap-3">
        <span className="text-sm lg:text-base">{message}</span>
        {children}
      </div>
    </div>
  );
};

export default Notification;
