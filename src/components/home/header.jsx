import Logo from "../../images/logo-app-icon.png";

const Header = () => {
  return (
    <header className="w-full h-15 bg-brand flex justify-between items-center px-2 ">
      <div className="flex  gap-1 justify-center items-center">
        <img
          src={Logo}
          width={"20px"}
          height={"20px"}
          alt="app logo"
          className="w-10 h-10 "
        />

        <p className="text-creame text-lg font-bold">Kenicafe</p>
      </div>

      <button className="bg-creame text-brand text-sm p-2 rounded-lg font-bold border-none w-fit h-fit cursor-pointer  ">
        Suggest a Cafe
      </button>
    </header>
  );
};

export default Header;
