import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useUserDataContext } from "@/context/userData";
import { getMessages, sendMessage } from "@/services/chat";
import { getTime } from "@/utils/transformDate";
import Camera from "./icons/Camera";
import Close from "./icons/Close";
import Notification from "./Notification";

const Chat = ({ tenantId, landlordId, toggleChat, user }) => {
  const [messages, setMessages] = useState([]);
  const [nextPage, setNextPage] = useState(null);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [sendingMessage, setSendingMessage] = useState(false);

  useEffect(() => {
    if (error) {
      setTimeout(() => setError(""), 3000);
    }
  }, [error]);

  const { accessToken, userData } = useUserDataContext();

  const max = Math.max(tenantId, landlordId);
  const min = Math.min(tenantId, landlordId);

  const fetchLastMessages = async () => {
    try {
      const response = await getMessages(min, max, accessToken, 1);
      const data = await response.json();

      const newMessages = data.results.filter((message) => {
        return !messages.some((m) => m.id === message.id);
      });

      if (!messages.length) setNextPage(data.next);

      setMessages([...newMessages, ...messages]);
    } catch (error) {
      console.error("Error al obtener los mensajes:", error);
    }
  };

  useEffect(() => {
    if (accessToken) {
      fetchLastMessages();

      const interval = setInterval(() => {
        fetchLastMessages();
      }, 30000);

      return () => {
        clearInterval(interval);
      };
    }
  }, []);

  const MAX_FILE_SIZE = 1000000;

  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();

    if (!file) return setFile(null);

    if (file.size > MAX_FILE_SIZE) {
      file.value = "";
      setFile(null);
      return setError(
        `El archivo supera el tamaño máximo permitido de ${MAX_FILE_SIZE / 1000000} MB`
      );
    }

    if (!file.type.startsWith("image/")) {
      setFile(null);
      return setError("El archivo que intenta seleccionar no es una imagen");
    }

    setError("");

    reader.onloadend = () => {
      setFile(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const handleClearFile = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setFile(null);
  };

  const onSendmessage = async (e) => {
    e.preventDefault();
    const file = document.getElementById("image").files[0];

    if (!e.target.comment.value && !file) return;

    setSendingMessage(true);

    const formData = new FormData();

    if (file) {
      formData.append("image", file, file.name);
    }

    const body = {
      author_id: userData.id,
      comment: e.target.comment.value,
      thread: `persons_${min}_${max}`,
      moderation: "SENT"
    };

    formData.append("data", JSON.stringify(body));

    sendMessage(formData, accessToken)
      .catch((err) => {
        console.log(err);
        setError("Ha ocurrido un error al enviar el mensaje. Intente de nuevo más tarde.");
      })
      .then(() => setSendingMessage(false));

    e.target.reset();
    setFile(null);
    setError("");

    fetchLastMessages();
  };

  const getMoreMessages = async () => {
    try {
      const response = await getMessages(tenantId, landlordId, accessToken, nextPage);
      const data = await response.json();

      const newMessages = data.results.filter((message) => {
        return !messages.some((m) => m.id === message.id);
      });
      setMessages([...messages, ...newMessages]);
      setNextPage(data.next);
    } catch (err) {
      console.error(err);
      setSendingMessage(false);
    }
  };

  return (
    <div className="fixed w-full h-screen lg:max-w-sm lg:max-h-[600px] overflow-hidden z-30 bottom-0 right-0 lg:right-[10vw] px-5 bg-white flex flex-col rounded-t-3xl custom-scrollbar pb-3">
      <header className="flex flex-row justify-between items-center bg-white relative border-b border-b-[#EEEEEE] py-2">
        <span className="font-semibold">{user}</span>
        <button
          className="inline-flex appearance-none items-center p-3 justify-center rounded-full focus:outline-none"
          onClick={toggleChat}
        >
          <Close color="#000000" />
        </button>
      </header>
      {error && <Notification type="error" transparent={false} message={error} />}
      <MessageList
        nextPage={nextPage}
        getMoreMessages={getMoreMessages}
        messages={messages}
        userData={userData}
      />
      {file && (
        <div className="absolute w-fit bottom-[85px] left-5 bg-white/80 rounded-xl backdrop-blur-sm p-2">
          <Image
            src={file}
            alt="imagen"
            width={92}
            height={92}
            className="object-cover aspect-square rounded-lg"
          />
          <button
            className="bg-red-600 hover:bg-red-500 absolute -top-2 -right-2 inline-flex appearance-none items-center p-2 justify-center rounded-full focus:outline-none"
            onClick={handleClearFile}
          >
            <Close color="#ffffff" className={"h-2 w-2"} />
          </button>
        </div>
      )}
      <div className="pt-3">
        <form
          onSubmit={onSendmessage}
          className="flex flex-row items-center justify-between border p-2 rounded-full gap-2"
        >
          <input
            type="text"
            name="comment"
            placeholder="Escribe aquí..."
            className="border-t-0 border-b-0 border-l-0 border-r border-r-[#EEEEEE] focus:border-r-[#EEEEEE] outline-none focus:outline-none focus:ring-0 w-full"
          />
          <input
            name="image"
            ref={fileInputRef}
            id="image"
            type="file"
            accept="image/jpeg,image/png"
            max={MAX_FILE_SIZE}
            multiple={false}
            onChange={(e) => handleFileChange(e)}
            className="hidden"
          />
          <label htmlFor="image" className="ml-2 cursor-pointer text-[#666666] hover:text-[#333333]">
            <Camera />
          </label>
          <button
            type="submit"
            disabled={sendingMessage}
            className="bg-[#323BD9] hover:bg-[#0D16B0] rounded-full p-[10px] ml-2 aspect-square flex justify-center items-center"
          >
            <svg
              className="mb-[-2px] ml-[-1px]"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18.6727 1.32617L8.80859 11.1903"
                stroke="white"
                stroke-width="1.43478"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M18.6731 1.32617L12.3959 19.261L8.80893 11.1903L0.738281 7.60335L18.6731 1.32617Z"
                stroke="white"
                stroke-width="1.43478"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};

const MessageList = ({ messages, userData, nextPage, getMoreMessages }) => {
  return (
    <div className="flex flex-col-reverse py-2 w-full justify-self-end h-full overflow-y-scroll">
      {!messages.length && (
        <div className="w-full h-full grid place-content-center">
          Cargando mensajes...
        </div>
      )}
      {messages.map((msg) => {
        return <Message key={msg.comment} msg={msg} userData={userData} />;
      })}
      {nextPage && (
        <button onClick={getMoreMessages} className="py-4 text-[#323BD9] hover:text-[#0D16B0] font-semibold text-sm">
            Ver mensajes más antiguos
        </button>
      )}
    </div>
  );
};

const Message = ({ msg, userData }) => {
  return (
    <div className="flex flex-col mb-2">
      <div
        className={`${
          userData.id === msg.author?.id
            ? "bg-[#F2F4F5] self-end items-end"
            : "bg-[#F2F8FF] self-start items-start"
        } mb-1 rounded-xl px-5 py-[10px] w-fit flex flex-col`}
      >
        {msg.media &&
        msg.media.map((img, index) => {
          return <Image className="rounded-lg mb-1" key={index} src={img.image} width={100} height={100} alt="media" />;
        })}
        {msg.comment && <span className="font-normal text-sm">{msg.comment}</span>}
      </div>
      <span className={`text-xs text-[#8A91A8] ${
        userData.id === msg.author?.id
          ? "text-right"
          : ""}`}
      >
        {getTime(msg.creation)}
      </span>
    </div>
  );
};

export default Chat;
