import React from "react";
import Nav from "../pages/Nav";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [show, setshow] = useState(false);
  const [firstname, setfirstname] = useState("");
  const [lastname, setlastname] = useState("");
  const [role, setrole] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const hamarnavigate = useNavigate();
  const [loading, setloading] = useState(false);
  const [err, seterror] = useState("");

  const Handlesubmit = async (e) => {
    e.preventDefault();
    setloading(true);
    seterror("");
    try {
      const res = await axios.post(
        "http://localhost:7000/auth/signup",
        {
          firstname,
          lastname,
          role,
          email,
          password,
        },
        { withCredentials: true }
      );
      hamarnavigate("/login");
      if (!res) {
        console.log("feiled to submit the data ...");
      }
    } catch (error) {
      console.log(error.response.data.message);
      seterror(error.response?.data?.message);
    } finally {
      setloading(false);
    }
  };

  return (
    <>
      <div className="h-[100vh] w-full bg-blue-400 flex justify-center items-center">
        <div className="h-[400px] w-[270px] bg-indigo-400 border-2  shadow-[0px_0px_15px_1px_black] hover:shadow-[0px_0px_20px_1.5px_black] hover:duration-400 rounded-t-[20px]">
          <p className="text-[30px]  ml-[40px] mt-[20px]">Signup</p>

          <p className="text-red-500 ml-[30px]">{err}</p>
          <form
            onSubmit={Handlesubmit}
            className="h-[300px] w-[270px] text-black  mt-[10px]"
          >
            <input
              type="text"
              placeholder="firstName"
              name="firstname"
              value={firstname}
              onChange={(e) => setfirstname(e.target.value)}
              className="text-black bg-indigo-300 h-[30px] w-[90%] rounded-md  pl-[20px] m-[10px] mt-[5px] "
            />
            <input
              type="text"
              placeholder="lastName"
              name="lastname"
              value={lastname}
              onChange={(e) => setlastname(e.target.value)}
              className="text-black bg-indigo-300 h-[30px] w-[90%] rounded-md  pl-[20px]   m-[10px] mt-[5px]"
            />
            <input
              type="text"
              placeholder="role"
              name="role"
              value={role}
              onChange={(e) => setrole(e.target.value)}
              className="text-black bg-indigo-300 h-[30px] w-[90%] rounded-md  pl-[20px] m-[10px] mt-[5px]"
            />
            <input
              type="email"
              placeholder="Email"
              name="email"
              value={email}
              onChange={(e) => setemail(e.target.value)}
              className="text-black bg-indigo-300 h-[30px] w-[90%] rounded-md  pl-[20px] m-[10px] mt-[5px]"
            />
            <div className="flex">
              <input
                type={show ? "text" : "password"}
                placeholder="password"
                name="password"
                value={password}
                onChange={(e) => setpassword(e.target.value)}
                className="text-black bg-indigo-300 h-[30px] w-[80%] rounded-md pl-[20px] m-[10px] mt-[5px] bg-amber-200 "
              />
              <button
                type="button"
                className="h-[30px] w-[40px] bg-amber-50 flex justify-center items-center mt-[5px] mr-[5px] rounded-[5px]"
                onClick={() => setshow((prev) => !prev)}
              >
                {show ? <Eye /> : <EyeOff />}
              </button>
            </div>
            <input
              type="submit"
              value={loading ? "loading.." : "submit"}
              placeholder="Signup"
              className="text-black bg-indigo-800 h-[30px] w-[90%] rounded-md  m-[10px] mt-[5px] cursor-pointer hover:duration-500 hover:bg-black hover:text-white "
            />
            <p className="mb-[200px] text-black ml-[20px]">
              Already have an account?
              <Link
                to="/login"
                className="text-red-700 h-[40px] w-[400px] bg-indigo-100 rounded-[4px]"
              >
                login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
export default Signup;

//now i am going to writng the code in which
