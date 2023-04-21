import Head from "next/head";
import { useEffect, useState } from "react";
import { withPageAuthRequired } from "@auth0/nextjs-auth0/client";
import {
  deleteDocument,
  getUserData,
  getUserDocuments
} from "@/services/myProfile";

import DocumentList from "@/components/DocumentList";
import AddDocumentModal from "@/components/AddDocumentModal";
import DeleteDocumentModal from "@/components/DeleteDocumentModal";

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
            <DocumentList
              setIdToDelete={setIdToDelete}
              documents={documents}
              toggleDeleteDocModal={toggleDeleteDocModal}
            />
            {showModal && (
              <AddDocumentModal
                toggleModal={toggleModal}
                accessToken={accessToken}
                userData={userData}
                documents={documents}
              />
            )}
            {showDeleteDocModal && (
              <DeleteDocumentModal
                showDeleteDocModal={showDeleteDocModal}
                toggleDeleteDocModal={toggleDeleteDocModal}
                handleOnDeleteDocument={handleOnDeleteDocument}
                loading={loading}
              />
            )}
          </div>
        </main>
      </>
    </>
  );
};

export default withPageAuthRequired(Documents);
