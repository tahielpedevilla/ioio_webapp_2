import { useUserDataContext } from "@/context/userData";
import { getMessages, sendMessage } from "@/services/chat";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Notification from "./Notification";
import Camera from "./icons/Camera";
import { getTime } from "@/utils/transformDate";
import Close from "./icons/Close";

const Chat = ({ tenantId, landlordId, toggleChat }) => {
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

  const fetchLastMessages = async () => {
    try {
      const response = await getMessages(19943, 20524, accessToken, 1);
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

    const max = Math.max(tenantId, landlordId);
    const min = Math.min(tenantId, landlordId);

    const body = {
      author_id: userData.id,
      comment: e.target.comment.value,
      thread: `persons_${min}_${max}`,
      moderation: "SENT"
    };

    formData.append("data", JSON.stringify(body));

    sendMessage(formData, accessToken)
      .catch(err => {
        console.log(err);
        setError("Ha ocurrido un error al subir enviar el mensaje. Intente de nuevo más tarde.");
      }
      )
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
    <div className="fixed w-full h-screen z-30 top-0 right-0 px-5 bg-white flex flex-col-reverse">
      <button
        className="bg-white absolute top-[16px] right-[16px] inline-flex appearance-none items-center p-3 justify-center rounded-full focus:outline-none"
        onClick={toggleChat}
      >
        <Close />
      </button>
      <form onSubmit={onSendmessage} className="flex flex-row items-center justify-between border p-4 rounded-full gap-2">
        {file && <div className="relative">
          <button
            className="bg-[#C7251A] absolute -top-2 -right-2 inline-flex appearance-none items-center p-1.5 justify-center rounded-full focus:outline-none"
            onClick={handleClearFile}
          >
            <Close color="#ffffff" className={"h-2 w-2"}/>
          </button>
          <Image
            src={file}
            alt="imagen"
            width={92}
            height={92}
            className="object-cover aspect-square rounded-lg"
          />
        </div>}
        <input type="text" name="comment" placeholder="Escribe aquí..." className="border-none outline-none focus:outline-none focus:ring-0 w-full"/>
        <input
          name="image"
          ref={fileInputRef}
          id="image"
          type="file"
          accept="image/jpeg,image/png"
          max={MAX_FILE_SIZE}
          multiple={false}
          onChange={(e) => handleFileChange(e)}
          className="hidden"/>
        <label htmlFor="image"><Camera className={"text-[#666666]"} /></label>
        <button type="submit" disabled={sendingMessage} className="bg-[#323BD9] rounded-full h-9 w-9 aspect-square flex justify-center items-center">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18.6727 1.32617L8.80859 11.1903" stroke="white" stroke-width="1.43478" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M18.6731 1.32617L12.3959 19.261L8.80893 11.1903L0.738281 7.60335L18.6731 1.32617Z" stroke="white" stroke-width="1.43478" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </form>
      {error && <Notification type={"error"} transparent={false} message={error} />}
      <div className="flex flex-col h-full">
        <MessageList messages={messages} userData={userData} />
        {nextPage && <button onClick={getMoreMessages} className="mt-10">Mostrar mas</button>}
      </div>
    </div>
  );
};

const MessageList = ({ messages, userData }) => {
  return (
    <div className="flex flex-col-reverse w-full justify-self-end h-full overflow-x-scroll">
      {messages.map((msj, index) => {
        return (
          <div className={`${userData.id === msj.author?.id ? "bg-[#F2F4F5] self-end items-end" : "bg-[#F2F8FF] self-start items-start"} mb-1 rounded-3xl px-5 py-[10px] w-fit flex flex-col`} key={index}>
            {msj.media && msj.media.map((img, index) => {
              return (<Image key={index} src={img.image} width={100} height={100} alt="media"/>);
            })}
            {msj.comment && <span className="font-normal text-sm">{msj.comment}</span>}
            <span className="text-xs">{getTime(msj.creation)}</span>
          </div>
        );
      })}
    </div>
  );
};

export default Chat;
