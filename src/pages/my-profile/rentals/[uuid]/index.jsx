import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import { withPageAuthRequired } from "@auth0/nextjs-auth0/client";
import { GoogleMap, Marker } from "@react-google-maps/api";
import { useUserDataContext } from "@/context/userData";
import {
  checkStatusOperation,
  confirmPayment,
  getEphemeralKeys,
  getOperationDetail,
  getPaymentIntent,
  getPricesDetail,
  notifyPayment,
  signOperation
} from "@/services/operations";
import { convertISOToRedeableDateAndTime } from "@/utils/transformDate";
import { currencyToSpanish, timeToPluralSpanish } from "@/utils/transformPrice";
import ItemCardReview from "@/components/ItemCardReview";
import Location from "@/components/icons/Location";
import Message from "@/components/icons/Message";
import Chat from "@/components/Chat";
import AvatarFallback from "../../../../../public/avatar-fallback.png";
import Notification from "@/components/Notification";

const transferList = {
  DELIVERY: {
    text: "Enviado y devuelto por correo o servicio de paqueteria",
    icon: <Location />
  },
  OUTPLACE: {
    text: "Entregado directamente al solicitante en un lugar determinado",
    icon: <Location />
  },
  ATPLACE: {
    text: "El item no se mueve y se usa en su propia ubicacion",
    icon: <Location />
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
        .then((res) => res.json())
        .then((json) => setOperation(json))
        .catch((err) => {
          console.error(err);
        });
    }
  }, [accessToken]);

  if (!operation) return;

  const completePrice = operation.item
    ? `$${operation.item.price}${
      operation.item.frame ? "/" + operation.item.frame.toLowerCase() : ""} (${operation.item.currency})`
    : "";
  const redeablePrice = currencyToSpanish(completePrice);

  const isOwner = userData.uuid === operation.landlord.uuid;
  const location = operation.point ? operation.point.match(/(-?\d+.\d+)\s(-?\d+.\d+)/) : "";

  const center = { lat: parseFloat(location[2]), lng: parseFloat(location[1]) };
  console.log(operation);

  return (
    <>
      <Head>
        <title>Detalle de Renta | ioio</title>
      </Head>
      <>
        <main className="bg-[#FBFBFB] py-16">
          <div className="xl:container px-6 mx-auto custom-scrollbar">
            <div className="flex flex-col lg:flex-row gap-12">
              <div
                className="flex flex-col bg-white shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-xl px-4 py-5 lg:w-1/3 text-[#111111]"
              >
                <div className="flex flex-col">
                  <h3 className="text-lg lg:text-[28px] font-bold">Comienza</h3>
                  <div className="flex flex-row items-center justify-between mt-3">
                    <time dateTime={operation.start}>{convertISOToRedeableDateAndTime(operation.start).date}</time>
                    <time dateTime={operation.start}>{convertISOToRedeableDateAndTime(operation.start).time}</time>
                  </div>
                </div>
                <div className="flex flex-col mt-6">
                  <h3 className="text-lg lg:text-[28px] font-bold">Termina</h3>
                  {operation.end
                    ? (
                      <div className="flex flex-row items-center justify-between mt-3">
                        <time>{convertISOToRedeableDateAndTime(operation.end).date}</time>
                        <time>{convertISOToRedeableDateAndTime(operation.end).time}</time>
                      </div>
                    )
                    : (
                      <p className="mt-3">No se ha configurado fecha de finalización.</p>
                    )}
                </div>
              </div>
              <ItemCardReview
                classes="self-start bg-white/0 lg:p-0"
                itemPrice={redeablePrice}
                itemName={operation.item.name}
                itemImage={operation.item.image}
                seller={operation.item.brand}
              />
            </div>
            <div className="flex h-full flex-col bg-white shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-xl p-5 lg:w-1/3 mt-6">
              <div className="flex flex-row gap-5">
                <Link href={`/user/${operation.tenant.uuid}`} className="flex">
                  <Image
                    className="rounded-full overflow-hidden object-cover w-[50px] h-[50px]"
                    src={operation.tenant.image || AvatarFallback}
                    alt={"avatar " + operation.tenant.user.first_name}
                    height={50}
                    width={50}
                  />
                </Link>
                <div className="flex flex-col">
                  <p className="text-xl italic">{operation.message || `${operation.tenant.user.first_name} ha enviado una solicitud`}</p>
                  <button
                    onClick={toggleChat}
                    className="flex items-center justify-center border-2 rounded-full py-2 gap-[10px] border-[#323BD9] hover:border-[#0D16B0] hover:text-[#0D16B0] text-[#323BD9] mt-4 w-[145px]"
                  >
                    <Message />
                    <span className="font-semibold text-base">Abrir chat</span>
                  </button>
                </div>
              </div>
              {showChat && (
                <Chat
                  user={operation.tenant.user.first_name}
                  landlordId={operation.landlord.id}
                  tenantId={operation.tenant.id}
                  toggleChat={toggleChat}
                />
              )}
            </div>
            <div className="flex flex-col mt-4">
              <div className="flex flex-row items-center bg-[#F2F8FF] p-5 rounded-xl text-[#323BD9]">
                <span>{transferList[operation.transfer || operation.release].icon}</span>
                <div className="flex flex-col ml-4">
                  <span>{transferList[operation.transfer || operation.release].text}</span>
                  <b>{operation.place}</b>
                </div>
              </div>

              <div className="relative w-full h-[400px] mt-4">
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
            </div>
            <PriceDetail item={operation.item} />
            <div className="flex flex-col w-full lg:w-1/2 mt-8 mb-10">
              <span className="text-xl font-bold py-5">
                Estado de {operation.landlord.user.first_name}
              </span>
              {isOwner
                ? (
                  <StatusOwner operation={operation} accessToken={accessToken} />
                )
                : (
                  <StatusCustomer operation={operation} accessToken={accessToken} />
                )}
              <span className="text-xl font-bold py-5 mt-8">
                Estado de {operation.tenant.user.first_name}
              </span>
              <StatusCustomer operation={operation} accessToken={accessToken} />
            </div>
            <Notification
              message="Confirma la transacción para continuar con el proceso. Una vez confirmada no se podrán hacer cambios"
              type="info"
            />
          </div>
        </main>
      </>
    </>
  );
};

