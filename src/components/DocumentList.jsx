import {
  File,
  Identification,
  RealState,
  Selfie,
  Location
} from "@/components/icons/KindOfDocuments";
import {
  transformFamylyToReadable,
  transformModerationToReadable
} from "@/utils/transformDocuments";

const DocumentList = ({ documents, setIdToDelete, toggleDeleteDocModal }) => {
  const SKELETON_ARRAY = Array.from(Array(5).keys());
  return (
    <section className="mt-8">
      {documents.length < 1
        ? SKELETON_ARRAY.map((_, index) => (
          <DocumentSkeleton key={index} />
        ))
        : documents.map((doc) => {
          return (
            <DocumentItem
              toggleDeleteDocModal={toggleDeleteDocModal}
              key={doc.id}
              doc={doc}
              setIdToDelete={setIdToDelete}
            />
          );
        })}
    </section>
  );
};

const DocumentSkeleton = () => {
  return (
    <div
      className="gap-5 lg:gap-6 border-b border-b-gray-100 flex py-4 max-w-3xl items-center"
    >
      <div className="h-[40px] lg:h-[80px] w-[40px] lg:w-[80px] rounded-xl bg-gray-200 animate-pulse shrink-0" />
      <div className="flex flex-col">
        <div className="bg-gray-200 animate-pulse w-[20ch] lg:w-[30ch] h-4 lg:h-5" />
        <div className="flex flex-col mt-4">
          <div className="bg-gray-200 animate-pulse mt-[4px] w-[10ch] lg:w-[20ch] h-2 lg:h-3" />
          <div className="bg-gray-200 animate-pulse mt-[4px] w-[6ch] lg:w-[15ch] h-2 lg:h-3" />
        </div>
      </div>
    </div>
  );
};

const DocumentItem = ({ doc, setIdToDelete, toggleDeleteDocModal }) => {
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
    <div className="flex gap-5 lg:gap-6 border-b border-b-[#BBBBBB] py-4 max-w-3xl items-center">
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
};

export default DocumentList;
