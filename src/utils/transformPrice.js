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
  console.log(time);
  let translatedPrice = "";
  if (time !== null) {
    const localTime = timeToSpanish(time[0]);
    translatedPrice = priceItem.replace(time[0], localTime);

    return translatedPrice;
  }
  return priceItem;
};

const timeToSpanish = (time) => {
  switch (time) {
  case "/day ":
    return "/día ";
  case "/hour ":
    return "/hora ";
  case "/week ":
    return "/semana ";
  case "/month ":
    return "/mes ";
  case "/none":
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
