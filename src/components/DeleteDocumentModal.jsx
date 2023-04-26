import { Modal } from "./Modal";

const DeleteDocumentModal = ({
  toggleDeleteDocModal,
  handleOnDeleteDocument,
  loading
}) => {
  return (
    <Modal toggleModal={toggleDeleteDocModal}>
      <div className="flex lg:min-w-[480px] w-full flex-col pt-10 pb-6 px-10 justify-center items-center">
        <p className="text-lg lg:text-2xl">¿Deseas eliminar este documento?</p>
        <div className="flex flex-col lg:justify-evenly lg:flex-row-reverse mt-6 lg:mt-8 w-full">
          <button
            onClick={handleOnDeleteDocument}
            className="relative h-[40px] px-14 rounded-full font-semibold bg-[#323BD9] hover:bg-[#0D16B0] text-white"
            disabled={loading}
          >
            {loading ? "Eliminando..." : "Sí, eliminar"}
          </button>
          <button
            onClick={toggleDeleteDocModal}
            className="bg-white mt-4 lg:mt-0 items-center px-3 justify-center font-semibold text-base text-[#323BD9] hover:text-[#0D16B0]"
          >
            Cancelar
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteDocumentModal;
