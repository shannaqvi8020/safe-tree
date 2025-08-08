
import { useLocation, Link } from "react-router-dom";

const NavigationSwitcher = () => {
  const location = useLocation();
  const isVersionA = location.pathname === "/version-a";

  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-white rounded-full shadow-lg border border-slate-200 p-1">
      <div className="flex gap-1">
        <Link
          to="/"
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            !isVersionA 
              ? 'bg-amber-600 text-white' 
              : 'text-slate-600 hover:text-slate-800 hover:bg-slate-50'
          }`}
        >
          Variation C - Neighborhood Warning Version
        </Link>
        <Link
          to="/version-a"
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            isVersionA 
              ? 'bg-amber-600 text-white' 
              : 'text-slate-600 hover:text-slate-800 hover:bg-slate-50'
          }`}
        >
          Variation A - Horror Story Version
        </Link>
      </div>
    </div>
  );
};

export default NavigationSwitcher;
