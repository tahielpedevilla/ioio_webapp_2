import ItemCardReview from "@/components/ItemCardReview";
import Location from "@/components/icons/Location";
import Message from "@/components/icons/Message";
import { useUserDataContext } from "@/context/userData";
import { checkStatusOperation, confirmPayment, getEphemeralKeys, getOperationDetail, getPaymentIntent, getPricesDetail, notifyPayment, signOperation } from "@/services/operations";
import { convertISOToRedeableDateAndTime } from "@/utils/transformDate";
import { currencyToSpanish, timeToPluralSpanish } from "@/utils/transformPrice";
import { withPageAuthRequired } from "@auth0/nextjs-auth0/client";
import { GoogleMap, Marker } from "@react-google-maps/api";
import AvatarFallback from "../../../../../public/avatar-fallback.png";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Chat from "@/components/Chat";

const transferList = {
  DELIVERY: {
    text: "Enviado y devuelto por correo o servicio de paqueteria",
    icon: <Location/>
  },
  OUTPLACE: {
    text: "Entregado directamente al solicitante en un lugar determinado",
    icon: <Location/>
  },
  ATPLACE: {
    text: "El item no se mueve y se usa en su propia ubicacion",
    icon: <Location/>
  }
};

const Operation = () => {
  const [operation, setOperation] = useState(undefined);
  const [mapLoading, setMapLoading] = useState(true);
  const [showChat, setShowChat] = useState(false);

  const toggleChat = () => setShowChat(!showChat);
  const router = useRouter();
  const { uuid } = router.query;

  const { accessToken, userData } = useUserDataContext();

  useEffect(() => {
    if (accessToken) {
      getOperationDetail(uuid, accessToken)
        .then(res => res.json())
        .then(json => setOperation(json))
        .catch((err) => { console.error(err); });
    };
  }, [accessToken]);

  if (!operation) return;

  const completePrice = operation.item ? `$${operation.item.price}${operation.item.frame ? "/" + operation.item.frame.toLowerCase() : ""} (${operation.item.currency})` : "";
  const redeablePrice = currencyToSpanish(completePrice);

  const isOwner = userData.uuid === operation.landlord.uuid;
  const location = operation.point ? operation.point.match(/(-?\d+.\d+)\s(-?\d+.\d+)/) : "";

  const center = { lat: parseFloat(location[2]), lng: parseFloat(location[1]) };

  return (
    <div className="bg-[#FBFBFB] px-6 container mx-auto">
      <ItemCardReview
        itemPrice={redeablePrice}
        itemName={operation.item.name}
        itemImage={operation.item.image}
        seller={operation.item.brand}
      />
      <div className="">
        <Link href={`/user/${operation.tenant.uuid}`} className="flex items-center">
          <Image
            className="rounded-full overflow-hidden object-cover w-[50px] h-[50px]"
            src={operation.tenant.image || AvatarFallback}
            alt={"avatar " + operation.tenant.user.first_name}
            height={50}
            width={50}
          />
          <span>{operation.tenant.user.first_name}</span>
        </Link>
        <p>{operation.message || `${operation.tenant.user.first_name} ha enviado una solicitud`}</p>
        <button onClick={toggleChat} className="flex items-center justify-center border rounded-full px-5 py-2 gap-2 border-[#323BD9] text-[#323BD9]">
          <Message />
          <span className="font-bold text-base">Abrir chat</span>
        </button>
        {showChat && <Chat landlordId={operation.landlord.id} tenantId={operation.tenant.id} toggleChat={toggleChat}/>}
      </div>
      <div className="p-3 flex flex-col">
        <div className="flex flex-col">
          <span>Comienza</span>
          <div className="flex flex-row items-center justify-between">
            <span>{convertISOToRedeableDateAndTime(operation.start).date}</span>
            <span>{convertISOToRedeableDateAndTime(operation.start).time}</span>
          </div>
        </div>
        {operation.end &&
        <div className="flex flex-col">
          <span>Termina</span>
          <div className="flex flex-row items-center justify-between">
            <span>{convertISOToRedeableDateAndTime(operation.end).date}</span>
            <span>{convertISOToRedeableDateAndTime(operation.end).time}</span>
          </div>
        </div>}
      </div>
      <div className="flex flex-col">
        <div className="relative w-full h-[200px]">
          <GoogleMap
            center={center}
            zoom={15}
            mapContainerClassName="w-full h-full rounded-lg relative flex flex-col justify-between items-center"
            options={{
              disableDefaultUI: true,
              zoomControl: false,
              gestureHandling: "none"
            }}
            onTilesLoaded={() => setMapLoading(false)}
          >
            {!mapLoading && <Marker position={center} />}
          </GoogleMap>
        </div>
        <div className="flex">
          {transferList[operation.transfer || operation.release].icon}
          <p>{transferList[operation.transfer || operation.release].text}</p>
        </div>
        <span>{operation.place}</span>
      </div>
      <PriceDetail item={operation.item}/>
      <div className="flex flex-col w-full">
        <span>Status</span>
        { isOwner ? <StatusOwner operation={operation} accessToken={accessToken} /> : <StatusCustomer operation={operation} accessToken={accessToken}/>}
        <span className="text-xl font-bold py-5">Status de ioiobot</span>
        <StatusCustomer operation={operation} accessToken={accessToken}/>
      </div>
    </div>
  );
};

