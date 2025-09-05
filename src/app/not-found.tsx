import Link from "next/link";
const NotFound = () => {
  return (
    <div>
      <div className="m-30">
        <h1 className="text-6xl font-sans">Page not found</h1>
        <p className="text-[19.6px] font-semibold font-sans">
          could not found the page you are looking for
        </p>
        <ul>
          <li>
            <Link
              href="/"
              className="text-[#ff0000] underline font-semibold font-sans"
            >
              back to home page
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default NotFound;
