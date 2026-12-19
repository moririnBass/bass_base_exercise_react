import xLogo from "../../assets/xLogo.svg";

function Header() {
  return (
    <header className="bg-blue-700 body-font">
      <div className="text-white container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
        <div className="text-center md:text-left">
          <h1 className="text-lg font-bold">ベース指板 スケール・コード早見表</h1>
          <p className="text-sm">BassBaseExercise</p>
        </div>
        <a
          className="md:ml-auto h-5 w-5 inline-flex items-center border-0 focus:outline-none justify-center text-base mt-4 md:mt-0"
          href="https://x.com/kusakimoririn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={xLogo} className="logo react" alt="X（旧Twitter）@kusakimoririn" />
        </a>
      </div>
    </header>
  );
}

export default Header;
