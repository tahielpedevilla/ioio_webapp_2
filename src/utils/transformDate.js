export const transformDate = (date) => {
  const newDate = new Date("2022-12-31T01:00:00-06:00");

  const months = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  const day = newDate.getDate();
  const month = months[newDate.getMonth()];

  return `${day} de ${month}`;
};
