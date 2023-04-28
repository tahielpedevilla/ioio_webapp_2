import Close from "./icons/Close";

export const Modal = ({ children, toggleModal }) => {
  return (
    <div className="fixed top-0 z-10 left-0 w-full h-full flex justify-center items-center">
      <div className="fixed z-20 top-[50%] left-[50%] md:h-fit w-[calc(100%_-_48px)] md:max-h-[640px] max-w-[542px] translate-x-[-50%] translate-y-[-50%] rounded-xl overflow-hidden bg-white shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,_hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px] focus:outline-none">
        <button
          className="bg-white absolute top-[16px] right-[16px] inline-flex appearance-none items-center p-3 justify-center rounded-full focus:outline-none"
          onClick={toggleModal}
        >
          <Close />
        </button>
        {children}
      </div>
      <div className="fixed z-0 w-full h-full bg-black opacity-50" onClick={toggleModal} />
    </div>
  );
};

export const ModalFull = ({ children, toggleModal }) => {
  return (
    <div className="fixed top-0 z-10 left-0 w-full h-full flex justify-center items-center overflow-scroll">
      <div className="fixed overflow-y-auto overflow-x-hidden z-20 top-[50%] left-[50%] h-screen w-full  md:h-fit md:w-fit md:max-h-[640px] md:max-w-[768px] translate-x-[-50%] translate-y-[-50%] md:rounded-xl bg-white shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,_hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px] focus:outline-none">
        <button
          className="bg-white absolute top-[16px] right-[16px] inline-flex appearance-none items-center p-3 justify-center rounded-full focus:outline-none"
          onClick={toggleModal}
        >
          <Close />
        </button>
        {children}
      </div>
      <div className="fixed z-0 w-full h-full bg-black opacity-50" onClick={toggleModal} />
    </div>
  );
};
