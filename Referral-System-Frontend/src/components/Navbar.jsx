
import { useEffect, useState } from "react";
import defaultDp from "../assets/defaultDp.webp";
import { useNavigate } from "react-router-dom";

export const Navbar = () => {
  const [token, setToken] = useState({ access: "", refresh: "" });
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate=useNavigate()

  useEffect(()=>{
  const {accessToken,refreshToken}=JSON.parse(localStorage.getItem("tokens"))
  setToken({...token,access:accessToken,refresh:refreshToken})
  },[])

  
  function handlelogout() {
    localStorage.removeItem("user");
    localStorage.removeItem("tokens");
    setToken({ access: "", refresh: "" })
    navigate("/login", { replace: true })
  }



  return (
    <nav className="py-5 px-10 flex justify-between items-center bg-white shadow">
      <h1 className="text-2xl font-bold text-blue-600">Referral System</h1>
      <div className="flex items-center gap-3">
        <img src={defaultDp} alt="User" className="w-10 h-10 rounded-full" />
        <h3>{user.name || "Guest"}</h3>
        <button
          onClick={handlelogout}
          className="bg-red-500 text-white px-3 py-1 rounded hover:cursor-pointer"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};
