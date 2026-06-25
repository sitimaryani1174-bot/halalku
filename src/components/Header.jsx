function Header({ title }) {
  return (
    <div className="bg-white shadow px-8 py-5 flex justify-between items-center">

      <div>

        <h2 className="text-3xl font-bold text-gray-800">
          {title}
        </h2>

        <p className="text-gray-500">
          Halalku by ZZONIX Cipta Solusi
        </p>

      </div>

      <div className="text-right">

        <p className="font-semibold">
          Manager
        </p>

        <p className="text-sm text-gray-500">
          Administrator
        </p>

      </div>

    </div>
  );
}

export default Header;