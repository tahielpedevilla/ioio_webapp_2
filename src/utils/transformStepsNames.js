export const transformStepsNames = (stepName) => {
  switch (stepName) {
  case "REQUESTED":
    return "Requerida";
  case "PAID":
    return "Pagada";
  case "DELIVERED":
    return "Enviada";
  case "ENDED":
    return "Terminada";
  case "CANCELLED":
    return "Cancelada";
  default:
    return "";
  }
};
