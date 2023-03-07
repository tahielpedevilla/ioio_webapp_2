import Image from "next/image";

const ItemCardPrimary = ({ name, image, price, brand }) => {
  return (
    <div className='bg-[FCFCFC] w-[250px]'>
      {image && <Image
        className=' object-cover w-[full] h-[250px] rounded-xl'
        src={image}
        alt={"image" + name}
        width={250}
        height={250}
      />}
      <div className='mt-2 flex flex-col'>
        <p className='text-black text-base font-bold '>
          {price}
        </p>
        <p className='text-black text-sm font-normal mt-[2px]'>{name}</p>
        <p className='text-[#666666] text-xs font-normal mt-[2px]'>
          {brand}
        </p>
      </div>
    </div>
  );
};

export default ItemCardPrimary;
