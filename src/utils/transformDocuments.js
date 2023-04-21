export const transformFamylyToReadable = (family) => {
  switch (family) {
  case "ID":
    return "Identificación personal";
  case "SELFIE":
    return "Selfie (autorretrato)";
  case "LICENSE":
    return "Licencia de conducir";
  case "RESIDENCY_PROOF":
    return "Prueba de residencia";
  case "OWNERSHIP_PROOF":
    return "Prueba de propiedad";
  case "INVOICE":
    return "Factura";
  case "VALUATION":
    return "Valoración";
  default:
    return "Otro documento";
  };
};

export const transformModerationToReadable = (moderation) => {
  switch (moderation) {
  case "SENT":
    return "Enviado";
  case "ACCEPTED":
    return "Aceptado";
  case "REJECTED":
    return "Rechazado";
  case "REMOVED":
    return "Eliminado";
  case "EDITED":
    return "Editado";
  default:
    return "";
  }
};
