export const changeArticleType = (type) => {
  switch (type) {
  case "Article":
    return {
      currency: "MXN",
      kind: "PHYSICAL",
      automation: "REQUEST",
      fee: "VENDOR",
      payment: "VENDOR",
      transfer: null
    };
  case "Real_Estate":
    return {
      currency: "MXN",
      kind: "REAL_ESTATE",
      automation: "REQUEST",
      fee: "VENDOR",
      payment: "VENDOR",
      transfer: "ATPLACE"
    };
  case "Service":
    return {
      currency: "MXN",
      kind: "SERVICE",
      automation: "REQUEST",
      fee: "VENDOR",
      payment: "VENDOR",
      transfer: "VENDOR"
    };

  case "Rights":
    return {
      currency: "MXN",
      kind: "RIGHT_TO_USE",
      automation: "REQUEST",
      fee: "VENDOR",
      payment: "VENDOR",
      transfer: "TRANSFER"
    };
  }
};
