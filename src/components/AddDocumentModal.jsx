import Image from "next/image";
import { useState } from "react";
import Notification from "./Notification";
import UpdatePhoto from "./icons/UpdatePhoto";
import UploadDocument from "./icons/UploadDocument";
import { Modal } from "./Modal";
import { uploadDocument } from "@/services/myProfile";

const AddDocumentModal = ({ userData, toggleModal, accessToken }) => {
  const [error, setError] = useState("");
  const [doc, setDoc] = useState(null);
  const [docName, setDocName] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);

  const MAX_FILE_SIZE = 1000000;

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();

    if (!file) return setDoc(null);

    if (file.size > MAX_FILE_SIZE) {
      file.value = "";
      setDoc(null);
      return setError(
        `El archivo supera el tamaño máximo permitido de ${MAX_FILE_SIZE / 1000000} MB`
      );
    }

    if (!file.type.startsWith("image/")) {
      setDoc(null);
      return setError("El archivo que intenta seleccionar no es una imagen");
    }

    setError("");

    reader.onloadend = () => {
      setDoc(reader.result);
    };

    reader.readAsDataURL(file);
    setDocName(file.name);
  };

  const createNewDocument = async (e) => {
    e.preventDefault();
    setLoading(true);
    const file = document.getElementById("doc").files[0];

    if (file.size > MAX_FILE_SIZE) {
      file.value = "";
      return setError(
        `El archivo supera el tamaño máximo permitido de ${MAX_FILE_SIZE / 1000000} MB`
      );
    }

    const formData = new FormData();

    if (file) {
      formData.append("image", file, file.name);
    }

    const body = {
      kindId: -1,
      target: `person_${userData.id}`,
      family: category,
      ownerId: userData.id,
      category
    };

    formData.append("data", JSON.stringify(body));

    try {
      await uploadDocument({ accessToken, multipartData: formData });
      toggleModal();
    } catch (err) {
      console.error(err);
      setError("Ha ocurrido un error al subir el archivo. Intente de nuevo más tarde.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal toggleModal={toggleModal}>
      <div className="flex flex-col items-center py-8 px-6">
        <label htmlFor="doc">
          <input
            id="doc"
            type="file"
            accept="image/jpeg,image/png"
            max={MAX_FILE_SIZE}
            multiple={false}
            onChange={(e) => handleFileChange(e)}
            className="hidden"
          />
          <div className="cursor-pointer w-fit h-fit overflow-hidden flex items-center justify-center">
            {doc
              ? (
                <Image
                  src={doc}
                  alt="Documento"
                  width={92}
                  height={92}
                  className="object-cover aspect-square rounded-lg"
                />
              )
              : (
                <div className="w-full h-full">
                  <UploadDocument />
                </div>
              )}
          </div>
          {doc && (
            <UpdatePhoto className="w-5 h-5 lg:w-8 lg:h-8 relative left-[70px] bottom-[22px] lg:bottom-[26px]" />
          )}
        </label>
        {!doc ? <span className="mt-4">Adjunta aquí tu archivo</span> : <span>{docName}</span>}
        {error && (
          <Notification className="px-0 py-0" type="error" message={error} transparent={true} />
        )}
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded border-[#BBBBBB] w-full text-[#666666] focus:ring-[#323BD9] focus:border-[#323BD9] mt-5"
        >
          <option value="" disabled>
            Selecciona una categoria
          </option>
          <option value="ID">Identificación personal</option>
          <option value="SELFIE">Selfie (autorretrato)</option>
          <option value="LICENSE">Licencia de conducir</option>
          <option value="RESIDENCY_PROOF">Prueba de residencia</option>
          <option value="OWNERSHIP_PROOF">Prueba de propiedad</option>
          <option value="INVOICE">Factura</option>
          <option value="VALUATION">Valoración </option>
        </select>
        <div className="flex flex-col gap-4 mt-6 w-full">
          <button
            className={`relative h-[40px] w-full text-center px-14 rounded-full font-semibold ${
              doc && category
                ? "bg-[#323BD9] text-white text-center hover:bg-[#0D16B0]"
                : "bg-[#F5F5F5] text-[#D9D9D9] border border-[#D9D9D9]"
            }`}
            onClick={createNewDocument}
            disabled={loading || !doc || !category}
          >
            {loading ? "Cargando..." : "Enviar"}
          </button>
          <button
            onClick={toggleModal}
            className="bg-white items-center px-3 justify-center font-semibold text-base text-[#323BD9] hover:text-[#0D16B0]"
          >
            Cancelar
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default AddDocumentModal;
