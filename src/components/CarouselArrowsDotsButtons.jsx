export const DotButton = (props) => {
  const { selected, onClick } = props;

  return (
    <button
      className={`appearance-none transition-all duration-300 ease-out flex rounded-full mx-2 items-center touch-manipulation cursor-pointer border-0 p-0 m-0 ${selected ? "w-2 h-2 lg:w-[10px] lg:h-[10px] bg-[#323BD9]" : "bg-[#999999] w-[6px] h-[6px] lg:w-2 lg:h-2"}`}
      type="button"
      onClick={onClick}
    />
  );
};

export const PrevButton = (props) => {
  const { enabled, onClick } = props;

  return (
    <button
      className="backdrop-blur-lg bg-white/75 hover:bg-white/80 rounded-full touch-manipulation md:flex cursor-pointer border-0 p-0 m-0 left-4 absolute items-center justify-center top-1/2 -translate-y-1/2 w-8 h-8 shadow-md hidden transition-all duration-150"
      onClick={onClick}
      disabled={!enabled}
    >
      <svg width="9" height="13" viewBox="0 0 9 13" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8.20492 1.91L6.79492 0.5L0.794922 6.5L6.79492 12.5L8.20492 11.09L3.62492 6.5L8.20492 1.91Z" fill="#1F1F1F"/>
      </svg>
    </button>
  );
};

export const NextButton = (props) => {
  const { enabled, onClick } = props;

  return (
    <button
      className="backdrop-blur-lg bg-white/75 hover:bg-white/80 rounded-full touch-manipulation md:flex cursor-pointer border-0 p-0 m-0 right-4 absolute items-center justify-center top-1/2 -translate-y-1/2 w-8 h-8 shadow-md hidden transition-all duration-150"
      onClick={onClick}
      disabled={!enabled}
    >
      <svg width="9" height="13" viewBox="0 0 9 13" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0.795078 11.09L2.20508 12.5L8.20508 6.5L2.20508 0.5L0.795078 1.91L5.37508 6.5L0.795078 11.09Z" fill="#1F1F1F"/>
      </svg>
    </button>
  );
};