const PriceDetail = ({ item }) => {
  const [pricesDetail, setPricesDetail] = useState(undefined);
  useMemo(() => {
    getPricesDetail(item.id, item.price)
      .then(res => res.json())
      .then(json => setPricesDetail(json));
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-[0px_4px_8px_-4px_rgba(130,_130,_130,_0.2)] mb-2 p-3">
      {pricesDetail && pricesDetail.price_breakdown.map((value, index) => {
        const completePrice = `$${value.value}${value.frame ? timeToPluralSpanish(value.frame.toLowerCase(), value.units) : ""} (${value.currency})`;
        return (
          <div key={index} className={`flex items-center justify-between gap-3 ${value.kind === "PROFIT" ? "bg-[#EBF6FF]" : "bg-transparent"}`}>
            <span>{value.name}</span>
            <span className="font-bold">{!value.add ? "-" : "" } {completePrice}</span>
          </div>);
      })}
      <span>* Estos prescios y tarifas no incluyen transporte ni gastos de envio.</span>
    </div>
  );
};

const StatusOwner = ({ operation, accessToken }) => {
  return (
    <div className="flex flex-col gap-3">
      <div className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] w-fit flex flex-col gap-2">
        <span>¡Confirma la transacción para continuar con el proceso!</span>
        {!operation.owner_signature && <button
          onClick={() => {
            signOperation(operation.uuid, accessToken);
          }}
          className="text-[#ffffff] bg-[#323BD9] flex item-center justify-center px-4 py-2 rounded-full">Aceptar</button>}
      </div>
      {operation.owner_signature && <span className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] w-fit flex flex-col gap-2">
        Has aceptado y confirmado la operacion
      </span>}
      {operation.owner_signature && <span className="bg-[#F2F4F5] self-start items-start mb-1 rounded-3xl px-5 py-[10px] w-fit flex flex-col gap-2">Esperando a que {operation.tenant.user.first_name} realice el pago</span>}
      {operation.payment_claim_date && <div className="bg-[#F2F4F5] self-start items-start mb-1 rounded-3xl px-5 py-[10px] w-fit flex flex-col gap-2">
        <span>¡{operation.tenant.user.first_name} te ha enviado el pago por la operación!</span>
        {operation.payment_claim && <div className="">
          <span>referencia</span>
          <span>{operation.payment_claim}</span>
        </div>}
        {!operation.invoice_date && <button
          onClick={() => {
            confirmPayment(operation.uuid, accessToken);
          }}
          className="text-[#ffffff] bg-[#323BD9] flex item-center justify-center px-4 py-2 rounded-full ">Ya recibi el pago</button>}
      </div>}
      {operation.invoice_date && <div className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] w-fit flex flex-col gap-2">
        <span>Cuando llegue la fecha de inicio acordada o envies el producto da click aquí para dar comienzo a la operación</span>
        {!(operation.state === "ONGOING" || operation.state === "ENDED") && <button
          onClick={() => {
            checkStatusOperation(operation.uuid, accessToken);
          }}
          className="text-[#ffffff] bg-[#323BD9] flex item-center justify-center px-4 py-2 rounded-full ">Empezar o Enviar</button>}
      </div>}
      {(operation.state === "ONGOING" || operation.state === "ENDED") && <div className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] w-fit flex flex-col gap-2">
        <span>Has {operation.kind === "LEASE" ? "rentado" : "vendido"} y enviado el artículo</span>
        <span>¡La renta o servicio están en curso!</span>
      </div>}
      {(operation.state === "ONGOING" || operation.state === "ENDED") && <div className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] w-fit flex flex-col gap-2">
        <span>Si {operation.tenant.user.first_name} olvidó marcar como terminado o regresado puedes marcar la operación como finalizada</span>
        {operation.state === "ONGOING" && <button
          onClick={() => checkStatusOperation(operation.uuid, accessToken)}
          className="text-[#ffffff] bg-[#323BD9] flex item-center justify-center px-4 py-2 rounded-full ">Marcar como terminado</button>}
      </div>}
      { operation.state === "ENDED" && <span className="bg-[#F2F4F5] self-start items-start mb-1 rounded-3xl px-5 py-[10px] w-fit flex flex-col gap-2">Se ha marcado como regresado el artículo o finalizada la operación</span>}
    </div>
  );
};

