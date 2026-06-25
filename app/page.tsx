import Image from "next/image";

export default function Home() {
  return (
    <div>
      <header className="w-[100vw] h-[10vh] bg-black flex items-center  px-40 gap-120">
        <h1 className="font-bold text-3xl text-white  ">Matheus Camos</h1>
        <div className="text-white flex items-center justify-around gap-15">
          <a href="">home</a>
          <a href="">sobre</a>
          <a href="">thing</a>
          <a href="">service</a>
          <a href="">resume</a>
          <a href="">contant</a>
        </div>
      </header>
      <main className="w-[100vw] h-[70vh] flex ">
        <div className="w-[50%] h-[100%] flex flex-col items-start justify-center px-40 pt-40">
          <p>Ola pessoas</p>
          <h1 className="font-bold text-5xl">EU SOU UM PROGRAMADOR</h1>
          <p>seja bem-vindo ao meu ortiolio website</p>
          <h1 className="pt-20">
            <button className="w-[200px] h-[50px] bg-black rounded-2xl text-white">
              Saiba mais sobre mim
            </button>
          </h1>
          <h1 className="flex pt-20 text-3xl font-bold ">in</h1>
        </div>
        <div></div>
        <div className="w-[50%] h-[100%] pr-35 pt-10">
          <Image
            className="w-[40vw] h-[100vh]"
            src="/xurag.jpg"
            alt=""
            width={100}
            height={1200}
          />
        </div>
      </main>
      <>
      
      
      
      </>
    </div>
 
  );
}