const PriceDetail = ({ item }) => {
  const [pricesDetail, setPricesDetail] = useState(undefined);

  useMemo(() => {
    getPricesDetail(item.id, item.price)
      .then((res) => res.json())
      .then((json) => {
        if (json.price_breakdown) {
          setPricesDetail(json);
        }
      });
  }, []);

  if (!pricesDetail) return;

  return (
    <div className="flex flex-col lg:w-1/2 w-full mt-8">
      {pricesDetail &&
        pricesDetail.price_breakdown.map((value, index) => {
          const completePrice = `$${value.value}${
            value.frame ? timeToPluralSpanish(value.frame.toLowerCase(), value.units) : ""
          } (${value.currency})`;
          return (
            <div
              key={index}
              className={`flex items-center justify-between gap-3 ${
                value.kind === "PROFIT" ? "bg-[#EBF6FF]" : "bg-transparent"
              }`}
            >
              <div className="flex flex-wrap justify-between flex-row mt-5 min-w-full bg-[#EBF6FF] px-4 py-3 shrink-0 gap-2 lg:gap-20 border-b border-[#BBBBBB]">
                <span>{value.name}</span>
                <span className="font-bold">{!value.add ? "-" : ""} {completePrice}</span>
              </div>
            </div>
          );
        })}
      <Notification
        type="info"
        message="Estos precios y tarifas no incluyen transporte ni gastos de envio"
      />
    </div>
  );
};

