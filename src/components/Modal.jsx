import Close from "./icons/Close";
import * as Dialog from "@radix-ui/react-dialog";

const Modal = ({ trigger, children, open }) => {
  return (
    <Dialog.Root open={open}>
      <Dialog.Trigger asChild>
        {trigger}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="bg-[#111111]/60 data-[state=open]:animate-overlayShow fixed inset-0" />
        <Dialog.Content className="data-[state=open]:animate-contentShow fixed top-[50%] left-[50%] h-screen w-fit  md:h-[85vh] md:w-[90vw] md:max-h-[640px] md:max-w-[768px] translate-x-[-50%] translate-y-[-50%] md:rounded-xl overflow-hidden bg-white shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,_hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px] focus:outline-none">
          {children}
          <Dialog.Close asChild>
            <button
              className="bg-white absolute top-[16px] right-[16px] inline-flex appearance-none items-center p-3 justify-center"
              aria-label="Close"
            >
              <Close className="w-[14px] h-[14px]" />
            </button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default Modal;
