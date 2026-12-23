import Header from "../components/home/header";
import { Search } from "lucide-react";
import { FILTERS } from "../lib/constants";
import CafeCard from "../components/home/cafe-card";

const HomePage = () => {
  return (
    <>
      <Header />
      <main className="flex flex-col gap-6 py-3 px-3 bg-notebook-grid min-h-screen pt-12 sm:pl-8">
        <h1
          className="
            text-3xl/normal
             font-bold
            font-sans
          text-brand
            sm:text-5xl/normal 
            sm:w-5/10
            "
        >
          Find the right cafe, <br /> for your{" "}
          <span className="text-brand-500">current vibe</span>
        </h1>

        <form className="w-full flex justify-start items-center gap-2 ">
          <input
            type="text"
            placeholder="Search a cafe"
            className="w-9/10 h-13 border-2 border-brand text-lg p-2 rounded-xl outline-none text-brand font-medium"
          />

          <button className="w-13 h-13 rounded-xl text-creame bg-brand flex justify-center items-center cursor-pointer active:scale-90 ">
            <Search />
          </button>
        </form>
        <div className="w-full flex p-1 gap-2">
          {FILTERS.map((tag) => (
            <div className="bg-brand-100 text-brand-dark text-xs p-2 rounded-xl cursor-pointer sm:text-sm">
              {tag}
            </div>
          ))}
        </div>

        <section className="w-full flex flex-col">
          <CafeCard />
        </section>
      </main>
    </>
  );
};

export default HomePage;
