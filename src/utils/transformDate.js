export const transformDate = (date) => {
  const newDate = new Date("2022-12-31T01:00:00-06:00");

  const months = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  const day = newDate.getDate();
  const month = months[newDate.getMonth()];

  return `${day} de ${month}`;
};

export const changeToRedeablePluralFrame = (name) => {
  switch (name) {
  case "hour": return "Horas";
  case "day": return "Dias";
  case "week": return "Semanas";
  case "month": return "Meses";
  case "year": return "Años";
  default: return "";
  }
};

export const convertTimeToSeconds = (quantity, interval) => {
  switch (interval) {
  case "hour": return quantity * 3600;
  case "day": return quantity * 86400;
  case "week": return quantity * 604800;
  case "month": return quantity * 2592000;
  case "year": return quantity * 31536000;
  default: return 0;
  }
};

export const convertISOToRedeableDateAndTime = (ISOdate) => {
  const fechaHoraObjeto = new Date(ISOdate);

  const day = fechaHoraObjeto.getDate();

  const months = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
  ];

  const month = months[fechaHoraObjeto.getMonth()];

  const year = fechaHoraObjeto.getFullYear();

  const formattedDate = `${day} / ${month} / ${year}`;

  const hours = fechaHoraObjeto.getHours();
  const minutes = fechaHoraObjeto.getMinutes();
  // let period = "AM";

  // if (hours >= 12) {
  //   period = "PM";
  //   if (hours > 12) {
  //     hours -= 12;
  //   }
  // }

  const formattedTime = `${hours}:${minutes.toString().padStart(2, "0")}`;

  return { date: formattedDate, time: formattedTime };
};

export const getTime = (ISOdate) => {
  try {
    return ISOdate.split("T")[1].split(":")[0] + ":" + ISOdate.split("T")[1].split(":")[1];
  } catch {
    return "";
  }
};
