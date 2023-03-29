import Attention from "@/components/icons/Attention";
import Cash from "@/components/icons/Cash";
import Fingerprint from "@/components/icons/Fingerprint";
import IdDocument from "@/components/icons/IdDocument";
import Interrogation from "@/components/icons/Interrogation";
import Smartphone from "@/components/icons/Smartphone";
import UserIcon from "@/components/icons/UserIcon";
import { getUserData } from "@/services/myProfile";
import { Autocomplete } from "@react-google-maps/api";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const EditProfile = () => {
  const [userData, setUserData] = useState();

  useEffect(() => {
    getUserData().then((result) => {
      setUserData(result.userData);
    });
  }, []);
  console.log(userData);
  if (!userData) return;
  return (
    <>
      <Head>
        <title>ioio | Renta TODO lo que quieras</title>
        <meta
          name="description"
          content="Genera ingresos extras poniendo en renta tus artículos. Renta fácil, seguro y rápido."
        />
      </Head>
      <>
        <main className="bg-[#FBFBFB] py-16">
          <div className="xl:container px-6 mx-auto">
            <div className="flex flex-row items-center gap-3 lg:gap-6">
              <label htmlFor="file-upload" className="bg-[#EEEEEE] overflow-hidden aspect-square flex items-center justify-center rounded-full ">
                <input type="file" id="file-upload" className="hidden"/>
                {userData.image
                  ? <Image src={userData.image}
                    alt={"Foto de perfil de " + userData.user.fist_name}
                    width={60}
                    height={60}
                    className="object-cover"
                  />
                  : <div className="p-4 lg:p-7 text-[#666666]"><svg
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
            <form className="flex flex-col mt-8">
              <div className="flex items-center flex-row gap-3 text-black">
                <UserIcon />
                <span className="text-lg lg:text-2xl font-bold">Información personal</span>
                <Interrogation />
              </div>
              <div className="flex flex-col gap-3 mt-6">
                <div className="flex flex-col lg:flex-row gap-2 lg:gap-14">
                  <div className="lg:w-1/3">
                    <label
                      htmlFor="firsName"
                      className="block text-sm leading-relaxed text-[#666666]"
                    >
                      Nombre
                    </label>
                    <input
                      type="text"
                      id="firs_name"
                      defaultValue={userData.user.first_name}
                      className="rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB]"
                      placeholder="Juan"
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
                      defaultValue={userData.user.last_name}
                      className="rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB]"
                      placeholder="Gómez"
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
                      defaultValue={userData.user.email}
                      className="rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB]"
                      placeholder="juan@example.com"
                    />
                  </div>
                  <div className="lg:w-1/3">
                    <label
                      htmlFor="dateOfB"
                      className="block text-sm leading-relaxed text-[#666666]"
                    >
                      Fecha de nacimiento
                    </label>
                    <input
                      type="date"
                      id="dateOfB"
                      defaultValue={userData.birthday}
                      className="rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB]"
                      placeholder="example"
                    />
                  </div>
                </div>
                <div className="flex flex-col lg:flex-row gap-2 lg:gap-14">
                  <div className="lg:w-1/3">
                    <label
                      htmlFor="pronoum"
                      className="block text-sm leading-relaxed text-[#666666]"
                    >
                      Pronombres preferidos
                    </label>
                    <select
                      id="pronoum"
                      className="rounded border-[#BBBBBB] w-full text-[#666666] focus:ring-[#323BD9] focus:border-[#323BD9]"
                    >
                      <option value="" disabled selected>
                      Selecciona un pronombre
                      </option>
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
                  <LocationSelect />
                </div>
                <div className="lg:w-1/3">
                  <label
                    htmlFor="localidad"
                    className="block text-sm leading-relaxed text-[#666666]"
                  >
                    O busca una localidad
                  </label>
                  <Autocomplete options={{ componentRestrictions: { country: "mx" } }}>
                    <input
                      type="text"
                      id="location"
                      className="rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB]"
                      placeholder="Selecciona una localidad"
                    />
                  </Autocomplete>
                </div>
                <button
                  type="submit"
                  className="relative h-[40px] self-center lg:self-auto w-full lg:max-w-[400px] px-14 mt-8 rounded-full font-semibold
             bg-[#323BD9] text-white"
                >
                  Crear cuenta
                </button>
              </div>
            </form>
            <div className="flex flex-col mt-10 gap-6">
              <div className="p-4 bg-white rounded-lg flex flex-col shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] w-full lg:max-w-[600px]">
                <div className="flex items-center gap-2 text-black">
                  <Smartphone />
                  <span className="text-lg lg:text-2xl font-bold">Información de seguridad</span>
                </div>
                <span className="mt-5 text-black">Texto de prueba</span>
                <div className="bg-[#FFFCE0] flex mt-4 flex-row items-center justify-between w-full gap-3 text-[#B52217] p-3 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Attention />
                    <span>Recueda verificar tu número de celular</span>
                  </div>
                  <button className="p-1">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M7.08789 6.002L11.1594 1.93046C11.4602 1.62969 11.4602 1.14353 11.1594 0.842764C10.8587 0.541995 10.3725 0.541995 10.0717 0.842764L6.00019 4.9143L1.92866 0.842764C1.62789 0.541995 1.14173 0.541995 0.840964 0.842764C0.540195 1.14353 0.540195 1.62969 0.840964 1.93046L4.9125 6.002L0.840964 10.0735C0.540195 10.3743 0.540195 10.8605 0.840964 11.1612C1.14173 11.462 1.62789 11.462 1.92866 11.1612L6.00019 7.08969L10.0717 11.1612C10.3725 11.462 10.8587 11.462 11.1594 11.1612C11.4602 10.8605 11.4602 10.3743 11.1594 10.0735L7.08789 6.002Z"
                        fill="currentColor"
                      />
                    </svg>
                  </button>
                </div>
                <div className="mt-4">
                  <label htmlFor="phone" className="block text-sm leading-relaxed text-[#666666]">
                    Número de teléfono móvil
                  </label>
                  <input
                    type="number"
                    id="phone"
                    className="rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB]"
                    placeholder="11 1111 1111"
                  />
                </div>
                <div className="flex items-center mt-4 gap-5">
                  <button className="text-sm text-[#323BD9]">Cambiar teléfono</button>
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg flex flex-col shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] w-full lg:max-w-[600px]">
                <div className="flex items-center gap-2">
                  <IdDocument />
                  <span className="text-black text-lg lg:text-2xl font-bold">Documentos de identidad</span>
                </div>
                <span className="mt-5 text-black">Estos documentos son necesarios para verificar tu identidad y dar certeza a las transacciones. Tus documentos son confidenciales a menos que sea presentado un requerimiento legal.</span>
                <div className="flex items-center mt-2 gap-5">
                  <Link href="my-profile/documents" className="text-sm text-[#323BD9]">Editar Documentos</Link>
                  <button className="text-sm text-[#323BD9]">Agregar</button>
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg flex flex-col shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] w-full lg:max-w-[600px]">
                <div className="flex items-center gap-2 text-black">
                  <Cash />
                  <span className="text-lg lg:text-2xl font-bold">Información de pago</span>
                </div>
                <span className="mt-5 text-black">Llena esta seccion solo si planeas poner cosas en renta</span>
                {userData.stripe
                  ? <div className="flex items-center mt-2 gap-5">
                    <button className="text-sm text-[#323BD9]">Desconectar Stripe</button>
                    <button className="text-sm text-[#323BD9]">Probar conexion</button>
                  </div>
                  : <div className="flex items-center mt-4 gap-5">
                    <button className="text-sm text-[#323BD9]">Conectar con Stripe</button>
                  </div>}
              </div>
              {/* <div className="p-4 bg-white rounded-lg flex flex-col shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] w-full lg:max-w-[600px]">
                <div className="flex items-center gap-2 text-black">
                  <Fingerprint />
                  <span className="text-lg lg:text-2xl font-bold">Firma electrónica</span>
                </div>
                <span className="mt-5 text-black">Texto de prueba</span>
                <div className="flex items-center mt-2 gap-5">
                  <button className="text-sm text-[#323BD9]">Cambiar teléfono</button>
                  <button className="text-sm text-[#323BD9]">Cambiar teléfono</button>
                </div>
                <div className="flex items-center mt-4 gap-5">
                  <button className="text-sm text-[#323BD9]">Cambiar teléfono</button>
                </div>
              </div> */}
            </div>
          </div>
        </main>
      </>
    </>
  );
};

const LocationSelect = () => {
  const [selectedLocation, setSelectedLocation] = useState("");

  const LOCATIONS = ["México", "Ciudad de México", "Monterrey"];
  console.log(selectedLocation);

  const handleOnClick = (e) => {
    setSelectedLocation(e.target.value);
  };

  return (
    <div className="flex flex-row items-center gap-2 mt-2">
      {LOCATIONS.map((l) => (
        <button
          key={l}
          className={`${
            selectedLocation === l ? "bg-[#1B1464] text-[#FFFFFF]" : "bg-[#1B146414] text-[#111111]"
          } py-2 px-4 rounded-full`}
          onClick={handleOnClick}
          value={l}
        >
          {l}
        </button>
      ))}
    </div>
  );
};

export default EditProfile;
