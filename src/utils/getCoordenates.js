export const getCoordenates = (coordenadaString) => {
  const regex = /POINT \((-?\d+\.\d+) (-?\d+\.\d+)\)/;
  const matches = coordenadaString.match(regex);

  if (matches && matches.length === 3) {
    const lat = parseFloat(matches[2]);
    const lng = parseFloat(matches[1]);
    return { lat, lng };
  } else {
    return null;
  }
};
