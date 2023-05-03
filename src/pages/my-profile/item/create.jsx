import ModalMap from "@/components/ModalMap";
import Notification from "@/components/Notification";
import { useCategoriesContext } from "@/context/categories";
import { useLocationContext } from "@/context/location";
import { useUserDataContext } from "@/context/userData";
import { createItem } from "@/services/items";
import { changeArticleType } from "@/utils/changeArticleByType";
import { sliceCategory } from "@/utils/sliceCategory";
import Image from "next/image";
import { useRouter } from "next/router";
import { useState } from "react";
import { useForm } from "react-hook-form";

const initialState = {
  ownerId: undefined,
  valuation: "0f",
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
  const [step, setStep] = useState(2);
  const [item, setItem] = useState(initialState);
  const [mainCategory, setMainCategory] = useState(undefined);
  const [operation, setOperation] = useState(undefined);

  const nextStep = () => {
    if (step < 2)setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 0)setStep(step - 1);
  };

  const steps = [
    {
      number: 1,
      title: "Elige un típo de artículo",
      subtitle: "Así será ubicado correctamente",
      view: <Step1 item={item} setItem={setItem} setMainCategory={setMainCategory} nextStep={nextStep}/>
    },
    {
      number: 2,
      title: "Elige un tipo de operacion",
      subtitle: "Así será ubicado correctamente",
      view: <Step2 setOperation={setOperation} prevStep={prevStep} nextStep={nextStep} />
    },
    {
      number: 3,
      title: "Información general",
      subtitle: "Llena los siguientes campos",
      view: <Step3 item={item} setItem={setItem} operation={operation} mainCategory={mainCategory} prevStep={prevStep} />
    }
  ];

  return (
    <div className="min-h-screen">
      <div className="min-h-screen flex flex-col justify-around">
        {steps[step].view}
      </div>
    </div>
  );
};

const Step1 = ({ item, setItem, setMainCategory, nextStep }) => {
  const titles = [
    { label: "Producto o ítem", value: "Article", indexable_filter: "Items" },
    { label: "Servicio o Talento", value: "Service", indexable_filter: "Services and Talents" },
    { label: "Bienes Raíces", value: "Real_Estate", indexable_filter: "Real Estate" }
  ];

  const handleOnClick = (type, indexable_filter) => {
    const valuesByTypes = changeArticleType(type);
    setMainCategory(indexable_filter);
    setItem({ ...item, ...valuesByTypes });
    nextStep();
  };

  return (
    <div className="">
      <div className="flex flex-col gap-3">
        {titles.map((title, index) => {
          return (
            <button
              key={index}
              onClick={() => handleOnClick(title.value, title.indexable_filter)}
            >
              {title.label}
            </button>
          );
        })}
      </div>
      <button

        onClick={nextStep}
      >
                Siguiente
      </button>
    </div>
  );
};

const Step2 = ({ setOperation, nextStep, prevStep }) => {
  const handleOnClick = (op) => {
    setOperation(op);
    nextStep();
  };

  return (
    <div className="">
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
      <button

        onClick={prevStep}

      >
                Atrás
      </button>
      <button

        onClick={nextStep}
      >
                Siguiente
      </button>
    </div>
  );
};

