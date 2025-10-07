import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* ✅ Hero Section */}
      <section className="bg-background">
        <div className="container flex flex-col-reverse md:flex-row items-center justify-between w-full px-6 md:px-20 lg:px-36 py-10 md:py-16">
          {/* 🧀 Left Content */}
          <div className="text-center md:text-left mt-10 md:mt-0">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black">
              Super Delicious Pizza in <br />
              <span className="text-primary">Only 45 Minutes!</span>
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl mt-4 max-w-md sm:max-w-lg mx-auto md:mx-0 leading-snug text-muted-foreground">
              Enjoy a Free Meal if Your Order Takes More Than 45 Minutes!
            </p>

            <Button className="mt-6 text-base sm:text-lg rounded-full py-5 sm:py-7 px-6 sm:px-8 font-bold">
              Get your pizza now
            </Button>
          </div>

          {/* 🍕 Right Image */}
          <div className="flex justify-center md:justify-end">
            <Image
              alt="pizza-main"
              src="/pizza-main.png"
              width={400}
              height={400}
              priority
              className="w-64 sm:w-80 md:w-[400px] lg:w-[450px] h-auto 
               transition-transform duration-500 ease-in-out 
               hover:scale-110 hover:rotate-3 hover:drop-shadow-2xl"
            />
          </div>
        </div>
      </section>
    </>
  );
}
