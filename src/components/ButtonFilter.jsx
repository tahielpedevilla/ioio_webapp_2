const ButtonFilter = ({ id, text, onClick, selected }) => {
  return (
    <button name={id} className={`px-4 py-[8.5px] mr-4 rounded-full ${selected ? "text-[#ffffff] bg-[#1B1464]" : "text-[#111111] bg-[#1B146414] bg-opacity-5 "} font-normal text-sm`} onClick={onClick}>
      <p className="">{text}</p>
    </button>
  );
};

export default ButtonFilter;
