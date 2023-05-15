import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import { memo, useState } from "react";
import { useForm } from "react-hook-form";
import { createItem } from "@/services/items";
import { useCategoriesContext } from "@/context/categories";
import { useLocationContext } from "@/context/location";
import { useUserDataContext } from "@/context/userData";
import { sliceCategory } from "@/utils/sliceCategory";
import { changeArticleType } from "@/utils/changeArticleByType";
import ModalMap from "@/components/ModalMap";
import Notification from "@/components/Notification";
import Camera from "@/components/icons/Camera";
import DefaultIconForm from "@/components/icons/DefaultIconForm";
import Cards from "@/components/icons/Cards";
import ArrowRightDropdown from "@/components/icons/ArrowRightDropdown";
import { withPageAuthRequired } from "@auth0/nextjs-auth0/client";
import { changeToRedeablePluralFrame, convertTimeToSeconds } from "@/utils/transformDate";

const initialState = {
  ownerId: undefined,
  valuation: 0,
  value: undefined,
  price: undefined,
  display: true,
  activity: "ACTIVE",
  currency: "MXN",
  kind: "PHYSICAL",
  automation: "REQUEST",
  fee: "VENDOR",
  payment: "VENDOR",
  transfer: undefined
};

const time = [
  { value: "hour", label: "Hora" },
  { value: "day", label: "Día" },
  { value: "week", label: "Semana" },
  { value: "month", label: "Mes" },
  { value: "year", label: "Año" }
];

const renta = [
  { value: "OUTPLACE", label: "Mano a mano" },
  { value: "DELIVERY", label: "Entrega a domicilio" },
  { value: "ATPLACE", label: "Retiro en el lugar" },
  { value: "", label: "Ninguno" }
];

const Create = () => {
  const [step, setStep] = useState(0);
  const [item, setItem] = useState(initialState);
  const [mainCategory, setMainCategory] = useState(undefined);
  const [operation, setOperation] = useState(undefined);

  const nextStep = () => {
    if (step < 1) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 0) setStep(step - 1);
  };

  const steps = [
    {
      number: 1,
      title: "Elige un típo de artículo",
      subtitle: "Así será ubicado correctamente",
      view: (
        <Step1
          item={item}
          setItem={setItem}
          setMainCategory={setMainCategory}
          mainCategory={mainCategory}
          nextStep={nextStep}
          setOperation={setOperation}
          operation={operation}
          prevStep={prevStep}
        />
      )
    },
    {
      number: 2,
      title: "Información general",
      subtitle: "Llena los siguientes campos",
      view: (
        <Step2
          item={item}
          setItem={setItem}
          operation={operation}
          mainCategory={mainCategory}
          prevStep={prevStep}
        />
      )
    }
  ];

  return (
    <>
      <Head>
        <title>ioio | Renta TODO lo que quieras</title>
      </Head>
      <>
        <main className="bg-[#FBFBFB] py-16">
          <div className="xl:container px-6 mx-auto custom-scrollbar">
            <div className="flex flex-col justify-around">
              {steps[step].view}
            </div>
          </div>
        </main>
      </>
    </>
  );
};

