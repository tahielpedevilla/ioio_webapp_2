/* eslint-disable camelcase */
import { updatePersonsData, updateProfileData } from "@/services/myProfile";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocationContext } from "@/context/location";
import { GOOGLE_API_KEY } from "config";
import Image from "next/image";
import UpdatePhoto from "./icons/UpdatePhoto";
import UserIcon from "./icons/UserIcon";
import { Autocomplete } from "@react-google-maps/api";
import Notification from "./Notification";
import { useRouter } from "next/router";

const PersonalInformationForm = ({ userData, user, isNewUser, setUserData, accessToken }) => {
  const [selectedLocation, setSelectedLocation] = useState(userData.location);
  const [selectedPronoun, setSelectedPronoun] = useState(userData.pronoun);

  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm();

  const handleLocationSelect = (address) => {
    setSelectedLocation(address);
    setValue("location", address);
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setUserData({ ...userData, image: reader.result });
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

    updateProfileData({
      body: {
        first_name,
        last_name
      },
      accessToken
    });

    formData.append("birthday", birthday);
    formData.append("location", location);
    formData.append("pronoun", pronoun);

    updatePersonsData({
      body: formData,
      accessToken,
      userId: userData.id
    });

    router.push("/my-profile");
  };

  return (
    <form id="personalInformation" className="flex flex-col w-full" onSubmit={handleSubmit(handleOnFormSubmit)}>
      <div className="flex flex-row items-center gap-3 lg:gap-6">
        <label htmlFor="image">
          <input type="file" id="image" accept=".jpg" multiple={false} {...register("image", {
            required: {
              value: !userData.image,
              message: "Es necesario colocar una foto de perfil."
            },
            onChange: (e) => handleFileChange(e)
          })} className="hidden"/>
          <div className="cursor-pointer bg-[#EEEEEE] overflow-hidden aspect-square flex items-center justify-center rounded-full">
            {userData.image
              ? <div>
                <Image
                  priority
                  src={userData.image}
                  alt={"Foto de perfil de " + userData.user.fist_name}
                  width={92}
                  height={92}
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
          {userData.image && <UpdatePhoto className="w-5 h-5 lg:w-8 lg:h-8 relative left-[70px] bottom-[22px] lg:bottom-[26px]"/>}
        </label>
        <span className="text-2xl lg:text-3xl font-bold">
                ¡Hola
          {userData.user.first_name ? ", " : ""}
          <span className="text-[#323BD9]">
            {userData.user.first_name ? userData.user.first_name : ""}
          </span>
                  !
        </span>
      </div>
      {errors.image && <Notification type="error" message={errors.image.message} transparent={true}/>}
      <div className="flex flex-col mt-8">
        <div className="flex items-center flex-row gap-3 text-black">
          <UserIcon />
          <span className="text-lg lg:text-2xl font-bold">Información personal</span>
        </div>
        <div className="flex flex-col gap-3 mt-6">
          <div className="flex flex-col lg:flex-row gap-2 lg:gap-14">
            <div className="lg:w-1/3">
              <label
                htmlFor="first_name"
                className="block text-sm leading-relaxed text-[#666666]"
              >
                      Nombre
              </label>
              <input
                type="text"
                id="first_name"
                maxLength={20}
                defaultValue={userData.user.first_name}
                className={`rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB] ${
                  errors.first_name ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
                }`}
                placeholder="Juan"
                {...register("first_name", {
                  required: {
                    value: true
                  },
                  pattern: {
                    value: /^[A-Z\s]{3,20}$/i,
                    message: "Escribe un nombre válido."
                  }
                })}
              />
            </div>
            <div className="lg:w-1/3">
              <label
                htmlFor="lastName"
                className="block text-sm leading-relaxed text-[#666666]"
              >
                      Apellido
              </label>
              <input
                type="text"
                id="last_name"
                maxLength={20}
                defaultValue={userData.user.last_name}
                className={`rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB] ${
                  errors.last_name ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
                }`}
                placeholder="Gómez"
                {...register("last_name", {
                  required: {
                    value: true
                  },
                  pattern: {
                    value: /^[A-Z\s]{3,20}$/i,
                    message: "Escribe un nombre válido."
                  }
                })}
              />
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-2 lg:gap-14">
            <div className="lg:w-1/3">
              <label htmlFor="email" className="block text-sm leading-relaxed text-[#666666]">
                      E-mail
              </label>
              <input
                type="text"
                id="email"
                disabled
                value={userData.user.email || user.email}
                className="rounded border-[#BBBBBB] w-full text-[#BBBBBB] placeholder:text-[#BBBBBB]"
                placeholder="juan@example.com"
              />
            </div>
            <div className="lg:w-1/3">
              <label
                htmlFor="birthday"
                className="block text-sm leading-relaxed text-[#666666]"
              >
                      Fecha de nacimiento
              </label>
              <input
                type="date"
                id="birthday"
                defaultValue={userData.birthday || ""}
                className={`rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB] ${
                  errors.birthday ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
                }`}
                {...register("birthday", {
                  required: {
                    value: true
                  }
                })}
              />
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-2 lg:gap-14">
            <div className="lg:w-1/3">
              <label
                htmlFor="pronoun"
                className="block text-sm leading-relaxed text-[#666666]"
              >
                      Pronombres preferidos
              </label>
              <select
                id="pronoun"
                value={selectedPronoun}
                className={`rounded border-[#BBBBBB] w-full text-[#666666] focus:ring-[#323BD9] focus:border-[#323BD9] ${
                  errors.pronoun ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
                }`}
                {...register("pronoun", {
                  onChange: (e) => setSelectedPronoun(e.target.value),
                  required: {
                    value: true
                  }
                })}
              >
                <option value="" disabled >Selecciona un pronombre</option>
                <option value="NEUTRAL">Neutral, Sin pronombres</option>
                <option value="FEMALE">Ella, de ella, ella misma</option>
                <option value="MALE">Él, de él, él mismo</option>
                <option value="INCLUSIVE_A">Elle, de elle, elle misme</option>
                <option value="INCLUSIVE_B">Lx, de lx, ellx mismx</option>
                <option value="INCLUSIVE_C">L@, de l@, ell@ mism@</option>
              </select>
            </div>
          </div>
          <div className="xl:w-1/3">
            <label
              htmlFor="location"
              className="block text-sm leading-relaxed text-[#666666]"
            >
                    Selecciona tu ubicación
            </label>
            <LocationSelect handleLocationSelect={handleLocationSelect} selectedLocation={selectedLocation} />
          </div>
          <div className="lg:w-1/3">
            <label
              htmlFor="location"
              className="block text-sm leading-relaxed text-[#666666]"
            >
                    O busca una localidad
            </label>
            <Autocomplete options={{ componentRestrictions: { country: "mx" } }} value={selectedLocation}
              onChange={(event, value) => {
                setSelectedLocation(value);
                setValue("location", value);
              }}
            >
              <input
                type="text"
                id="location"
                maxLength={80}
                className={`rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB] ${
                  errors.location ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
                }`}
                placeholder="Selecciona una localidad"
                value={selectedLocation}
                {...register("location", {
                  required: { value: true }
                })}
              />
            </Autocomplete>
          </div>
          <button
            type="submit"
            className="relative h-[40px] self-center lg:self-auto w-full lg:max-w-[400px] px-14 mt-8 rounded-full font-semibold
             bg-[#323BD9] hover:bg-[#0D16B0] text-white"
          >
            {isNewUser ? "Crear cuenta" : "Guardar"}
          </button>
        </div>
      </div>
    </form>
  );
};

const LocationSelect = ({ handleLocationSelect, selectedLocation }) => {
  const [addresses, setAddresses] = useState([]);

  const { location } = useLocationContext();

  useEffect(() => {
    const radius = 5000;
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${location.position ? location.position.latitude : "19.4326"},${location.position ? location.position.longitude : "-99.1332"}&radius=${radius}&result_type=political&key=${GOOGLE_API_KEY}`;

    fetch(url)
      .then(response => response.json())
      .then(data => {
        const addresses = data.results.map((result, index) => {
          return result.formatted_address;
        }
        ).slice(0, 4);
        setAddresses(addresses);
      });
  }, []);

  const handleOnClick = (e) => {
    e.preventDefault();
    handleLocationSelect(e.target.value);
  };

  return (
    <div className="flex flex-row items-center gap-2 mt-2 flex-wrap">
      {addresses.map((address, index) => (
        <button
          key={index}
          className={`${
            selectedLocation === address ? "bg-[#1B1464] text-[#FFFFFF]" : "bg-[#1B146414] text-[#111111]"
          } py-2 px-4 rounded-full w-fit`}
          onClick={handleOnClick}
          value={address}
        >
          {address}
        </button>
      ))}
    </div>
  );
};

export default PersonalInformationForm;
