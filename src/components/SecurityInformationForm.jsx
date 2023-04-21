import { updateUserPhone } from "@/services/myProfile";
import Smartphone from "./icons/Smartphone";
import { auth } from "firebase.config";
import { useState } from "react";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import Notification from "./Notification";

const SecurityInformationForm = ({ userData, accessToken }) => {
  const [verificationId, setVerificationId] = useState("");
  const [phone, setPhone] = useState(userData.phone ?? undefined);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const hasPhoneChanged = userData.phone === phone;
  const isVerify = userData.phone && userData.phonever;

  const resetFields = () => {
    setVerificationId("");
    setLoading(false);
  };

  const onCaptchaVerify = () => {
    window.recaptchaVerifier = new RecaptchaVerifier(
      "phone-button",
      {
        size: "invisible",
        callback: (response) => {
          handleOnSubmit();
        }
      },
      auth
    );
  };

  const handleOnSubmit = (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    onCaptchaVerify();

    const appVerifier = window.recaptchaVerifier;
    const formatPh = "+" + phone;

    signInWithPhoneNumber(auth, formatPh, appVerifier)
      .then((confirmationResult) => {
        window.confirmationResult = confirmationResult;
        setVerificationId(confirmationResult.verificationId);
        setLoading(false);
      })
      .catch(() => {
        setError("No pudimos comprobar tu celular. Por favor intenta nuevamente");
      });
  };

  const handleOnVerificationCodeSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const verificationCode = e.target.verificationCode.value;

    window.confirmationResult.confirm(verificationCode)
      .then((res) => {
        updateUserPhone({
          body: {
            phone,
            phonever: new Date()
          },
          accessToken,
          userId: userData.id
        }).then((res) => {
          userData.phone = phone;
          resetFields();
        });
      })
      .catch(() => {
        resetFields();
        setError("No pudimos comprobar tu celular. Por favor intenta nuevamente");
      });
  };

  const onChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    setPhone(value);
  };

  return (
    <div className="p-4 bg-white rounded-lg flex flex-col shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] w-full lg:max-w-[600px]">
      <div className="flex items-center gap-2 text-black">
        <Smartphone />
        <span className="text-lg lg:text-2xl font-bold">Información de seguridad</span>
      </div>
      <span className="mt-5 text-black">Esta informacion es necesaria para hacer transacciones entre usuarios y sera disponible sólo para la persona con la que hagas la tranasacción</span>
      {!error && !isVerify && !hasPhoneChanged && !verificationId && <Notification type="warning" message="Recueda verificar tu número de celular"/>}
      {!error && hasPhoneChanged && !verificationId && <Notification type="success" message="Número de celular verificado" />}
      {error && <Notification type="error" message={error} />}

      {!verificationId && <div className="mt-4">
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
          maxLength={14}
        />
        {userData.phone !== phone && <button disabled={loading} id="phone-button" onClick={handleOnSubmit} className="text-sm text-[#323BD9] mt-4">{loading ? "Cargando..." : "Enviar codigo"}</button>}
      </div>}

      {verificationId && <form className="mt-4" onSubmit={handleOnVerificationCodeSubmit}>
        <label htmlFor="phone" className="block text-sm leading-relaxed text-[#666666]">
                    Ingresa el codigo que te enviamos al numero +{phone}
        </label>
        <input
          type="text"
          id="verificationCode"
          className="rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB]"
          placeholder="xxxxxx"
          maxLength={6}
        />
        <button disabled={loading} className="text-sm text-[#323BD9] mt-4 mr-4">{loading ? "Cargando..." : "Comprobar codigo"}</button>
        <button disabled={loading} onClick={resetFields} className="text-sm text-[#323BD9] mt-4">Modificar telefono</button>
      </form>}
    </div>
  );
};

export default SecurityInformationForm;
