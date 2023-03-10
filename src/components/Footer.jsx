import Image from "next/image";
import Link from "next/link";
import Facebook from "./icons/Facebook";
import Instagram from "./icons/Instagram";
import Twitter from "./icons/Twitter";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-t-[#BBBBBB]">
      <div className="xl:container mx-auto px-6">
        <div className="flex flex-col-reverse lg:flex-row justify-between py-20">
          <div className="flex flex-col mt-11 lg:mt-0">
            <Link href="/">
              <Image src="/isotipo.svg" alt="isotipo ioio" width={33} height={23} />
            </Link>
            <p className="text-[#666666] text-lg font-bold mt-4">
              ¡Síguenos, no te pierdas lo más nuevo!
            </p>
            <div className="flex items-center gap-2 mt-4">
              <Link href="https://www.facebook.com/IOIOMX/" target="_blank" className="text-[#323BD9] hover:text-[#0D16B0]">
                <Facebook />
              </Link>
              <Link href="https://www.instagram.com/ioiomexico/" target="_blank" className="text-[#323BD9] hover:text-[#0D16B0]">
                <Instagram />
              </Link>
              <Link href="https://twitter.com/IOIOMEXICO" target="_blank" className="text-[#323BD9] hover:text-[#0D16B0]">
                <Twitter />
              </Link>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex flex-col">
              <span className="font-bold text-[#666666] mb-5">Link Útiles</span>
              <Link className="text-sm text-[#666666] hover:text-[#333333]" href="/privacy">Aviso de Privacidad</Link>
              <Link className="text-sm text-[#666666] hover:text-[#333333] mt-2" href="/terms">Términos y Condiciones</Link>
              <Link className="text-sm text-[#666666] hover:text-[#333333] mt-2" target="_blank" href="https://info.ioio.mx/">Sobre IOIO</Link>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[#666666] mb-5">Ayuda</span>
              <Link className="text-sm text-[#666666] hover:text-[#333333]" target="_blank" href="https://api.whatsapp.com/send/?phone=525584628336&text&type=phone_number&app_absent=0">Soporte en línea</Link>
              <Link className="text-sm text-[#666666] hover:text-[#333333] mt-2" target="_blank" href="https://support.ioio.mx/">Preguntas frecuentes</Link>
              <Link className="text-sm text-[#666666] hover:text-[#333333] mt-2" target="_blank" href="https://blog.ioio.mx/">Blog</Link>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[#666666] mb-5">Descarga</span>
              <Link className="text-sm text-[#666666] hover:text-[#333333]" target="_blank" href="https://play.google.com/store/apps/details?id=mx.ioio.app">Android</Link>
              <Link className="text-sm text-[#666666] hover:text-[#333333] mt-2" target="_blank" href="https://apps.apple.com/us/app/ioio-app/id1551923763">IOS</Link>
              <Link className="text-sm text-[#666666] hover:text-[#333333] mt-2" target="_blank" href="https://appgallery.huawei.com/#/app/C102414079">Huawei</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
