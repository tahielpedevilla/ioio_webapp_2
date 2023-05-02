import ModalMap from "@/components/ModalMap";
import UpdatePhoto from "@/components/icons/UpdatePhoto";
import { useCategoriesContext } from "@/context/categories";
import { useLocationContext } from "@/context/location";
import { changeArticleType } from "@/utils/changeArticleByType";
import Image from "next/image";
import { useRouter } from "next/router";
import { useState } from "react";
import { useForm } from "react-hook-form";

const initialState = {
  ownerId: "",
  valuation: "0f",
  value: undefined,
  price: undefined,
  display: false,
  currency: "MXN",
  kind: "PHYSICAL",
  automation: "REQUEST",
  fee: "VENDOR",
  payment: "VENDOR",
  transfer: null
};

const time = [
  { value: "day", label: "Día" },
  { value: "week", label: "Semana" },
  { value: "month", label: "Mes" },
  { value: "year", label: "Año" }
];

const renta = [
  { value: "", label: "Mano a mano" },
  { value: "", label: "Entrega a domicilio" },
  { value: "", label: "Locación a convenir" },
  { value: "", label: "Pick up" }
];

const Create = () => {
  const [step, setStep] = useState(2);
  const [item, setItem] = useState(initialState);
  const [operation, setOperation] = useState(undefined);

  const steps = [
    {
      number: 1,
      title: "Elige un típo de artículo",
      subtitle: "Así será ubicado correctamente",
      view: <Step1 item={item} setItem={setItem} />
    },
    {
      number: 2,
      title: "Elige un tipo de operacion",
      subtitle: "Así será ubicado correctamente",
      view: <Step2 setOperation={setOperation} />
    },
    {
      number: 3,
      title: "Información general",
      subtitle: "Llena los siguientes campos",
      view: <Step3 item={item} setItem={setItem} operation={operation} />
    }
  ];

  return (
    <div className="min-h-screen">
      <div className="min-h-screen flex flex-col justify-around">
        {steps[step].view}
        <div className="">
          <button
            className=""
            onClick={() => { setStep(step - 1); }}

          >
                Atrás
          </button>
          {step === 5
            ? (
              <button
                className=""
              >
                Guardar y continuar
              </button>
            )
            : (
              <button
                className=""
                onClick={() => { setStep(step + 1); }}
              >
                Siguiente
              </button>
            )}
        </div>
      </div>
    </div>
  );
};

const Step1 = ({ item, setItem }) => {
  const titles = [
    { label: "Producto o ítem", value: "Article" },
    { label: "Servicio o Talento", value: "Service" },
    { label: "Bienes Raíces", value: "Real_Estate" },
    { label: "Licencia y Derechos", value: "Rights" }
  ];

  const handleOnClick = (type) => {
    const valuesByTypes = changeArticleType(type);
    setItem({ ...item, ...valuesByTypes });
  };

  return (
    <div>
      {titles.map((title, index) => {
        return (
          <button
            key={index}
            onClick={() => handleOnClick(title.value)}
          >
            {title.label}
          </button>
        );
      })}
    </div>
  );
};

const Step2 = ({ setOperation }) => {
  const handleOnClick = (op) => {
    setOperation(op);
  };

  return (
    <div className="flex flex-col gap-3">
      <button
        onClick={() => handleOnClick("rent")}
      >
            Renta
      </button>
      <button
        onClick={() => handleOnClick("vent")}
      >
            Venta
      </button>
    </div>
  );
};

