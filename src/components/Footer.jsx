import Image from "next/image";
import Link from "next/link";
import Facebook from "./icons/Facebook";
import Instagram from "./icons/Instagram";
import Twitter from "./icons/Twitter";
import Isotipo from "../../public/isotipo.svg";

import {
  IOIO_TWITTER,
  IOIO_FACEBOOK,
  IOIO_WHATSAPP,
  IOIO_INSTAGRAM,
  IOIO_BLOG,
  IOIO_SUPPORT,
  IOIO_INFO,
  PLAY_STORE_LINK,
  APP_STORE_LINK,
  HUAWEI_STORE_LINK
} from "../../config";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-t-[#BBBBBB]">
      <div className="xl:container mx-auto px-6">
        <div className="flex flex-col-reverse lg:flex-row justify-between py-20">
          <div className="flex flex-col mt-11 lg:mt-0">
            <Link href="/">
              <Image src={Isotipo} alt="isotipo ioio" width={33} height={23} />
            </Link>
            <p className="text-[#666666] text-lg font-bold mt-4">
              ¡Síguenos, no te pierdas lo más nuevo!
            </p>
            <div className="flex items-center gap-2 mt-4">
              <Link href={IOIO_FACEBOOK} target="_blank" className="text-[#323BD9] hover:text-[#0D16B0]">
                <Facebook />
              </Link>
              <Link href={IOIO_INSTAGRAM} target="_blank" className="text-[#323BD9] hover:text-[#0D16B0]">
                <Instagram />
              </Link>
              <Link href={IOIO_TWITTER} target="_blank" className="text-[#323BD9] hover:text-[#0D16B0]">
                <Twitter />
              </Link>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex flex-col">
              <span className="font-bold text-[#666666] mb-5">Link Útiles</span>
              <Link className="text-sm text-[#666666] hover:text-[#333333]" href="/privacy">
                Aviso de Privacidad
              </Link>
              <Link className="text-sm text-[#666666] hover:text-[#333333] mt-2" href="/terms">
                Términos y Condiciones
              </Link>
              <Link className="text-sm text-[#666666] hover:text-[#333333] mt-2" target="_blank" href={IOIO_INFO}>
                Sobre IOIO
              </Link>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[#666666] mb-5">Ayuda</span>
              <Link className="text-sm text-[#666666] hover:text-[#333333]" target="_blank" href={IOIO_WHATSAPP}>
                Soporte en línea
              </Link>
              <Link className="text-sm text-[#666666] hover:text-[#333333] mt-2" target="_blank" href={IOIO_SUPPORT}>
                Preguntas frecuentes
              </Link>
              <Link className="text-sm text-[#666666] hover:text-[#333333] mt-2" target="_blank" href={IOIO_BLOG}>
                Blog
              </Link>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[#666666] mb-5">Descarga</span>
              <Link className="text-sm text-[#666666] hover:text-[#333333]" target="_blank" href={PLAY_STORE_LINK}>
                Android
              </Link>
              <Link className="text-sm text-[#666666] hover:text-[#333333] mt-2" target="_blank" href={APP_STORE_LINK}>
                IOS
              </Link>
              <Link className="text-sm text-[#666666] hover:text-[#333333] mt-2" target="_blank" href={HUAWEI_STORE_LINK}>
                Huawei
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
