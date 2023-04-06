/* eslint-disable camelcase */
import Attention from "@/components/icons/Attention";
import Cash from "@/components/icons/Cash";
import IdDocument from "@/components/icons/IdDocument";
import Smartphone from "@/components/icons/Smartphone";
import UserIcon from "@/components/icons/UserIcon";
import { getUserData, updatePersonsData, updateProfileData, updateUserPhone } from "@/services/myProfile";
import { useUser, withPageAuthRequired } from "@auth0/nextjs-auth0/client";
import { Autocomplete } from "@react-google-maps/api";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocationContext } from "@/context/location";
import { GOOGLE_API_KEY } from "config";
import CheckToast from "@/components/icons/CheckToast";

const EditProfile = () => {
  const [userData, setUserData] = useState();
  const [accessToken, setAccessToken] = useState();
  const [selectedLocation, setSelectedLocation] = useState(null);
  const { user } = useUser();

  const handleLocationSelect = (location) => {
    setSelectedLocation(location);
  };

  useEffect(() => {
    getUserData().then((result) => {
      setUserData(result.userData);
      setAccessToken(result.accessToken);
    });
  }, []);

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

  const handleOnFormSubmit = (e) => {
    e.preventDefault();
    const file = document.getElementById("file-upload").files[0];
    const formData = new FormData();

    if (file) {
      console.log(file);
      formData.append("image", file, file.name);
    }

    const { first_name, last_name, email, birthday, pronoun, location } = e.target;

    updateProfileData({
      body: {
        first_name: first_name.value,
        last_name: last_name.value,
        email: email.value
      },
      accessToken
    });

    formData.append("birthday", birthday.value);
    formData.append("pronoun", pronoun.value);
    formData.append("location", location.value);

    updatePersonsData({
      body: formData,
      accessToken,
      userId: userData.id
    });
  };

  if (!userData) return;

  const isNewUser = userData.user.email !== user.email;

  return (
    <>
      <Head>
        <title>ioio | Editar Perfil</title>
        <meta
          name="description"
          content="Genera ingresos extras poniendo en renta tus artículos. Renta fácil, seguro y rápido."
        />
      </Head>
      <>
        <main className="bg-[#FBFBFB] py-16">
          <div className="xl:container px-6 mx-auto">
            <form id="personalInformation" className="flex flex-col w-full" onSubmit={handleOnFormSubmit}>
              <div className="flex flex-row items-center gap-3 lg:gap-6">
                <label htmlFor="file-upload" className="bg-[#EEEEEE] overflow-hidden aspect-square flex items-center justify-center rounded-full ">
                  <input type="file" id="file-upload" name="file-upload" onChange={handleFileChange} accept=".jpg,.png" multiple={false} className="hidden"/>
                  {userData.image
                    ? <Image src={userData.image}
                      alt={"Foto de perfil de " + userData.user.fist_name}
                      width={92}
                      height={92}
                      className="object-cover"
                    />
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
              <div className="flex flex-col mt-8">
                <div className="flex items-center flex-row gap-3 text-black">
                  <UserIcon />
                  <span className="text-lg lg:text-2xl font-bold">Información personal</span>
                  {/* <Interrogation /> */}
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
                        name="birthday"
                        defaultValue={userData.birthday || ""}
                        className="rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB]"
                        placeholder=""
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
                        defaultValue={userData.pronoun}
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
                    <LocationSelect
                      handleLocationSelect={handleLocationSelect}
                      selectedLocation={selectedLocation}
                    />
                  </div>
                  <div className="lg:w-1/3">
                    <label
                      htmlFor="localidad"
                      className="block text-sm leading-relaxed text-[#666666]"
                    >
                    O busca una localidad
                    </label>
                    <Autocomplete
                      options={{ componentRestrictions: { country: "mx" } }}
                      onSelect={(value) => setSelectedLocation(value)}
                    >
                      <input
                        type="text"
                        id="location"
                        className="rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB]"
                        placeholder="Selecciona una localidad"
                        defaultValue={userData.location}
                        onChange={(e) => setSelectedLocation(e.value)}
                        value={selectedLocation}
                      />
                    </Autocomplete>
                  </div>
                  {isNewUser && <button
                    type="submit"
                    className="relative h-[40px] self-center lg:self-auto w-full lg:max-w-[400px] px-14 mt-8 rounded-full font-semibold
             bg-[#323BD9] text-white"
                  >
                  Crear cuenta
                  </button>}
                </div>
              </div>
            </form>
            <div className={`flex flex-col mt-10 gap-6 ${isNewUser ? "pointer-events-none opacity-30" : null}`}>
              <SecurityInformationForm userData={userData} accessToken={accessToken} />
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
              <PaymentInformation userData={userData}/>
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
            {!isNewUser && <button
              form="personalInformation"
              type="submit"
              className="relative h-[40px] self-center lg:self-auto w-full lg:max-w-[400px] px-14 mt-8 rounded-full font-semibold
             bg-[#323BD9] text-white"
            >
                  Guardar
            </button>}
          </div>
        </main>
      </>
    </>
  );
};

const LocationSelect = ({ handleLocationSelect, selectedLocation }) => {
  const [addresses, setAddresses] = useState([]);

  const { location } = useLocationContext();

  useEffect(() => {
    const radius = 5000;
    const maxResults = 4;

    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${location.position.latitude},${location.position.longitude}&radius=${radius}&result_type=political&max_results=${maxResults}&key=${GOOGLE_API_KEY}`;

    fetch(url)
      .then(response => response.json())
      .then(data => {
        const addresses = data.results.map(result => {
          return result.formatted_address;
        }
        );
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

const SecurityInformationForm = ({ userData, accessToken }) => {
  const [verificationId, setVerificationId] = useState("");
  const [phone, setPhone] = useState(userData.phone);

  const handleOnSubmit = (e) => {
    e.preventDefault();
    // const phoneProvider = new firebase.auth.PhoneAuthProvider();
    // phoneProvider.verifyPhoneNumber(phone, 60)
    //   .then((verificationId) => {
    //     setVerificationId(verificationId);
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });
    setVerificationId("1234");
  };

  const handleOnVerificationCodeSubmit = (e) => {
    e.preventDefault();
    // const credential = firebase.auth.PhoneAuthProvider.credential(
    //   verificationId,
    //   e.target.verificationCode.value
    // );

    // firebase.auth().signInWithCredential(credential)
    //   .then((result) => {
    //     setVerificationId("");
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });
    updateUserPhone({
      body: { phone },
      accessToken,
      userId: userData.id
    }).then((res) => { console.log(res); setVerificationId(""); });
  };

  const onChange = (e) => setPhone(e.target.value);

  return (
    <div className="p-4 bg-white rounded-lg flex flex-col shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] w-full lg:max-w-[600px]">
      <div className="flex items-center gap-2 text-black">
        <Smartphone />
        <span className="text-lg lg:text-2xl font-bold">Información de seguridad</span>
      </div>
      <span className="mt-5 text-black">Esta informacion es necesaria para hacer transacciones entre usuarios y sera disponible sólo para la persona con la que hagas la tranasacción</span>
      {userData.phone !== phone && !verificationId && <div className="bg-[#FFFCE0] flex mt-4 flex-row items-center justify-between w-full gap-3 text-[#B52217] p-3 rounded-lg">
        <div className="flex items-center gap-3">
          <Attention />
          <span>Recueda verificar tu número de celular</span>
        </div>
      </div>}
      {userData.phone === phone && userData.phonever && !verificationId &&
      <div className="bg-[#DDF9ED] flex mt-4 flex-row items-center justify-between w-full gap-3 text-[#006B4F] p-3 rounded-lg">
        <div className="flex items-center gap-3">
          <CheckToast />
          <span>Número de celular verificado</span>
        </div>
      </div>}
      {!verificationId && <form className="mt-4" onSubmit={handleOnSubmit}>
        <label htmlFor="phone" className="block text-sm leading-relaxed text-[#666666]">
                    Número de teléfono móvil
        </label>
        <input
          type="text"
          id="phone"
          className="rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB]"
          placeholder="11 1111 1111"
          onChange={onChange}
          value={phone}
        />
        {userData.phone !== phone && <button className="text-sm text-[#323BD9] mt-4">Enviar codigo</button>}
      </form>}
      {verificationId && <form className="mt-4" onSubmit={handleOnVerificationCodeSubmit}>
        <label htmlFor="phone" className="block text-sm leading-relaxed text-[#666666]">
                    Ingresa el codigo que te enviamos al numero {phone}
        </label>
        <input
          type="text"
          id="verificationCode"
          className="rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB]"
          placeholder="xxxx"
        />
        <button className="text-sm text-[#323BD9] mt-4">Comprobar codigo</button>
      </form>}
    </div>
  );
};

const PaymentInformation = ({ userData }) => {
  const conectWithStripe = (e) => {

  };

  return (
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
          <button className="text-sm text-[#323BD9]" onClick={conectWithStripe}>Conectar con Stripe</button>
        </div>}
    </div>
  );
};

export default withPageAuthRequired(EditProfile);
