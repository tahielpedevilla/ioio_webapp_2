import Cash from "./icons/Cash";

const PaymentInformationForm = ({ userData }) => {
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

export default PaymentInformationForm;