const Step1 = memo(({ item, setItem, setOperation, operation, setMainCategory, nextStep, mainCategory }) => {
  const titles = [
    { label: "Producto o ítem", value: "Article", indexable_filter: "Items", image: "/coche.png" },
    { label: "Servicio o Talento", value: "Service", indexable_filter: "Services and Talents", image: "/coche.png" },
    { label: "Bienes Raíces", value: "Real_Estate", indexable_filter: "Real Estate", image: "/coche.png" }
  ];

  const handleOnOperationClick = (op) => {
    setOperation(op);
  };

  const handleOnCategoryClick = (type, indexable_filter) => {
    const valuesByTypes = changeArticleType(type);
    setItem({ ...item, ...valuesByTypes });
    setMainCategory(indexable_filter);
  };

  const clickOnNext = () => {
    if (operation) {
      nextStep();
    }
  };

  const [isLoading, setLoading] = useState(true);

  return (
    <div className="flex flex-col">
      <h1 className="text-2xl lg:text-[28px] font-bold">¿Que quieres publicar?</h1>
      <div className="flex flex-col gap-6 mt-6">
        <button
          className={`flex items-center justify-between lg:max-w-[400px] shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-lg p-4 lg:p-6 ${operation === "rent" ? "bg-[#EBF6FF]" : "bg-white"}`}
          onClick={() => handleOnOperationClick("rent")}
        >
          <span className="text-lg lg:text-2xl font-semibold text-black">Renta</span>
          <ArrowRightDropdown />
        </button>
        <button
          className={`flex items-center justify-between lg:max-w-[400px] shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-lg p-4 lg:p-6 ${operation === "vent" ? "bg-[#EBF6FF]" : "bg-white"}`}
          onClick={() => handleOnOperationClick("vent")}
        >
          <span className="text-lg lg:text-2xl font-semibold text-black">Venta</span>
          <ArrowRightDropdown />
        </button>
      </div>
      <h1 className="mt-10 text-2xl lg:text-[28px] font-bold">Selecciona un tipo de item</h1>
      <div className="flex flex-row gap-7 mt-6">
        {titles.map((title, index) => {
          return (
            <button key={index} onClick={() => handleOnCategoryClick(title.value, title.indexable_filter)} className="w-[80px] lg:w-[140px] flex flex-col justify-between items-center">
              <div className={`w-[80px] lg:w-[140px] h-[80px] lg:h-[140px] shadow-[0px_0px_4px_0px_rgba(0,0,0,25%)] flex items-center justify-center rounded-full overflow-hidden ${mainCategory === title.indexable_filter ? "bg-[#EBF6FF]" : "bg-white"}`}>
                <Image
                  className={`${
                    isLoading ? "grayscale blur-xl scale-110" : "grayscale-0 blur-0 scale-100"
                  } object-cover w-[42px] h-[42px] lg:w-[73px] lg:h-[73px]`}
                  src={title.image}
                  alt={title.label}
                  width={73}
                  height={73}
                  onLoadingComplete={() => setLoading(false)}
                />
              </div>
              <span className="line-clamp-2 mt-2 text-center text-[#111111] text-xs lg:text-sm">
                {title.label}
              </span>
            </button>
          );
        })}
      </div>
      <div className="flex flex-col items-center gap-4 mt-12">
        <button
          onClick={clickOnNext}
          className="relative h-[40px] px-14 w-full rounded-full lg:max-w-[400px] font-semibold bg-[#323BD9] hover:bg-[#0D16B0] text-white"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
});

const Step2 = memo(({ item, setItem, operation, mainCategory, prevStep }) => {
  const [showModalMap, setShowModalMap] = useState(false);
  const [formattedAddress, setFormattedAddress] = useState(undefined);
  const [point, setPoint] = useState(null);
  const [paymentSelected, setPaymentSelected] = useState("appPayment");
  const [redeableFrame, setRedeableFrame] = useState(undefined);

  const router = useRouter();

  const { location } = useLocationContext();
  const { categories } = useCategoriesContext();
  const { userData, accessToken } = useUserDataContext();

  const selectLocation = ({ lat, lng }) => setPoint(`SRID=4326;POINT (${lng} ${lat})`);

  const toggleModalMap = () => setShowModalMap(!showModalMap);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setItem({ ...item, image: reader.result });
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const handleOnFormSubmit = (data) => {
    const file = document.getElementById("image").files[0];
    const formData = new FormData();

    if (file) {
      formData.append("image", file, file.name);
    }

    formData.append("data", JSON.stringify({
      ...item,
      ...data,
      ownerId: userData.id,
      point,
      maxTime: convertTimeToSeconds(data.maxtime, redeableFrame)
    }));

    createItem(formData, accessToken)
      .then(router.push("/my-profile"))
      .catch(() => {});
  };

  const operationName = operation === "vent" ? "venta" : "renta";

  return (
    <>
      <form
        id="itemInformation"
        className="flex flex-col"
        onSubmit={handleSubmit(handleOnFormSubmit)}
      >
        <div className="flex flex-col">
          <div className={`bg-[#F1F1F1] overflow-hidden aspect-square flex items-center justify-center md:max-w-[240px] md:max-h-[240px] ${!item.image ? "border border-dashed border-[#666666]" : ""}`}>
            {item.image
              ? (
                <Image
                  priority
                  src={item.image}
                  alt="imagen de item"
                  width={240}
                  height={240}
                  className="object-cover aspect-square"
                />
              )
              : (
                <svg
                  width="50"
                  height="40"
                  viewBox="0 0 50 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M48.2143 0H1.78571C0.797991 0 0 0.797991 0 1.78571V37.5C0 38.4877 0.797991 39.2857 1.78571 39.2857H48.2143C49.202 39.2857 50 38.4877 50 37.5V1.78571C50 0.797991 49.202 0 48.2143 0ZM45.9821 35.2679H4.01786V33.0413L11.7467 23.8728L20.1228 33.8058L33.1529 18.3594L45.9821 33.5714V35.2679ZM45.9821 28.0246L33.4933 13.2143C33.3147 13.0022 32.9911 13.0022 32.8125 13.2143L20.1228 28.2589L12.0871 18.7333C11.9085 18.5212 11.5848 18.5212 11.4062 18.7333L4.01786 27.4944V4.01786H45.9821V28.0246ZM13.3929 16.5179C14.0377 16.5179 14.6763 16.3908 15.2721 16.1441C15.8679 15.8973 16.4093 15.5355 16.8653 15.0795C17.3213 14.6235 17.683 14.0822 17.9298 13.4864C18.1766 12.8906 18.3036 12.252 18.3036 11.6071C18.3036 10.9623 18.1766 10.3237 17.9298 9.72789C17.683 9.1321 17.3213 8.59075 16.8653 8.13474C16.4093 7.67874 15.8679 7.31702 15.2721 7.07024C14.6763 6.82345 14.0377 6.69643 13.3929 6.69643C12.0905 6.69643 10.8414 7.21381 9.92046 8.13474C8.99952 9.05568 8.48214 10.3047 8.48214 11.6071C8.48214 12.9095 8.99952 14.1586 9.92046 15.0795C10.8414 16.0005 12.0905 16.5179 13.3929 16.5179ZM13.3929 10.0446C14.2578 10.0446 14.9554 10.7422 14.9554 11.6071C14.9554 12.4721 14.2578 13.1696 13.3929 13.1696C12.5279 13.1696 11.8304 12.4721 11.8304 11.6071C11.8304 10.7422 12.5279 10.0446 13.3929 10.0446Z"
                    fill="#BBBBBB"
                  />
                </svg>
              )}
          </div>
          {errors.image && (
            <Notification
              className="mt-0 pl-0"
              type="error"
              message={errors.image.message}
              transparent={true}
            />
          )}
          <label htmlFor="image" onClick={() => setItem({ ...item, image: null })} >
            <input
              type="file"
              id="image"
              accept=".jpg"
              multiple={false}
              {...register("image", {
                required: {
                  value: true,
                  message: "Es necesario colocar una imagen."
                },
                onChange: (e) => handleFileChange(e)
              })}
              className="hidden"
            />
            <div className="flex cursor-pointer items-center gap-2 mt-4 text-[#323BD9] hover:text-[#0D16B0]">
              <Camera />
              <span className="font-semibold">Subir foto</span>
            </div>
          </label>
        </div>

        <div className="flex flex-row items-center gap-2 mt-8 mb-4">
          <DefaultIconForm />
          <span className="font-bold text-lg text-black">Información general</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:gap-12 mt-3">
          <label className="flex flex-col w-full lg:w-1/3 text-[#666666] text-sm">
          Nombre de {mainCategory}
            <input
              className={`rounded border-[#BBBBBB] mt-1 w-full placeholder:text-[#BBBBBB] ${
                errors.name ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
              }`}
              name="name"
              type="text"
              placeholder="Ingresa nombre del item"
              {...register("name", {
                required: true
              })}
            />
          </label>
          <label className="flex flex-col w-full lg:w-1/3 text-[#666666] text-sm">
          Marca
            <input
              className={`rounded border-[#BBBBBB] mt-1 w-full placeholder:text-[#BBBBBB] ${
                errors.brand ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
              }`}
              name="brand"
              type="text"
              placeholder="Ingresa marca"
              {...register("brand", {
                required: true
              })}
            />
          </label>
        </div>

        <div className="flex flex-col lg:flex-row lg:gap-12 mt-3">
          <label className="flex flex-col w-full lg:w-1/3 text-[#666666] text-sm">
          Categoría
            <select
              className={`rounded border-[#BBBBBB] mt-1 w-full placeholder:text-[#BBBBBB] ${
                errors.category_id
                  ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]"
                  : ""
              }`}
              name="category_id"
              {...register("category_id", {
                required: true
              })}
            >
              <option disabled selected value="">
              Selecciona una categoria
              </option>
              {categories &&
              categories.map((cat, i) => {
                const subCategory = sliceCategory(cat.indexable_filter);
                if (subCategory[0] === mainCategory && subCategory[1]) {
                  return (
                    <option key={i} value={cat.id}>
                      {cat.name}
                    </option>
                  );
                }
                return null;
              })}
            </select>
          </label>
          <label className="flex flex-col w-full lg:w-1/3 text-[#666666] text-sm">
          Ubicación
            <input
              className={`rounded border-[#BBBBBB] mt-1 w-full placeholder:text-[#BBBBBB] ${
                errors.location ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
              }`}
              type="text"
              name="location"
              value={formattedAddress}
              onFocus={toggleModalMap}
              placeholder="Ubicación"
              {...register("location", {
                required: true
              })}
            />
          </label>
        </div>

        <div className="mt-3">
          <label className="flex flex-col lg:w-[calc(66.666667%_+_3rem)] text-[#666666] text-sm">
          Palabras clave
            <input
              className={`rounded border-[#BBBBBB] mt-1 w-full placeholder:text-[#BBBBBB] ${
                errors.keywords2 ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
              }`}
              name="keywords2"
              type="text"
              placeholder="Ingresa palabras clave separadas por comas"
              {...register("keywords2", {
                required: false
              })}
            />
          </label>
        </div>

        <div className="flex flex-row items-center gap-2 mt-8 mb-4">
          <DefaultIconForm />
          <span className="font-bold text-lg text-black">Descripción</span>
        </div>

        <div className="mt-3">
          <label className="flex flex-col w-full lg:w-[calc(66.666667%_+_3rem)] text-[#666666] text-sm">
          Descripción del artículo y su condición actual
            <textarea
              className={`rounded mt-1 min-h-[130px] max-h-[200px] border-[#BBBBBB] w-full placeholder:text-[#BBBBBB] ${
                errors.description
                  ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]"
                  : ""
              }`}
              name="description"
              placeholder="Agrega una breve descripción sobre tu artículo"
              maxLength={1500}
              {...register("description", {
                required: true
              })}
            />
          </label>
        </div>

        <div className="flex flex-row items-center gap-2 mt-8 mb-4">
          <DefaultIconForm />
          <span className="font-bold text-lg text-black">Seguro</span>
        </div>

        <div className="mt-3">
          <div className="bg-white lg:max-w-[600px] p-5 rounded-xl shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)]">
            <p className="text-base lg:text-lg leading-snug">
              Los items de esta categoría serán asegurados, se requiere verificación de identidad.
            </p>
          </div>
        </div>

        <div className="flex flex-row items-center gap-2 mt-8 mb-4">
          <DefaultIconForm />
          <span className="font-bold text-lg text-black">Ganancias</span>
        </div>

        <ul className="flex flex-col w-full lg:w-1/3">
          <li className="flex text-black flex-row justify-between border-b-[0.5px] px-4 py-3">
            <span className="text-sm">Precio al publico</span>
            <span className="font-bold text-sm">$10.00 / día</span>
          </li>
          <li className="flex text-black flex-row justify-between border-b-[0.5px] px-4 py-3">
            <span className="text-sm">Comisiones</span>
            <span className="font-bold text-sm">$2.50 / día</span>
          </li>
          <li className="flex text-black flex-row justify-between border-b-[0.5px] px-4 py-3 bg-[#EBF6FF]">
            <span className="text-sm">Tu ganancia</span>
            <span className="font-bold text-sm">$7.50 / día</span>
          </li>
        </ul>

        <div className="flex flex-row items-center gap-2 mt-8 mb-4">
          <DefaultIconForm />
          <span className="font-bold text-lg text-black">Valor  y precio</span>
        </div>

        <div className="flex flex-col items-center lg:flex-row lg:gap-12 mt-3">

          <label className="flex flex-col w-full lg:w-1/3 text-[#666666] text-sm">
            Valor total de {operationName} {operation === "rent" ? "en un periodo de tiempo" : ""}
            <input
              className={`rounded border-[#BBBBBB] mt-1 w-full placeholder:text-[#BBBBBB] ${
                errors.price ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
              }`}
              type="number"
              name="price"
              min={0}
              placeholder="Precio"
              {...register("price", {
                required: true
              })}
            />
          </label>

          {operation === "rent" && (
            <label className="flex flex-col w-full lg:w-1/3 text-[#666666] text-sm">
              Unidad de tiempo
              <select
                className={`rounded border-[#BBBBBB] mt-1 w-full placeholder:text-[#BBBBBB] ${
                  errors.frame ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
                }`}
                defaultValue=""
                name="frame"
                {...register("frame", {
                  onChange: (e) => { setRedeableFrame(e.target.value); },
                  required: true
                })}
              >
                <option value="" disabled >
                    selecciona una opción
                </option>
                {time.map((time, i) => (
                  <option key={i} value={time.value}>
                    {time.label}
                  </option>
                ))}
              </select>
            </label>
          )}

          <label className="flex flex-col w-full lg:w-1/3 text-[#666666] text-sm">
            Moneda
            <select
              className={`rounded border-[#BBBBBB] mt-1 w-full placeholder:text-[#BBBBBB] ${
                errors.currency ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
              }`}
              name="currency"
              {...register("currency", {
                required: true
              })}
            >
              <option selected>MXN</option>
            </select>
          </label>
        </div>

        <div className="flex flex-row items-center gap-2 mt-8 mb-4">
          <DefaultIconForm />
          <span className="font-bold text-lg text-black">Métodos de pago</span>
        </div>

        <div className="flex flex-col items-center lg:flex-row gap-4 lg:gap-8 mt-3">
          <button
            type="button"
            className={`flex flex-col items-center justify-center gap-1 rounded-xl shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] py-6 lg:max-w-[300px] w-full ${paymentSelected === "appPayment" ? "bg-[#EBF6FF] font-semibold" : "bg-white"}`}
            onClick={() => setPaymentSelected("appPayment")}
          >
            <Cards />
            <span className="text-lg">Pagar en la app</span>
          </button>
          <button
            type="button"
            className={`flex flex-col items-center justify-center gap-1 rounded-xl shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] py-6 lg:max-w-[300px] w-full ${paymentSelected === "externalPayment" ? "bg-[#EBF6FF] font-semibold" : "bg-white"}`}
            onClick={() => setPaymentSelected("externalPayment")}
          >
            <Cards />
            <span className="text-lg">Pago externo</span>
          </button>
        </div>

        <div className="flex flex-row items-center gap-2 mt-8 mb-4">
          <DefaultIconForm />
          <span className="font-bold text-lg text-black">Opciones de pago</span>
        </div>
        {paymentSelected === "externalPayment" &&
          <div className="flex flex-col lg:flex-row lg:gap-12 mt-3">
            <label className="flex flex-col w-full lg:w-1/3 text-[#666666] text-sm">
          Cuenta de referencia para recibir pago
              <input
                className={`rounded border-[#BBBBBB] mt-1 w-full placeholder:text-[#BBBBBB] ${
                  errors.accounts ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
                }`}
                name="accounts"
                type="text"
                placeholder="99999999999"
                {...register("accounts", {
                  required: false
                })}
              />
            </label>
            <label className="flex flex-col w-full lg:w-1/3 text-[#666666] text-sm">
            Descripcion para que tus clientes realicen el pago
              <input
                className={`rounded border-[#BBBBBB] mt-1 w-full placeholder:text-[#BBBBBB] ${
                  errors.payment_info
                    ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]"
                    : ""
                }`}
                type="text"
                name="payment_info"
                placeholder="Descripcion para que tus clientes realicen el pago"
                {...register("payment_info", {
                  required: false
                })}
              />
            </label>
          </div>
        }

        {operation === "rent" && (
          <label className="flex flex-col w-full lg:w-1/3 text-[#666666] text-sm">
            Tiempo maximo de renta
            <div className="flex items-center gap-2">
              <input
                className={`rounded border-[#BBBBBB] mt-1 w-full placeholder:text-[#BBBBBB] ${
                  errors.maxtime ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
                }`}
                type="number"
                name="maxtime"
                placeholder="111"
                min={0}
                {...register("maxtime", {
                  required: false
                })}
              />
              <span className="text-sm">{changeToRedeablePluralFrame(redeableFrame)}</span>
            </div>
          </label>
        )}
        {mainCategory !== "Real Estate" && (<>
          <div className="flex flex-row items-center gap-2 mt-8 mb-4">
            <DefaultIconForm />
            <span className="font-bold text-lg text-black">Metodo de entrega</span>
          </div>

          <label className="flex flex-col w-full lg:w-1/3 text-[#666666] text-sm">
            Forma de entrega
            <select
              className={`rounded border-[#BBBBBB] mt-1 w-full placeholder:text-[#BBBBBB] ${
                errors.transfer
                  ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]"
                  : ""
              }`}
              name="transfer"
              {...register("transfer", {
                required: true
              })}
            >
              {renta.map((r, i) => (
                <option key={i} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </label>
        </>
        )}

        <div className="flex items-center flex-col gap-4 mt-8">
          <button
            className="font-semibold text-sm text-[#323BD9] hover:text-[#0D16B0]"
            onClick={prevStep}
          >
            Atrás
          </button>
          <button
            type="submit"
            className="h-[40px] px-8 lg:max-w-[400px] w-full rounded-full font-semibold bg-[#323BD9] hover:bg-[#0D16B0] text-white"
          >
            Guardar y publicar
          </button>
        </div>
      </form>
      {showModalMap && (
        <ModalMap
          toggleModal={toggleModalMap}
          selectLocation={selectLocation}
          location={location}
          setFormattedAddress={setFormattedAddress}
        />
      )}
    </>
  );
});

export default withPageAuthRequired(Create);