const StatusCustomer = ({ operation, accessToken }) => {
  return (
    <div className="flex flex-col gap-3">
      <span className="bg-[#F2F4F5] self-start items-start mb-1 rounded-3xl px-5 py-[10px] w-fit flex flex-col gap-2">Esperando a que {operation.landlord.user.first_name} acepte</span>
      {operation.owner_signature && <span className="bg-[#F2F4F5] self-start items-start mb-1 rounded-3xl px-5 py-[10px] w-fit flex flex-col gap-2">{operation.landlord.user.first_name} ha aceptado y confirmado</span>}
      {operation.owner_signature && operation.item.payment === "VENDOR" && <div className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] w-fit flex flex-col gap-2">
        <span>Realiza el pago ahora para continuar</span>
        {operation.invoice_date && <button
          onClick={() => {
            getEphemeralKeys(operation.landlord.stripe, accessToken);
            getPaymentIntent(operation.uuid, operation.landlord.stripe, accessToken);
          }}
          className="text-[#ffffff] bg-[#323BD9] flex item-center justify-center px-4 py-2 rounded-full ">
          Pagar ahora
        </button>}
      </div>}
      {operation.owner_signature && operation.item.payment === "EXTERNAL" && <div className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] w-fit flex flex-col gap-2">
        <span>Realiza el pago a {operation.landlord.user.first_name} según lo acordado</span>
        {(operation.accounts || operation.item.accounts) && <div className="">
          <span>Cuenta</span>
          <span>{operation.accounts || operation.item.accounts}</span>
        </div>}
        {(operation.payment_info || operation.item.payment_info) && <div className="">
          <span>Instrucciones de Pago</span>
          <span>{operation.payment_info || operation.item.payment_info}</span>
          {!operation.payment_claim_date && <button
            onClick={() => {
              notifyPayment(operation.uuid, accessToken, "numero opcional de transferencia");
            }}
            className="text-[#ffffff] bg-[#323BD9] flex item-center justify-center px-4 py-2 rounded-full ">Notificar que ya pagué</button>}
        </div>}
      </div>}
      {operation.payment_claim_date !== null && <span className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] w-fit flex flex-col gap-2">Ya has notificado a {operation.landlord.user.first_name} sobre el pago realizado</span>}

      {operation.invoice_date && <span className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] w-fit flex flex-col gap-2">Has pagado la cantidad acordada</span>}
      {operation.invoice_date && <span className="bg-[#F2F4F5] self-start items-start mb-1 rounded-3xl px-5 py-[10px] w-fit flex flex-col gap-2">Esperando a que {operation.landlord.user.first_name} indique como Iniciada/Enviada la operación según las fechas acordadas</span>}
      {(operation.state === "ONGOING" || operation.state === "ENDED") && <span className="bg-[#F2F4F5] self-start items-start mb-1 rounded-3xl px-5 py-[10px] w-fit flex flex-col gap-2">El artículo ha sido entregado o enviado.</span>}
      {(operation.state === "ONGOING" || operation.state === "ENDED") && <div className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] w-fit flex flex-col gap-2">
        <span>¡La renta o servicio están en curso!</span>
        <span>Cuando hayas regresado el artículo o se haya terminado el periodo de servicio da click aquí</span>
        {operation.state === "ONGOING" && <button
          onClick={() => checkStatusOperation(operation.uuid, accessToken)}
          className="text-[#ffffff] bg-[#323BD9] flex item-center justify-center px-4 py-2 rounded-full ">Regresar o terminar</button>}
      </div>}
      { operation.state === "ENDED" && <span className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] w-fit flex flex-col gap-2">Se ha marcado como regresado el artículo o terminado el servicio.</span>}
    </div>
  );
};

export default withPageAuthRequired(Operation);
