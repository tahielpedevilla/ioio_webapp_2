import { Modal } from "@/components/Modal";
import Notification from "@/components/Notification";
import UpdatePhoto from "@/components/icons/UpdatePhoto";
import UploadDocument from "@/components/icons/UploadDocument";
import { deleteDocument, getUserData, getUserDocuments, uploadDocument } from "@/services/myProfile";
import { transformFamylyToReadable, transformModerationToReadable } from "@/utils/transformDocuments";
import { withPageAuthRequired } from "@auth0/nextjs-auth0/client";
import Image from "next/image";
import { useEffect, useState } from "react";

const Documents = () => {
  const [userData, setUserData] = useState({});
  const [accessToken, setAccessToken] = useState("");
  const [documents, setDocuments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteDocModal, setShowDeleteDocModal] = useState(false);
  const [idToDelete, setIdToDelete] = useState(null);
  const [loading, setLoading] = useState(false);

  const toggleModal = () => setShowModal(!showModal);
  const toggleDeleteDocModal = () => setShowDeleteDocModal(!showDeleteDocModal);

  useEffect(() => {
    getUserData().then(response => {
      setUserData(response.userData);
      setAccessToken(response.accessToken);
    }
    );
  }, []);

  useEffect(() => {
    if (userData.id && !showModal) {
      getUserDocuments(userData.id).then(response => {
        setDocuments(response);
      });
    }
  }, [userData, showModal]);

  const handleOnDeleteDocument = () => {
    setLoading(true);
    deleteDocument({ id: idToDelete, accessToken }).then(() => {
      const index = documents.findIndex(i => i.id === parseInt(idToDelete));

      if (index !== -1) {
        documents.splice(index, 1);
      }
      setLoading(false);
      toggleDeleteDocModal();
      setIdToDelete(null);
    });
  };

  if (!userData) return;

  return (
    <div>
      <button onClick={toggleModal}>agregar documento</button>
      {documents.map(doc => {
        const family = transformFamylyToReadable(doc.family);
        const moderation = transformModerationToReadable(doc.moderation);
        return (<div key={doc.id} className="">
          <span>{family}</span>
          {doc.kind && doc.kind.name && <span>{doc.kind.name}</span>}
          <span>{moderation}</span>
          {doc.message && <p>{doc.message}</p>}
          <button onClick={() => {
            setIdToDelete(doc.id);
            toggleDeleteDocModal();
          }}>Eliminar</button>
        </div>);
      })}
      {showModal && <AddDocumumentModal toggleModal={toggleModal} accessToken={accessToken} userData={userData} documents={documents} />}
      {showDeleteDocModal && <Modal toggleModal={toggleDeleteDocModal}>
        <div className="flex lg:min-w-[480px] w-full flex-col pt-10 pb-6 px-10 justify-center items-center">
          <p className="text-lg lg:text-2xl">¿Deseas eliminar esta documento?</p>
          <div className="flex flex-col lg:justify-evenly lg:flex-row-reverse mt-6 lg:mt-8 w-full">
            <button
              type="submit"
              onClick={handleOnDeleteDocument}
              className="relative h-[40px] px-14 rounded-full font-semibold
             bg-[#323BD9] hover:bg-[#0D16B0] text-white"
              disabled={loading}
            >
              {loading ? "Cargando" : "Sí, eliminar"}
            </button>
            <button
              onClick={toggleDeleteDocModal}
              className="bg-white mt-4 lg:mt-0 items-center px-3 justify-center font-semibold text-base text-[#323BD9] hover:text-[#0D16B0]"
              aria-label="Close"
            >
                  Cancelar
            </button>
          </div>
        </div>
      </Modal>}
    </div>
  );
};

const AddDocumumentModal = ({ toggleModal, accessToken, userData, documents }) => {
  const [error, setError] = useState("");
  const [doc, setDoc] = useState(null);
  const [docName, setDocName] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();

    if (file.size > 1000000) {
      file.value = "";
      setDoc(null);
      return setError("El archivo supera el tamaño máximo permitido de 1 MB");
    }

    if (!file.type.startsWith("image/")) {
      setDoc(null);
      return setError("El archivo que intento seleccionar no es una imagen");
    }

    setError("");

    reader.onloadend = () => {
      setDoc(reader.result);
    };

    if (file) {
      reader.readAsDataURL(file);
      setDocName(file.name);
    }
  };

  const createNewDocument = (e) => {
    e.preventDefault();
    setLoading(true);
    const file = document.getElementById("doc").files[0];

    if (file.size > 1000000) {
      file.value = "";
      return setError("El archivo supera el tamaño máximo permitido de 1 MB");
    }

    const formData = new FormData();

    if (file) {
      formData.append("image", file, file.name);
    }

    const body = { kindId: -1, target: `person_${userData.id}`, family: "ID", ownerId: userData.id };

    formData.append("data", JSON.stringify(body));
    uploadDocument({ accessToken, multipartData: formData }).then(() => {
      toggleModal();
      setLoading(false);
    });
  };

  return (
    <Modal toggleModal={toggleModal} >
      <div className="flex flex-col items-center p-6">
        <label htmlFor="doc">
          <input
            id="doc"
            type="file"
            accept="image/jpeg,image/png"
            max={1000000} multiple={false}
            onChange={(e) => handleFileChange(e)}
            className="hidden"/>
          <div className="cursor-pointer w-fit h-fit overflow-hidden flex items-center justify-center">
            {doc
              ? <div className=""><Image src={doc}
                alt={"Documento"}
                width={92}
                height={92}
                className="object-cover aspect-square"
              />
              </div>
              : <div className="w-full h-full">
                <UploadDocument/>
              </div>}
          </div>
          {doc && <UpdatePhoto className="w-5 h-5 lg:w-8 lg:h-8 relative left-[70px] bottom-[22px] lg:bottom-[26px]"/>}
        </label>
        {!doc
          ? <span>Adjunta aquí tu archivo</span>
          : <span>{docName}</span>
        }
        {error && <Notification type="error" message={error} transparent={true}/>}
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded border-[#BBBBBB] w-full text-[#666666] focus:ring-[#323BD9] focus:border-[#323BD9]"
        >
          <option value="" disabled >Selecciona una categoria</option>
          <option value="ID">Identificación personal</option>
          <option value="SELFIE">Selfie (autorretrato)</option>
          <option value="LICENSE">Licencia de conducir</option>
          <option value="RESIDENCY_PROOF">Prueba de residencia</option>
          <option value="OWNERSHIP_PROOF">Prueba de propiedad</option>
          <option value="INVOICE">Factura</option>
          <option value="VALUATION">Valoración </option>
        </select>
        <button
          className={`relative h-[40px] self-center lg:self-auto w-full lg:max-w-[400px] px-14 mt-8 rounded-full font-semibold
               ${doc && category ? "bg-[#323BD9] text-white" : "disabled bg-[#F5F5F5] text-[#D9D9D9] border border-[#D9D9D9]"}`}
          onClick={createNewDocument}
          disabled={loading || (!doc && !category) }
        >
          {loading ? "Cargando" : "Enviar"}
        </button>
        <button
          onClick={toggleModal}
          className="bg-white mt-4 lg:mt-0 items-center px-3 justify-center font-semibold text-base text-[#323BD9] hover:text-[#0D16B0]"
          aria-label="Close"
        >
                  Cancelar
        </button>
      </div>
    </Modal>);
};

export default withPageAuthRequired(Documents);