const StatusOwner = ({ operation, accessToken }) => {
  return (
    <div className="flex flex-col gap-3">
      <div className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] text-[#323BD9] w-fit flex flex-col gap-2">
        <span>¡Confirma la transacción para continuar con el proceso!</span>
        {!operation.owner_signature && (
          <button
            onClick={() => {
              signOperation(operation.uuid, accessToken);
            }}
            className="text-[#ffffff] bg-[#323BD9] flex item-center mt-3 font-semibold hover:bg-[#0D16B0] justify-center px-4 py-2 rounded-full"
          >
            Aceptar
          </button>
        )}
      </div>
      {operation.owner_signature && (
        <span className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] text-[#323BD9] w-fit flex flex-col gap-2">
          Has aceptado y confirmado la operacion
        </span>
      )}
      {operation.owner_signature && (
        <span className="bg-[#F2F4F5] self-start items-start mb-1 rounded-3xl px-5 py-[10px] text-[#303437] w-fit flex flex-col gap-2">
          Esperando a que {operation.tenant.user.first_name} realice el pago
        </span>
      )}
      {operation.payment_claim_date && (
        <div className="bg-[#F2F4F5] self-start items-start mb-1 rounded-3xl px-5 py-[10px] text-[#303437] w-fit flex flex-col gap-2">
          <span>¡{operation.tenant.user.first_name} te ha enviado el pago por la operación!</span>
          {operation.payment_claim && (
            <div>
              <span>referencia</span>
              <span>{operation.payment_claim}</span>
            </div>
          )}
          {!operation.invoice_date && (
            <button
              onClick={() => {
                confirmPayment(operation.uuid, accessToken);
              }}
              className="text-[#ffffff] bg-[#323BD9] flex item-center mt-3 font-semibold hover:bg-[#0D16B0] justify-center px-4 py-2 rounded-full"
            >
              Ya recibi el pago
            </button>
          )}
        </div>
      )}
      {operation.invoice_date && (
        <div className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] text-[#323BD9] w-fit flex flex-col gap-2">
          <span>
            Cuando llegue la fecha de inicio acordada o envies el producto da click aquí para dar comienzo a la operación
          </span>
          {!(operation.state === "ONGOING" || operation.state === "ENDED") && (
            <button
              onClick={() => {
                checkStatusOperation(operation.uuid, accessToken);
              }}
              className="text-[#ffffff] bg-[#323BD9] flex item-center mt-3 font-semibold hover:bg-[#0D16B0] justify-center px-4 py-2 rounded-full"
            >
              Empezar o Enviar
            </button>
          )}
        </div>
      )}
      {(operation.state === "ONGOING" || operation.state === "ENDED") && (
        <div className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] text-[#323BD9] w-fit flex flex-col gap-2">
          <span>
            Has {operation.kind === "LEASE" ? "rentado" : "vendido"} y enviado el artículo
          </span>
          <span>¡La renta o servicio están en curso!</span>
        </div>
      )}
      {(operation.state === "ONGOING" || operation.state === "ENDED") && (
        <div className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] text-[#323BD9] w-fit flex flex-col gap-2">
          <span>
            Si {operation.tenant.user.first_name} olvidó marcar como terminado o regresado puedes marcar la operación como finalizada
          </span>
          {operation.state === "ONGOING" && (
            <button
              onClick={() => checkStatusOperation(operation.uuid, accessToken)}
              className="text-[#ffffff] bg-[#323BD9] flex item-center mt-3 font-semibold hover:bg-[#0D16B0] justify-center px-4 py-2 rounded-full"
            >
              Marcar como terminado
            </button>
          )}
        </div>
      )}
      {operation.state === "ENDED" && (
        <span className="bg-[#F2F4F5] self-start items-start mb-1 rounded-3xl px-5 py-[10px] text-[#303437] w-fit flex flex-col gap-2">
          Se ha marcado como regresado el artículo o finalizada la operación
        </span>
      )}
    </div>
  );
};

