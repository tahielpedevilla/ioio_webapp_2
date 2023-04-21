import { useEffect, useState } from "react";
import Image from "next/image";
import Head from "next/head";
import { withPageAuthRequired } from "@auth0/nextjs-auth0/client";
import {
  deleteDocument,
  getUserData,
  getUserDocuments,
  uploadDocument
} from "@/services/myProfile";
import {
  transformFamylyToReadable,
  transformModerationToReadable
} from "@/utils/transformDocuments";
import { Modal } from "@/components/Modal";
import Notification from "@/components/Notification";
import UpdatePhoto from "@/components/icons/UpdatePhoto";
import UploadDocument from "@/components/icons/UploadDocument";
import { File, Identification, RealState, Selfie, Location } from "@/components/icons/KindOfDocuments";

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
    getUserData().then((response) => {
      setUserData(response.userData);
      setAccessToken(response.accessToken);
    });
  }, []);

  useEffect(() => {
    if (userData.id && !showModal) {
      getUserDocuments(userData.id).then((response) => {
        setDocuments(response);
      });
    }
  }, [userData, showModal]);

  const handleOnDeleteDocument = () => {
    setLoading(true);
    deleteDocument({ id: idToDelete, accessToken }).then(() => {
      const index = documents.findIndex((i) => i.id === parseInt(idToDelete));

      if (index !== -1) {
        documents.splice(index, 1);
      }
      setLoading(false);
      toggleDeleteDocModal();
      setIdToDelete(null);
    });
  };

  const SKELETON_ARRAY = Array.from(Array(5).keys());

  if (!userData) return;

  return (
    <>
      <Head>
        <title>Documentos | ioio</title>
      </Head>
      <>
        <main className="bg-[#FBFBFB] py-8 lg:py-16">
          <div className="xl:container px-6 mx-auto">
            <h1 className="text-[28px] lg:text-4xl font-bold">Lista de documentos</h1>
            <button
              className="text-white bg-[#323BD9] hover:bg-[#0D16B0] w-full py-[9px] mt-6 max-w-[400px] lg:max-w-[500px] rounded-full font-semibold"
              onClick={toggleModal}
            >
              Agregar documento
            </button>
            <section className="mt-8">
              {documents.length < 1
                ? (
                  SKELETON_ARRAY.map((_, index) => (
                    <div className="gap-5 lg:gap-6 border-b border-b-gray-100 flex py-4 max-w-3xl items-center" key={index}>
                      <div className="h-[40px] lg:h-[80px] w-[40px] lg:w-[80px] rounded-xl bg-gray-200 animate-pulse shrink-0" />
                      <div className="flex flex-col">
                        <div className="bg-gray-200 animate-pulse w-[20ch] lg:w-[30ch] h-4 lg:h-5" />
                        <div className="flex flex-col mt-4">
                          <div className="bg-gray-200 animate-pulse mt-[4px] w-[10ch] lg:w-[20ch] h-2 lg:h-3" />
                          <div className="bg-gray-200 animate-pulse mt-[4px] w-[6ch] lg:w-[15ch] h-2 lg:h-3" />
                        </div>
                      </div>
                    </div>
                  ))
                )
                : (
                  documents.map((doc) => {
                    const family = transformFamylyToReadable(doc.family);
                    const moderation = transformModerationToReadable(doc.moderation);

                    const getIconByFamily = (family) => {
                      switch (family) {
                      case "ID":
                        return <Identification />;
                      case "SELFIE":
                        return <Selfie />;
                      case "LICENSE":
                        return <File />;
                      case "RESIDENCY_PROOF":
                        return <Location />;
                      case "OWNERSHIP_PROOF":
                        return <RealState />;
                      case "INVOICE":
                        return <File />;
                      case "VALUATION":
                        return <File />;
                      default:
                        return <File />;
                      }
                    };

                    const ICON = getIconByFamily(doc.family);

                    return (
                      <div
                        key={doc.id}
                        className="flex gap-5 lg:gap-6 border-b border-b-[#BBBBBB] py-4 max-w-3xl items-center"
                      >
                        {ICON}
                        <div className="flex flex-col justify-between h-full">
                          <span className="text-base lg:text-xl text-black">{family}</span>
                          {doc.kind && doc.kind.name && <span>{doc.kind.name}</span>}
                          <div className="flex flex-col mt-2">
                            <span
                              className={`text-sm lg:text-lg font-semibold leading-tight ${
                                doc.moderation === "ACCEPTED"
                                  ? "text-[#5DA600]"
                                  : doc.moderation === "REJECTED"
                                    ? "text-[#FF0000]"
                                    : doc.moderation === "REMOVED"
                                      ? "text-[#FF0000]"
                                      : "text-[#666666]"
                              }`}
                            >
                              {moderation}
                            </span>
                            {doc.message && <p>{doc.message}</p>}
                            <button
                              className="font-semibold text-[#323BD9] hover:text-[#0D16B0] w-fit text-sm lg:text-base"
                              onClick={() => {
                                setIdToDelete(doc.id);
                                toggleDeleteDocModal();
                              }}
                            >
                          Eliminar
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )
              }
            </section>
            {showModal && (
              <AddDocumentModal
                toggleModal={toggleModal}
                accessToken={accessToken}
                userData={userData}
                documents={documents}
              />
            )}
            {showDeleteDocModal && (
              <Modal toggleModal={toggleDeleteDocModal}>
                <div className="flex lg:min-w-[480px] w-full flex-col pt-10 pb-6 px-10 justify-center items-center">
                  <p className="text-lg lg:text-2xl">¿Deseas eliminar esta documento?</p>
                  <div className="flex flex-col lg:justify-evenly lg:flex-row-reverse mt-6 lg:mt-8 w-full">
                    <button
                      type="submit"
                      onClick={handleOnDeleteDocument}
                      className="relative h-[40px] px-14 rounded-full font-semibold bg-[#323BD9] hover:bg-[#0D16B0] text-white"
                      disabled={loading}
                    >
                      {loading ? "Cargando..." : "Sí, eliminar"}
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
            )}
          </div>
        </main>
      </>
    </>
  );
};

const AddDocumentModal = ({ toggleModal, accessToken, userData, documents }) => {
  const [error, setError] = useState("");
  const [doc, setDoc] = useState(null);
  const [docName, setDocName] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);

  const MAX_FILE_SIZE = 1000000;

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();

    if (file.size > MAX_FILE_SIZE) {
      file.value = "";
      setDoc(null);
      return setError(`El archivo supera el tamaño máximo permitido de ${MAX_FILE_SIZE / 1000000} MB`);
    }

    if (!file.type.startsWith("image/")) {
      setDoc(null);
      return setError("El archivo que intenta seleccionar no es una imagen");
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

  const createNewDocument = async (e) => {
    e.preventDefault();
    setLoading(true);
    const file = document.getElementById("doc").files[0];

    if (file.size > MAX_FILE_SIZE) {
      file.value = "";
      return setError(`El archivo supera el tamaño máximo permitido de ${MAX_FILE_SIZE / 1000000} MB`);
    }

    const formData = new FormData();

    if (file) {
      formData.append("image", file, file.name);
    }

    const body = {
      kindId: -1,
      target: `person_${userData.id}`,
      family: "ID",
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
          {doc && <UpdatePhoto className="w-5 h-5 lg:w-8 lg:h-8 relative left-[70px] bottom-[22px] lg:bottom-[26px]" />}
        </label>
        {!doc ? <span className="mt-4">Adjunta aquí tu archivo</span> : <span>{docName}</span>}
        {error && <Notification className="px-0 py-0" type="error" message={error} transparent={true} />}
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
        <div className="flex flex-col gap-4 mt-6">
          <button
            className={`relative h-[40px] self-center lg:self-auto w-full lg:max-w-[400px] text-center px-14 rounded-full font-semibold ${doc && category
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

export default withPageAuthRequired(Documents);
