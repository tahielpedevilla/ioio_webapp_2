export const currencyToSpanish = (priceItem) => {
  if (priceItem === "free") {
    return "";
  }
  if (priceItem === "$0") {
    return "";
  }
  if (priceItem == null) {
    return "";
  }
  const regex = /(\/.+) /;
  const time = priceItem.match(regex);
  let translatedPrice = "";
  if (time !== null) {
    const localTime = timeToSpanish(time[0]);
    translatedPrice = priceItem.replace(time[0], localTime);

    return translatedPrice;
  }
  return priceItem;
};

export const timeToSpanish = (time) => {
  switch (time) {
  case "/day ":
    return "/día ";
  case "/hour ":
    return "/hora ";
  case "/week ":
    return "/semana ";
  case "/month ":
    return "/mes ";
  case "/year ":
    return "/año ";
  case "/none":
    return "";
  default:
    return "";
  }
};

export const timeToPluralSpanish = (time, units) => {
  switch (time) {
  case "day":
    return (units > 1 ? ` por ${units} días ` : "/día ");
  case "hour":
    return units > 1 ? ` por ${units} horas ` : "/hora ";
  case "week":
    return units > 1 ? ` por ${units} semanas ` : "/semana ";
  case "month":
    return units > 1 ? ` por ${units} meses ` : "/mes ";
  case "year":
    return units > 1 ? ` por ${units} años ` : "/años ";
  case "none":
    return "";
  default:
    return "";
  }
};

export const getReadableFrameTime = (frame) => {
  switch (frame) {
  case "YEAR":
    return "/ año";
  case "MONTH":
    return "/ mes";
  case "WEEK":
    return "/ semana";
  case "DAY":
    return "/ día";
  case "HOUR":
    return "/ hora";
  case "MINUTE":
    return "/ minuto";
  case "SECOND":
    return "/ segundo";
  default:
    return null;
  }
};
