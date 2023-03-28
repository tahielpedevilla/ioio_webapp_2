// Backend
export const BACKEND_URL_BASE = process.env.NEXT_PUBLIC_BACKEND_URL || "";
export const APP_URL_BASE = process.env.NEXT_PUBLIC_APP_URL_BASE || "";
export const AUTH0_PUBLIC = process.env.NEXT_PUBLIC_AUTH0_LOGIN || "";

// Stores
export const PLAY_STORE_LINK = "https://play.google.com/store/apps/details?id=mx.ioio.app";
export const APP_STORE_LINK = "https://apps.apple.com/us/app/ioio-app/id1551923763";
export const HUAWEI_STORE_LINK = "https://appgallery.huawei.com/#/app/C102414079";

// Social
export const IOIO_TWITTER = "https://twitter.com/IOIOMEXICO";
export const IOIO_FACEBOOK = "https://www.facebook.com/IOIOMX/";
export const IOIO_LINKED_IN = "https://www.linkedin.com/company/ioiomx";
export const IOIO_INSTAGRAM = "https://www.instagram.com/ioiomexico/";
export const IOIO_WHATSAPP = "https://wa.me/525584628336";

// externs
export const IOIO_INFO = "https://info.ioio.mx";
export const IOIO_BLOG = "https://blog.ioio.mx";
export const IOIO_SUPPORT = "https://support.ioio.mx/";
export const IOIO_TERMS = "https://ioio.mx/terminos";
export const IOIO_PRIVACY = "https://ioio.mx/privacidad";
export const IOIO_ABOUT = "https://ioio.mx/about";

// Images
export const IOIO_ISO_LOGO_SVG_URL =
  "https://storage.googleapis.com/public.ioio.mx/imagotype.svg";
export const IOIO_ISO_BASE_64 =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAAEsCAMAAABOo35HAAAAAXNSR0IB2cksfwAAAAlwSFlzAAALEwAACxMBAJqcGAAAAu5QTFRFAAAAgLb6QEzcMjvZsGvdtG3aikfohETrr2rfjknmp2DcqmLasmzchD3iikHgND3Zq2PYiEDghkXqhz/hg0PstW7Ypl/djEjnQ07cpV7egDrki0LfNz3ZiEbprWTXPD7Yt2/XOT3YqGHbiEfpgjzjo13gPUjbQkzcfrL5hT7ifDvjjUTfpmHfgUPsr2XVkk3lQD/Xj0rlS0zdcEXodqb2mVLfgbb6grf6bnbkiY/pVW7mgLb6PEDYND3ZsWnZRFDduXrblk/igrf6dkXqQ0/dSj7aQz/YjEjnRkHXgbf6Nj7ZTWHicj7fUEvfPD/Zhrr6h0bqtG7aUFrfg7j6kL/7UWjkhrn6MjvZg0TstXHbh7r6hkXqtG7ZhkHmvYTjc3zlSkPVhLb5r2fWsXDdazvhhrn6R1jfjUnmTEPVsWvZhLj6SFDdYj/cjEnnsWzcQEjcs2/ahLn6U17fqmTcNj7avHjYh7r6t3DYZm/jkkrgQ0bacp/zjb76t3LYjL36QULYr2rdQUDXWTzeVF/gs2rWSlPetXTesGvdQkncREHWiLr6sG3dQ0HXg0TsikXjW2LhiUfph7r7smvXOD3YsWzaRkLWT1rfXGbhr2jXhrn6sGrXZm7jUz/bsHPiOULam8b7S1bev4Hbp2HeOkPbRVHdg0PstHLbVl/gs2vXvHfYuHjghkHguHPagD3ntG/Yikfoh0bqNT3ZPETbt3HZgrf6unPXiLv7unTWxIjbvXrZOULar23gU1/fqWPchLn6WmThP0jbs2/ZPEXbosr7a5LwPUXblVrdZX/piUbdN0DaQk7cq2jewoPbhLj6c0LblVHkhaDxYoTsZWbohLn6hELee3bwNT7aZEPYpV/exIjdsGnWep7xq2TbfkPcU17fW0PYtXPeqmjf0ajoYIDrsWnWfkPcRkLWWEHZp2HcSELVtnniRk7dYGrik8H6olveRVDdiLr6j0rlOULaxZTlrmzdpmLhuHHXUkPWtnPeO0bbQ+76sgAAAPp0Uk5TAP//////////////////////////////////////////////////////////////////////+c8KA//+NfH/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";
export const TRANSPARENT_PIXEL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAAXNSR0IArs4c6QAAAFBlWElmTU0AKgAAAAgAAgESAAMAAAABAAEAAIdpAAQAAAABAAAAJgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAAaADAAQAAAABAAAAAQAAAADr/7PgAAABWWlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNi4wLjAiPgogICA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPgogICAgICA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIgogICAgICAgICAgICB4bWxuczp0aWZmPSJodHRwOi8vbnMuYWRvYmUuY29tL3RpZmYvMS4wLyI+CiAgICAgICAgIDx0aWZmOk9yaWVudGF0aW9uPjE8L3RpZmY6T3JpZW50YXRpb24+CiAgICAgIDwvcmRmOkRlc2NyaXB0aW9uPgogICA8L3JkZjpSREY+CjwveDp4bXBtZXRhPgoZXuEHAAAAC0lEQVQIHWNgAAIAAAUAAY27m/MAAAAASUVORK5CYII=";

export const DEFAULT_KEYWORDS =
  "rento, renta, rent, alquiler, compra, compra de";
export const TITLE_PREFIX = "Renta de";

export const IOIO_API_KEY = process.env.NEXT_PUBLIC_IOIO_API_KEY || "";
export const BRANCH_KEY = process.env.NEXT_PUBLIC_BRANCH_KEY || "";
export const ALGOLIA_APP_ID = process.env.NEXT_PUBLIC_ALGOLIA_APP_ID || "";
export const ALGOLIA_API_KEY = process.env.NEXT_PUBLIC_ALGOLIA_API_KEY || "";
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_TRACKING_ID || "";

// googleMaps
export const GOOGLE_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_API_KEY;

export const apiItemsHomePaths = {
  newest: "/collections2/newest",
  nearby: "/collections2/nearby",
  top: "/collections2/top",
  yours: "/collections2/mine",
  last: "/collections2/last",
  related: "/collections2/related"
};
