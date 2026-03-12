import Image from "next/image"

interface WorersProps {
    imgUrl: string,
    nameAndSurname: string,
    ocupation: string,
    linkToX: string,
    linkToInst: string,
    linkToIn: string,
}

export default function Workers({imgUrl, nameAndSurname, ocupation, linkToX, linkToInst, linkToIn}: WorersProps) {
    return (
      <div className="max-w-92 flex flex-col">
        <div className="mb-8">
        <Image src={imgUrl} alt="worker" width={370} height={430}></Image>
        </div>
        <h2 className="font-bold text-3xl">{nameAndSurname}</h2>
        <span>{ocupation}</span>
        <div className="flex gap-4">
            <a href={linkToX}>
                <Image src={"/img/media/Icon-Twitter.png"} alt="Link to teitter" width={24} height={24}></Image>
            </a>
            <a href={linkToInst}>
            <Image src={"/img/media/Icon-instagram.png"} alt="Link to teitter" width={24} height={24}></Image>
            </a>
            <a href={linkToIn}>
            <Image src={"/img/media/Icon-Linkedin.png"} alt="Link to teitter" width={24} height={24}></Image>
            </a>
        </div>
      </div>
    );
  }