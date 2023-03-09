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
            <Link href="#">
              <Image src="/isotipo.svg" alt="isotipo ioio" width={33} height={23} />
            </Link>
            <p className="text-[#666666] text-lg font-bold mt-4">
              ¡Síguenos, no te pierdas lo más nuevo!
            </p>
            <div className="flex items-center gap-2 mt-4">
              <Link href="#" className="text-[#323BD9] hover:text-[#0D16B0]">
                <Facebook />
              </Link>
              <Link href="#" className="text-[#323BD9] hover:text-[#0D16B0]">
                <Instagram />
              </Link>
              <Link href="#" className="text-[#323BD9] hover:text-[#0D16B0]">
                <Twitter />
              </Link>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex flex-col">
              <span className="font-bold text-[#666666] mb-5">Link Útiles</span>
              <Link className="text-sm text-[#666666] hover:text-[#333333]" href="#">Aviso de Privacidad</Link>
              <Link className="text-sm text-[#666666] hover:text-[#333333] mt-2" href="#">Aviso de Privacidad</Link>
              <Link className="text-sm text-[#666666] hover:text-[#333333] mt-2" href="#">Aviso de Privacidad</Link>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[#666666] mb-5">Link Útiles</span>
              <Link className="text-sm text-[#666666] hover:text-[#333333]" href="#">Aviso de Privacidad</Link>
              <Link className="text-sm text-[#666666] hover:text-[#333333] mt-2" href="#">Aviso de Privacidad</Link>
              <Link className="text-sm text-[#666666] hover:text-[#333333] mt-2" href="#">Aviso de Privacidad</Link>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[#666666] mb-5">Link Útiles</span>
              <Link className="text-sm text-[#666666] hover:text-[#333333]" href="#">Aviso de Privacidad</Link>
              <Link className="text-sm text-[#666666] hover:text-[#333333] mt-2" href="#">Aviso de Privacidad</Link>
              <Link className="text-sm text-[#666666] hover:text-[#333333] mt-2" href="#">Aviso de Privacidad</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