const Step3 = ({ item, setItem, operation, mainCategory, prevStep }) => {
  const [showModalMap, setShowModalMap] = useState(false);
  const [formattedAddress, setFormattedAddress] = useState(undefined);
  const [point, setPoint] = useState(null);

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

    formData.append("data", { ...item, ...data, userId: userData.id });

    console.log({
      ...item,
      ...data,
      ownerId: userData.id,
      point
    });
    createItem(formData, accessToken)
      .then(response => response.json())
      .then(json => console.log(json))
      .catch(() => {});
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
        {errors.image && <Notification type="error" message={errors.image.message} transparent={true}/>}
        <label htmlFor="image">
          <input type="file" id="image" accept=".jpg" multiple={false} {...register("image", {
            required: {
              value: true,
              message: "Es necesario colocar una imagen."
            },
            onChange: (e) => handleFileChange(e)
          })} className="hidden"/>
          <div>Subir foto</div>
        </label>
        <div >
          <span className="font-bold text-lg">Información general</span>
        </div>
        <label className="flex flex-col w-full">Nombre de {mainCategory}
          <input className={`rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB] ${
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
        <label className="flex flex-col w-full">Marca
          <input className={`rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB] ${
            errors.brand ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
          }`}
          name="brand" type="text" placeholder="Ingresa marca" {...register("brand", {
            required: true
          })} />
        </label>
        <label className="flex flex-col w-full">Categoría
          <select
            className={`rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB] ${
              errors.category_id ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
            }`}
            name="category_id"
            {...register("category_id", {
              required: true
            })}>
            <option disabled selected value="">Selecciona una categoria</option>
            {categories && categories.map((cat, i) => {
              const subCategory = sliceCategory(cat.indexable_filter);
              if (subCategory[0] === mainCategory && subCategory[1]) {
                return (
                  <option key={i} value={cat.id}>{cat.name}</option>
                );
              }
              return null;
            })}
          </select>
        </label>
        <label className="flex flex-col w-full">Palabras clave
          <input className={`rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB] ${
            errors.keywords2 ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
          }`}
          name="keywords2"
          type="text"
          placeholder="Ingresa palabras clave separadas por comas"
          {...register("keywords2", {
            required: false
          })}
          /></label>
        <label className="flex flex-col w-full">
          Ubicación
          <input className={`rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB] ${
            errors.location ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
          }`}

          type="text"
          name="location"
          value={formattedAddress}
          onFocus={toggleModalMap}
          placeholder="Ubicación"
          {...register("location", {
            required: true
          })}/>
        </label>
        <label className="flex flex-col w-full">Descripción
          <textarea
            className={`rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB] ${
              errors.description ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
            }`}
            name="description"
            placeholder="Agrega una breve descripción sobre tu artículo"
            maxLength={100}
            {...register("description", {
              required: true
            })}
          />
        </label>
        <div >
          <span className="font-bold text-lg">Precio de {operationName}</span>
        </div>
        <label className="flex flex-col w-full">Precio de {operationName} {operation === "rent" ? "en un periodo de tiempo" : ""}
          <input
            className={`rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB] ${
              errors.price ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
            }`}
            type="number"
            name="price"
            placeholder="Precio"
            {...register("price", {
              required: true
            })}
          /></label>
        {operation === "rent" && <label className="flex flex-col w-full">Unidad de tiempo
          <select
            className={`rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB] ${
              errors.frame ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
            }`}
            name="frame"
            {...register("frame", {
              required: true
            })}>
            {time.map((time, i) => <option key={i} value={time.value}>{time.label}</option>)}
          </select>
        </label>}
        <label className="flex flex-col w-full">Moneda
          <select
            className={`rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB] ${
              errors.currency ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
            }`}
            name="currency"
            {...register("currency", {
              required: true
            })}>
            <option selected >MXN</option>
          </select>
        </label>
        <div >
          <span className="font-bold text-lg">Ganancia</span>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex">
            <span >Precio al publico</span>
            <span >$10.00 / día</span>
          </div>
          <div className="flex">
            <span >Comisiones</span>
            <span >-$2.5.00 / día</span>
          </div>
          <div className="flex">
            <span >Tu ganancia</span>
            <span >$7.5.00 / día</span>
          </div>
        </div>
        <div >
          <span className="font-bold text-lg">Seguro</span>
        </div>
        <div >
          <span className="font-bold text-lg">Opciones de pago</span>
        </div>
        <label className="flex flex-col w-full">Cuenta de referencia para recibir pago
          <input
            className={`rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB] ${
              errors.accounts ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
            }`}
            name="accounts"
            type="text"
            placeholder="99999999999"
            {...register("accounts", {
              required: false
            })}
          /></label>
        <label className="flex flex-col w-full">descripcion o instrucciones para que tus clientes realicen el pago
          <input
            className={`rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB] ${
              errors.payment_info ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
            }`}
            type="text"
            name="payment_info"
            placeholder="descripcion o instrucciones para que tus clientes realicen el pagos"
            {...register("payment_info", {
              required: false
            })}
          /></label>
        <div >
          <span className="font-bold text-lg">Condiciones</span>
        </div>
        {mainCategory !== "Real Estate" &&
        <label className="flex flex-col w-full">
          Forma de entrega
          <select
            className={`rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB] ${
              errors.transfer ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
            }`}
            name="transfer"
            {...register("transfer", {
              required: true
            })}>
            {renta.map((r, i) => <option key={i} value={r.value}>{r.label}</option>)}
          </select>
        </label>}
        {operation === "rent" && <label className="flex flex-col w-full">Tiempo maximo de renta
          <input className={`rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB] ${
            errors.maxtime ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
          }`}
          type="number"
          name="maxtime"
          {...register("maxtime", {
            required: false
          })} />
        </label>}

        <button
          type="submit"
          className="relative h-[40px] px-14 rounded-full font-semibold bg-[#323BD9] hover:bg-[#0D16B0] text-white"
        >
              Guardar y publicar
        </button>
      </form>
      <button

        onClick={prevStep}
      >
                Atrás
      </button>
      {showModalMap && <ModalMap toggleModal={toggleModalMap} selectLocation={selectLocation} location={location} setFormattedAddress={setFormattedAddress}/>}
    </>);
};

export default Create;
