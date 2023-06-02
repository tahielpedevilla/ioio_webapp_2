import { createOperation, getOperationDetail } from "@/services/operations";
import { currencyToSpanish } from "@/utils/transformPrice";
import { withPageAuthRequired } from "@auth0/nextjs-auth0/client";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { set, useForm } from "react-hook-form";
import { useLocationContext } from "@/context/location";
import { useUserDataContext } from "@/context/userData";
import { GoogleMap, Marker } from "@react-google-maps/api";
import ItemCardReview from "@/components/ItemCardReview";
import ModalMap from "@/components/ModalMap";
import Delivery from "@/components/icons/Delivery";
import FixedLocation from "@/components/icons/FixedLocation";
import HandToHand from "@/components/icons/HandToHand";
import Notification from "@/components/Notification";
import { PriceDetail } from "@/components/PriceDetail";
import { getCoordenates } from "@/utils/getCoordenates";
import { convertISOToDateAndTime } from "@/utils/transformDate";
import { ModalFull } from "@/components/Modal";

const deliverysMesage = {
  OUTPLACE: "Entregado directamente al solicitante en un lugar determinado",
  DELIVERY: "Enviado y devuelto por correo o servicio de paquetería",
  ATPLACE: "El item  no se mueve y se usa en su propia ubicacion"
};

const paymentMethodMessage = {
  EXTERNAL: "El pago del monto total de la renta se efectuará mediante los medios acordados por ambas partes. No obstante, el oferente será responsable de pagar a ioio las comisiones necesarias para confirmar la transacción y activar los seguros",
  VENDOR: "La persona solicitante pagará el importe total de la renta con tarjeta en la aplicación para que se confirme la transacción"
};

