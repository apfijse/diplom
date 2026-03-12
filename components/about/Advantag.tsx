import Image from "next/image"

interface AdvantagProps {
    imgUrl: string,
    text: string,
    title: string
}

export default function Advantag({ imgUrl, title, text }: AdvantagProps) {
  return (
    <div className="">
      <div className="flex flex-col items-center text-[14px] xl:text-[16px]">
        <div className="rounded-full bg-gray-500 w-20 h-20 flex justify-center items-center mb-6">
          <div className="rounded-full bg-black w-14 h-14 flex justify-center items-center">
            <Image src={imgUrl} alt="фото" width={40} height={40}></Image>
          </div>
        </div>
        <span className="font-bold text-[18px] text-center">
          {text}
        </span>
        <span className="text-center">{title}</span>
      </div>
    </div>
  );
}
