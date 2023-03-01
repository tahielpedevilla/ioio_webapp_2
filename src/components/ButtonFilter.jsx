const ButtonFilter = ({ text, onClick, active }) => {
  return (
    <button className={`px-4 py-[8.5px] rounded-full ${active ? 'text-[#ffffff] bg-[#1B1464]' : 'text-[#111111] opacity-5 '} font-normal text-sm`} onClick={onClick}>
      <p className="">{text}</p>
    </button>
  );
};

export default ButtonFilter;