const StatusCustomer = ({ operation, accessToken }) => {
  return (
    <div className="flex flex-col gap-3">
      <span className="bg-[#F2F4F5] self-start items-start mb-1 rounded-3xl px-5 py-[10px] text-[#303437] w-fit flex flex-col gap-2">
        Esperando a que {operation.landlord.user.first_name} acepte
      </span>
      {operation.owner_signature && (
        <span className="bg-[#F2F4F5] self-start items-start mb-1 rounded-3xl px-5 py-[10px] text-[#303437] w-fit flex flex-col gap-2">
          {operation.landlord.user.first_name} ha aceptado y confirmado
        </span>
      )}
      {operation.owner_signature && operation.item.payment === "VENDOR" && (
        <div className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] text-[#323BD9] w-fit flex flex-col gap-2">
          <span>Realiza el pago ahora para continuar</span>
          {operation.invoice_date && (
            <button
              onClick={() => {
                getEphemeralKeys(operation.landlord.stripe, accessToken);
                getPaymentIntent(operation.uuid, operation.landlord.stripe, accessToken);
              }}
              className="text-[#ffffff] bg-[#323BD9] flex item-center mt-3 font-semibold hover:bg-[#0D16B0] justify-center px-4 py-2 rounded-full"
            >
              Pagar ahora
            </button>
          )}
        </div>
      )}
      {operation.owner_signature && operation.item.payment === "EXTERNAL" && (
        <div className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] text-[#323BD9] w-fit flex flex-col gap-2">
          <span>Realiza el pago a {operation.landlord.user.first_name} según lo acordado</span>
          {(operation.accounts || operation.item.accounts) && (
            <div>
              <span>Cuenta</span>
              <span>{operation.accounts || operation.item.accounts}</span>
            </div>
          )}
          {(operation.payment_info || operation.item.payment_info) && (
            <div>
              <span>Instrucciones de Pago: </span>
              <span>{operation.payment_info || operation.item.payment_info}</span>
              {!operation.payment_claim_date && (
                <button
                  onClick={() => {
                    notifyPayment(operation.uuid, accessToken, "numero opcional de transferencia");
                  }}
                  className="text-[#ffffff] bg-[#323BD9] flex item-center mt-3 font-semibold hover:bg-[#0D16B0] justify-center px-4 py-2 rounded-full"
                >
                  Notificar que ya pagué
                </button>
              )}
            </div>
          )}
        </div>
      )}
      {operation.payment_claim_date !== null && (
        <span className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] text-[#323BD9] w-fit flex flex-col gap-2">
          Ya has notificado a {operation.landlord.user.first_name} sobre el pago realizado
        </span>
      )}

      {operation.invoice_date && (
        <span className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] text-[#323BD9] w-fit flex flex-col gap-2">
          Has pagado la cantidad acordada
        </span>
      )}
      {operation.invoice_date && (
        <span className="bg-[#F2F4F5] self-start items-start mb-1 rounded-3xl px-5 py-[10px] text-[#303437] w-fit flex flex-col gap-2">
          Esperando a que {operation.landlord.user.first_name} indique como Iniciada/Enviada la operación según las fechas acordadas
        </span>
      )}
      {(operation.state === "ONGOING" || operation.state === "ENDED") && (
        <span className="bg-[#F2F4F5] self-start items-start mb-1 rounded-3xl px-5 py-[10px] text-[#303437] w-fit flex flex-col gap-2">
          El artículo ha sido entregado o enviado.
        </span>
      )}
      {(operation.state === "ONGOING" || operation.state === "ENDED") && (
        <div className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] text-[#323BD9] w-fit flex flex-col gap-2">
          <span>¡La renta o servicio están en curso!</span>
          <span>
            Cuando hayas regresado el artículo o se haya terminado el periodo de servicio da click aquí
          </span>
          {operation.state === "ONGOING" && (
            <button
              onClick={() => checkStatusOperation(operation.uuid, accessToken)}
              className="text-[#ffffff] bg-[#323BD9] flex item-center mt-3 font-semibold hover:bg-[#0D16B0] justify-center px-4 py-2 rounded-full"
            >
              Regresar o terminar
            </button>
          )}
        </div>
      )}
      {operation.state === "ENDED" && (
        <span className="bg-[#F2F8FF] self-end items-end mb-1 rounded-3xl px-5 py-[10px] text-[#323BD9] w-fit flex flex-col gap-2">
          Se ha marcado como regresado el artículo o terminado el servicio.
        </span>
      )}
    </div>
  );
};

export default withPageAuthRequired(Operation);
