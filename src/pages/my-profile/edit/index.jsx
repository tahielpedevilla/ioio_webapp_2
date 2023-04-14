/* eslint-disable camelcase */
import IdDocument from "@/components/icons/IdDocument";
import { getUserData } from "@/services/myProfile";
import { useUser, withPageAuthRequired } from "@auth0/nextjs-auth0/client";
import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import SecurityInformationForm from "@/components/SecurityInformationForm";
import PaymentInformationForm from "@/components/PaymentInformationForm";
import PersonalInformationForm from "@/components/PersonalInformationForm";

const EditProfile = () => {
  const [userData, setUserData] = useState();
  const [accessToken, setAccessToken] = useState();
  const { user } = useUser();

  useEffect(() => {
    getUserData().then((result) => {
      setUserData(result.userData);
      setAccessToken(result.accessToken);
    });
  }, []);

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
            <PersonalInformationForm userData={userData} user={user} isNewUser={isNewUser} setUserData={setUserData} accessToken={accessToken} />
            <div className={`flex flex-col mt-10 gap-6 ${isNewUser ? "pointer-events-none opacity-30" : null}`}>
              <SecurityInformationForm userData={userData} accessToken={accessToken} />
              <div className="p-4 bg-white rounded-lg flex flex-col shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] w-full lg:max-w-[600px]">
                <div className="flex items-center gap-2">
                  <IdDocument />
                  <span className="text-black text-lg lg:text-2xl font-bold">Documentos de identidad</span>
                </div>
                <span className="mt-5 text-black">Estos documentos son necesarios para verificar tu identidad y dar certeza a las transacciones. Tus documentos son confidenciales a menos que sea presentado un requerimiento legal.</span>
                <div className="flex items-center mt-2 gap-5">
                  <Link href="/my-profile/edit/documents" className="text-sm text-[#323BD9]">Editar Documentos</Link>
                  <button className="text-sm text-[#323BD9]">Agregar</button>
                </div>
              </div>

              <PaymentInformationForm userData={userData} accessToken={accessToken}/>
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

export default withPageAuthRequired(EditProfile);
