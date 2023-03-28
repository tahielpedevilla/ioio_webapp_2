export const URLToCategory = url => url.replace(/%20/g, " ");
export const categoryToURL = category => category.toLowerCase().replace(/\s+/g, "%20");