const edit = () => {
  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [isoDateStart, setIsoDateStart] = useState(null);
  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("");
  const [isoDateEnd, setIsoDateEnd] = useState(null);
  const [transfer, setTransfer] = useState(null);
  const [showMapModal, setShowMapModal] = useState(false);
  const [showModalMessage, setShowModalMessage] = useState(false);
  const [showCustomPriceModal, setShowCustomPriceModal] = useState(false);
  const [point, setPoint] = useState(null);
  const [formattedAddress, setFormattedAddress] = useState(null);
  const [center, setCenter] = useState(null);
  const [operation, setOperation] = useState(null);

  const router = useRouter();
  const { uuid } = router.query;

  const { accessToken, userData } = useUserDataContext();
  const { location } = useLocationContext();

  const toggleMapModal = () => {
    setShowMapModal(!showMapModal);
  };

  const toggleCustomPriceModal = () => setShowCustomPriceModal(!showCustomPriceModal);

  useEffect(() => {
    if (accessToken) {
      getOperationDetail(uuid, accessToken)
        .then(res => res.json())
        .then(json => {
          if (!json.uuid) return router.push(`/my-profile/rentals/${uuid}`);
          setOperation(json);
          if (json.start) {
            const startDate = convertISOToDateAndTime(json.start);
            setStartDate(startDate.date);
            setStartTime(startDate.time);
          }

          if (json.end) {
            const endDate = convertISOToDateAndTime(json.end);
            setEndDate(endDate.date);
            setEndTime(endDate.time);
          }

          setFormattedAddress(json.place);
          setTransfer(json.transfer || json.item.transfer);
        })
        .catch((err) => { console.error(err.message); });
    }
  }, [accessToken]);

  const selectLocation = ({ lat, lng }) => {
    setPoint(`SRID=4326;POINT (${lng} ${lat})`);
    setCenter({ lat, lng });
  };

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const handleOnFormSubmit = async (data) => {
    const operation = {
      ...data,
      point,
      direction: formattedAddress,
      start: isoDateStart,
      end: isoDateEnd,
      transfer
    };

    const response = await createOperation(uuid, operation, accessToken);

    const json = await response.json();

    if (json.uuid) setShowModalMessage(true);
  };

  useEffect(() => {
    if (operation?.uuid) {
      setTimeout(() => {
        setCenter(getCoordenates(operation.point));
      }, 500);
    }
  }, [operation]);

  const onStartDateChange = (e) => {
    const selectedDate = e.target.value;
    setStartDate(selectedDate);
    updateIsoDateTime(selectedDate, startTime, setIsoDateStart);
  };

  const onStartTimeChange = (e) => {
    const selectedTime = e.target.value;
    setStartTime(selectedTime);
    updateIsoDateTime(startDate, selectedTime, setIsoDateStart);
  };

  const onEndDateChange = (e) => {
    const selectedDate = e.target.value;
    setEndDate(selectedDate);
    updateIsoDateTime(selectedDate, endTime, setIsoDateEnd);
  };

  const onEndTimeChange = (e) => {
    const selectedTime = e.target.value;
    setEndTime(selectedTime);
    updateIsoDateTime(endDate, selectedTime, setIsoDateEnd);
  };

  const updateIsoDateTime = (selectedDate, selectedTime, setState) => {
    try {
      if (selectedDate && selectedTime) {
        const isoDateTime = new Date(`${selectedDate}T${selectedTime}`).toISOString();
        setState(isoDateTime);
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (!operation) return;

  const isOwner = userData.uuid === operation.landlord.uuid;

  const completePrice = operation.item
    ? `$${operation.item.price}${
      operation.item.frame ? "/" + operation.item.frame.toLowerCase() : ""} (${operation.item.currency})`
    : "";
  const redeablePrice = currencyToSpanish(completePrice);

  return (
    <>
      <Head>
        <title>Editar operacion | ioio</title>
      </Head>
      <>
        <main className="bg-[#FBFBFB] py-16">
          <div className="xl:container px-6 mx-auto">
            <div className="flex flex-col">
              <form onSubmit={handleSubmit(handleOnFormSubmit)}>
                <div className="flex flex-col lg:flex-row-reverse items-center gap-4 lg:gap-10 w-full justify-end">
                  <ItemCardReview
                    classes="self-start bg-white/0 pl-0"
                    itemPrice={redeablePrice}
                    itemName={operation.item.name}
                    itemImage={operation.item.image}
                    seller={operation.item.brand}
                  />
                  <div
                    className="bg-white px-4 py-5 lg:px-10 lg:py-7 flex flex-col lg:flex-row lg:max-w-[50%] shadow-[0px_0px_8px_-4px_rgba(130,_130,_130,_0.1)] rounded-xl lg:rounded-3xl w-full"
                  >
                    <div className="flex flex-col w-full lg:border-r border-r-[#BBBBBB] lg:pr-16">
                      <span className="text-lg font-bold">Comienza</span>
                      <div className="flex flex-col gap-3 w-full">
                        <label className="flex flex-col w-full text-[#666666] text-sm">
                          Fecha
                          <input
                            className={`rounded border-[#BBBBBB] mt-1 w-full placeholder:text-[#BBBBBB] ${
                              errors.startDate ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
                            }`}
                            type="date"
                            min={new Date().toISOString().split("T")[0]} max="2050-12-31"
                            value= {startDate}
                            {...register("startDate", {
                              onChange: onStartDateChange,
                              required: true
                            })}
                          />
                        </label>
                        <label className="flex flex-col w-full text-[#666666] text-sm">
                          Hora
                          <input
                            className={`rounded border-[#BBBBBB] mt-1 w-full placeholder:text-[#BBBBBB] ${
                              errors.startTime ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
                            }`}
                            type="time"
                            step="1800"
                            value={startTime}
                            {...register("startTime", {
                              onChange: onStartTimeChange,
                              required: true
                            })}
                          />
                        </label>
                      </div>
                    </div>

                    <div className="flex flex-col w-full mt-6 lg:mt-0 lg:pl-16">
                      <span className="text-lg font-bold">Termina</span>
                      <div className="flex flex-col gap-3 w-full">
                        <label className="flex flex-col w-full text-[#666666] text-sm">
                          Fecha
                          <input
                            className="rounded border-[#BBBBBB] mt-1 w-full placeholder:text-[#BBBBBB]"
                            type="date"
                            value={endDate}
                            min={startDate} max="2050-12-31"
                            onChange={onEndDateChange}
                          />
                        </label>
                        <label className="flex flex-col w-full text-[#666666] text-sm">
                          Hora
                          <input
                            className="rounded border-[#BBBBBB] mt-1 w-full placeholder:text-[#BBBBBB]"
                            type="time"
                            step="1800"
                            value={endTime}
                            onChange={onEndTimeChange}
                          />
                        </label>
                      </div>
                    </div>

                  </div>
                </div>
                <div className="flex flex-col w-full mt-8">
                  <h2 className="text-lg font-bold">Método de entrega</h2>
                  <div className="flex flex-row gap-4 mt-5">
                    <button
                      type="button"
                      onClick={() => {
                        setTransfer("OUTPLACE");
                        toggleMapModal();
                      }}
                      className={`${transfer === "OUTPLACE" ? "bg-[#EBF6FF] font-semibold" : "bg-white"} flex flex-col items-center  rounded-xl text-sm lg:text-base shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] w-full sm:max-w-[105px] lg:max-w-[200px] py-3 lg:py-6 gap-2`}>
                      <HandToHand />
                      <span className="text-center text-sm">Mano a mano</span>
                    </button >
                    <button
                      type="button"
                      onClick={() => {
                        setTransfer("DELIVERY");
                        toggleMapModal();
                      }}
                      className={`${transfer === "DELIVERY" ? "bg-[#EBF6FF] font-semibold" : "bg-white"} flex flex-col items-center  rounded-xl text-sm lg:text-base shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] w-full sm:max-w-[105px] lg:max-w-[200px] py-3 lg:py-6 gap-2`}>
                      <Delivery />
                      <span className="text-center text-sm">Dirección de envío</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTransfer("ATPLACE");
                        toggleMapModal();
                      }}
                      className={`${transfer === "ATPLACE" ? "bg-[#EBF6FF] font-semibold" : "bg-white"} flex flex-col items-center  rounded-xl text-sm lg:text-base shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] w-full sm:max-w-[105px] lg:max-w-[200px] py-3 lg:py-6 gap-2`}>
                      <FixedLocation />
                      <span className="text-center text-sm">Ubicación Fija</span>
                    </button>
                  </div>
                  {transfer && (
                    <div className="flex flex-col w-full mt-8">
                      <h2 className="text-lg font-bold">Dirección</h2>
                      <Notification
                        message={deliverysMesage[transfer]}
                        type="info"
                        className={"gap-3"}
                      >
                        {formattedAddress && <b className="text-sm lg:text-base">{formattedAddress}</b>}
                      </Notification>
                      <div className="relative w-full h-[400px] mt-5">
                        <GoogleMap
                          center={center}
                          zoom={16}
                          mapContainerClassName="w-full h-full rounded-lg relative flex flex-col justify-between items-center"
                          options={{
                            disableDefaultUI: true,
                            zoomControl: false,
                            gestureHandling: "none"
                          }}
                        >
                          {center && <Marker position={center} />}
                        </GoogleMap>
                      </div>
                    </div>
                  )}
                  <div className="flex flex-col w-full mt-8">
                    <span className="text-lg font-bold">Mensaje</span>
                    <textarea
                      className={`rounded max-h-[300px] min-h-[129px] border-[#BBBBBB] lg:max-w-[630px] mt-5 w-full placeholder:text-[#BBBBBB] ${
                        errors.name ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
                      }`}
                      name="comment"
                      placeholder="Escribe tu solicitud incluyendo tus propuestas"
                      defaultValue={operation.comment}
                      {...register("comment", {
                        required: false
                      })}
                    />
                  </div>
                </div>
                <div className="flex flex-col lg:flex-row w-full mt-8 lg:gap-32">
                  <div className="flex flex-col w-full">
                    {operation.item && <PriceDetail item={operation.item} options={{ start: isoDateStart, end: isoDateEnd }} isOwner={isOwner}/>}
                    {isOwner && <button type="button" onClick={toggleCustomPriceModal}>Ajustar precio</button>}
                  </div>
                  <div className="flex flex-col mt-8 lg:mt-0">
                    <span className="text-lg font-bold">Metodo de pago</span>
                    <div className="flex flex-col mt-5 bg-white rounded-xl p-3 lg:max-w-sm">
                      <div className="flex items-center gap-7">
                        <svg className="shrink-0" width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <g clipPath="url(#clip0_1013_39389)">
                            <path d="M13.932 4.5C14.7454 4.50079 15.5253 4.82428 16.1005 5.39947C16.6757 5.97466 16.9992 6.75456 17 7.568C17 7.83322 17.1054 8.08757 17.2929 8.27511C17.4804 8.46264 17.7348 8.568 18 8.568C18.2652 8.568 18.5196 8.46264 18.7071 8.27511C18.8946 8.08757 19 7.83322 19 7.568V7.5V7.445C18.9666 6.12273 18.4181 4.86578 17.4714 3.94206C16.5247 3.01833 15.2547 2.50088 13.932 2.5H13V1.5C13 1.23478 12.8946 0.98043 12.7071 0.792893C12.5196 0.605357 12.2652 0.5 12 0.5C11.7348 0.5 11.4804 0.605357 11.2929 0.792893C11.1054 0.98043 11 1.23478 11 1.5V2.5H10.068C8.86532 2.50128 7.70229 2.93023 6.78679 3.71018C5.8713 4.49012 5.26301 5.57022 5.07065 6.75742C4.8783 7.94462 5.11441 9.16154 5.73679 10.1907C6.35917 11.2198 7.32726 11.994 8.468 12.375L11 13.22V20.5H10.068C9.25456 20.4992 8.47466 20.1757 7.89947 19.6005C7.32428 19.0253 7.00079 18.2454 7 17.432C7 17.1668 6.89464 16.9124 6.70711 16.7249C6.51957 16.5374 6.26522 16.432 6 16.432C5.73478 16.432 5.48043 16.5374 5.29289 16.7249C5.10536 16.9124 5 17.1668 5 17.432V17.555C5.03337 18.8773 5.58186 20.1342 6.52856 21.0579C7.47527 21.9817 8.74531 22.4991 10.068 22.5H11V23.5C11 23.7652 11.1054 24.0196 11.2929 24.2071C11.4804 24.3946 11.7348 24.5 12 24.5C12.2652 24.5 12.5196 24.3946 12.7071 24.2071C12.8946 24.0196 13 23.7652 13 23.5V22.5H13.932C15.1347 22.4987 16.2977 22.0698 17.2132 21.2898C18.1287 20.5099 18.737 19.4298 18.9293 18.2426C19.1217 17.0554 18.8856 15.8385 18.2632 14.8093C17.6408 13.7802 16.6727 13.006 15.532 12.625L13 11.78V4.5H13.932ZM14.902 14.521C15.5934 14.7511 16.1804 15.2198 16.5577 15.8432C16.9351 16.4666 17.0782 17.204 16.9615 17.9233C16.8448 18.6426 16.4759 19.2969 15.9208 19.769C15.3657 20.2411 14.6607 20.5003 13.932 20.5H13V13.887L14.902 14.521ZM11 11.113L9.1 10.479C8.40874 10.2489 7.82191 9.78037 7.44453 9.15718C7.06716 8.534 6.92387 7.79685 7.0403 7.07768C7.15674 6.3585 7.5253 5.70422 8.08003 5.23194C8.63476 4.75966 9.33946 4.50021 10.068 4.5H11V11.113Z" fill="black"/>
                          </g>
                          <defs>
                            <clipPath id="clip0_1013_39389">
                              <rect width="24" height="24" fill="white" transform="translate(0 0.5)"/>
                            </clipPath>
                          </defs>
                        </svg>
                        <p className="font-normal text-[#000000] pb-4">
                          {paymentMethodMessage[operation.item.payment]}
                        </p>
                      </div>
                      <Notification
                        message="Recuerda que el seguro y garantias de ioio solo aplican si pagas las tarifas de ioio"
                        type="info"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-4">
                  <button
                    type="button"
                    className="relative flex self-center lg:self-auto w-fit lg:max-w-[400px] mt-8 rounded-full font-semibold text-[#0D16B0]"
                  >
                  Descartar solicitud
                  </button>
                  <button
                    type="submit"
                    disabled={showModalMessage}
                    className="relative h-[40px] self-center lg:self-auto w-full lg:max-w-[400px] px-14 mt-8 rounded-full font-semibold
             bg-[#323BD9] hover:bg-[#0D16B0] text-white"
                  >
                  Guardar cambios
                  </button>
                </div>
              </form>
              {showMapModal && <ModalMap toggleModal={toggleMapModal} selectLocation={selectLocation} location={location} setFormattedAddress={setFormattedAddress} />}
              {!showCustomPriceModal && <CustomPriceModal toggleModal={toggleCustomPriceModal} operation={operation} start={isoDateStart} end={isoDateEnd} />}
            </div>
          </div>
        </main>
      </>
    </>
  );
};

const CustomPriceModal = ({ toggleModal, operation, start, end }) => {
  const [price, setPrice] = useState("");
  const [unitaryPrice, setUnitaryPrice] = useState("");
  const [frame, setFrame] = useState("");

  const time = [
    { value: "DAY", label: "Día" },
    { value: "WEEK", label: "Semana" },
    { value: "MONTH", label: "Mes" },
    { value: "YEAR", label: "Año" }
  ];

  const options = {
    unitary_price: unitaryPrice || null,
    price: price || null,
    frame: frame || null,
    start: start || operation.start || null,
    end: end || operation.end || null,
    mode: operation.item.payment || null
  };

  const onSubmit = () => {

  };

  return (
    <ModalFull toggleModal={toggleModal}>
      <div className="px-3 pt-5 w-full">
        <label className="flex flex-col w-full text-[#666666] text-sm">
            Precio final total
          <input
            className="rounded border-[#BBBBBB] mt-1 w-full placeholder:text-[#BBBBBB]"
            type="number"
            name="price"
            min={0}
            placeholder="Precio"
            value={price}
            onChange={(e) => {
              setUnitaryPrice("");
              setFrame("");
              setPrice(e.target.value || null);
            }}
          />
        </label>
        <label className="flex flex-col w-full text-[#666666] text-sm">
            Precio por periodo de tiempo
          <input
            className="rounded border-[#BBBBBB] mt-1 w-full placeholder:text-[#BBBBBB]"
            type="number"
            name="unitaryPrice"
            min={0}
            placeholder="Precio"
            value={unitaryPrice}
            onEmptied={() => setPrice(55)}
            onChange={(e) => {
              setPrice("");
              setUnitaryPrice(e.target.value || null);
            }}
          />
        </label>
        <label className="flex flex-col w-full text-[#666666] text-sm">
              Unidad de tiempo
          <select
            className="rounded border-[#BBBBBB] mt-1 w-full placeholder:text-[rgb(187,187,187)]"
            onChange={(e) => { setFrame(e.target.value); }}
            value={frame}
            name="frame"
          >
            <option value="" >
                    PREDEFINIDO
            </option>
            {time.map((time, i) => (
              <option key={i} value={time.value}>
                {time.label}
              </option>
            ))}
          </select>
        </label>
        <PriceDetail item={operation.item} options={options} isOwner={true} prev={true}/>
        <div className="flex flex-col lg:flex-row-reverse w-full gap-3">
          <button
            onClick={onSubmit} className="relative h-[40px] self-center lg:self-auto w-full lg:max-w-[400px] px-14 mt-8 rounded-full font-semibold
             bg-[#323BD9] hover:bg-[#0D16B0] text-white">Aplicar nuevo precio</button>
          <button onClick={toggleModal} className="">Cancelar</button>
        </div>
      </div>
    </ModalFull>
  );
};

export default withPageAuthRequired(edit);