const Step3 = ({ item, setItem, operation }) => {
  const [showModalMap, setShowModalMap] = useState(false);
  const [formattedAddress, setFormattedAddress] = useState(undefined);

  const router = useRouter();

  const { location } = useLocationContext();
  const { categories } = useCategoriesContext();

  const selectLocation = ({ lat, lang }) => { };

  const toggleModalMap = () => setShowModalMap(!showModalMap);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue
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

    const { first_name, last_name, birthday, pronoun, location } = data;

    // updateProfileData({
    //   body: {
    //     first_name,
    //     last_name
    //   },
    //   accessToken
    // });

    formData.append("data", data);

    router.push("/my-profile");
  };

  const operationName = operation === "vent" ? "venta" : "renta";

  return (
    <>
      <form id="itemInformation" className="flex flex-col gap-4" onSubmit={handleSubmit(handleOnFormSubmit)}>
        <div className="cursor-pointer bg-[#EEEEEE] overflow-hidden aspect-square flex items-center justify-center">
          {item.image
            ? <div>
              <Image
                priority
                src={item.image}
                alt="Foto de item"
                width={520}
                height={520}
                className="object-cover aspect-square"
              />
            </div>
            : <div className="p-4 lg:p-7 text-[#666666]">
              <svg
                className="w-[18px] h-[18px] lg:w-[36px] lg:h-[36px]"
                width="38"
                height="40"
                viewBox="0 0 38 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M20.6067 0.71875H17.3924C17.1067 0.71875 16.9639 0.861607 16.9639 1.14732V17.9687H1.00084C0.715123 17.9687 0.572266 18.1116 0.572266 18.3973V21.6116C0.572266 21.8973 0.715123 22.0402 1.00084 22.0402H16.9639V38.8616C16.9639 39.1473 17.1067 39.2902 17.3924 39.2902H20.6067C20.8924 39.2902 21.0353 39.1473 21.0353 38.8616V22.0402H37.0008C37.2866 22.0402 37.4294 21.8973 37.4294 21.6116V18.3973C37.4294 18.1116 37.2866 17.9687 37.0008 17.9687H21.0353V1.14732C21.0353 0.861607 20.8924 0.71875 20.6067 0.71875Z"
                  fill="currentColor"
                />
              </svg>
            </div>}
        </div>
        <label htmlFor="image">
          <input type="file" id="image" accept=".jpg" multiple={false} {...register("image", {
            required: {
              value: !item.image,
              message: "Es necesario colocar una foto de perfil."
            },
            onChange: (e) => handleFileChange(e)
          })} className="hidden"/>
          <button type="none">Subir foto</button>
        </label>
        <div className="">
          <span className="font-bold text-lg">Información general</span>
        </div>
        <label className="flex flex-col w-full">Nombre de el item
          <input
            name="name"
            type="text"
            placeholder="Ingresa nombre del item"
          />
        </label>
        <label className="flex flex-col w-full">Marca
          <input className="" type="text" placeholder="Ingresa marca" />
        </label>
        <label className="flex flex-col w-full">Categoría
          <select name="" id="">
            <option disabled selected value="">Selecciona una categoria</option>
            {categories && categories.map((cat, i) => <option key={i} value="">{cat.name}</option>)}
          </select>
        </label>
        <label className="flex flex-col w-full">Palabras clave
          <input
            className=""
            type="text"
            placeholder="Ingresa palabras clave separadas por comas"
          /></label>
        <label className="flex flex-col w-full">
          Ubicación
          <input type="text" value={formattedAddress} onClick={toggleModalMap} placeholder="Ubicación"/>
        </label>
        <label className="flex flex-col w-full">Descripción
          <textarea
            className=""
            placeholder="Agrega una breve descripción sobre tu artículo"
            maxLength={100}
          />
        </label>
        <div className="">
          <span className="font-bold text-lg">Precio de{operationName}</span>
        </div>
        <label className="flex flex-col w-full">Precio de {operationName} {operation === "rent" ? "en un periodo de tiempo" : ""}
          <span className="">$</span>
          <input
            className=""
            type="number"
            placeholder="Precio"
          /></label>
        {operation === "rent" && <label className="flex flex-col w-full">Unidad de tiempo
          <select name="" id="">
            {time.map((time, i) => <option key={i} value={time.value}>{time.label}</option>)}
          </select>
        </label>}
        <label className="flex flex-col w-full">Moneda
          <select name="" id="">
            <option >MXN</option>
          </select>
        </label>
        <div className="">
          <span className="font-bold text-lg">Ganancia</span>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex">
            <span className="">Precio al publico</span>
            <span className="">$10.00 / día</span>
          </div>
          <div className="flex">
            <span className="">Comisiones</span>
            <span className="">-$2.5.00 / día</span>
          </div>
          <div className="flex">
            <span className="">Tu ganancia</span>
            <span className="">$7.5.00 / día</span>
          </div>
        </div>
        <div className="">
          <span className="font-bold text-lg">Seguro</span>
        </div>
        <div className="">
          <span className="font-bold text-lg">Opciones de pago</span>
        </div>
        <label className="flex flex-col w-full">Cuenta de referencia para recibir pago
          <input
            className=""
            type="text"
            placeholder="99999999999"
          /></label>
        <label className="flex flex-col w-full">descripcion o instrucciones para que tus clientes realicen el pago
          <input
            className=""
            type="text"
            placeholder="descripcion o instrucciones para que tus clientes realicen el pagos"
          /></label>
        <div className="">
          <span className="font-bold text-lg">Condiciones</span>
        </div>
        <label className="flex flex-col w-full">Forma de entrega
          <select name="" id="">
            {renta.map((r, i) => <option key={i} value={r.value}>{r.label}</option>)}
          </select>
        </label>
        {operation === "rent" && <label className="flex flex-col w-full">Tiempo maximo de renta
          <input type="number" />
        </label>}
        {operation === "rent" && <label className="flex flex-col w-full">unidad de tiempo renta
          <select name="" id="">
            {time.map((time, i) => <option key={i} value={time.value}>{time.label}</option>)}
          </select>
        </label>}
      </form>
      {showModalMap && <ModalMap toggleModal={toggleModalMap} selectLocation={selectLocation} location={location} setFormattedAddress={setFormattedAddress}/>}
    </>);
};

export default Create;
