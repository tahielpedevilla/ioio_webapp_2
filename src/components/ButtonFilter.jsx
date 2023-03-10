const ButtonFilter = ({ text, onClick, selected }) => {
  return (
    <button
      className={`px-4 py-2 rounded-full 
        ${selected ? "text-[#FFFFFF] bg-[#1B1464]" : "text-[#111111] bg-[#1B146414] bg-opacity-5 "} font-normal text-sm`
      }
      onClick={onClick}
    >
      <span>{text}</span>
    </button>
  );
};

export default ButtonFilter;
