import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import axios from "axios";
function Login() {
  const [show, setshow] = useState(false);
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
        "http://localhost:7000/auth/login",
        { email, password },
        { withCredentials: true }
      );
      if (!res.data.message) {
        console.log("feild to send the data");
      }
      hamarnavigate("/");
      console.log("data send succesfully ...");
    } catch (error) {
      console.log(error.response?.data?.message);
      seterror(error.response?.data?.message);
    } finally {
      setloading(false);
    }
  };
  return (
    <>
      <div className="h-[100vh] w-full bg-blue-400 flex justify-center items-center">
        <div className="h-[300px] w-[270px] bg-indigo-400 border-2  shadow-[0px_0px_15px_1px_black] hover:shadow-[0px_0px_20px_1.5px_black] hover:duration-400 rounded-[20px]">
          <p className="text-[30px]  ml-[40px] mt-[20px]">Login</p>
          <p className="text-red-500 ml-[30px]">{err}</p>

          <form
            onSubmit={Handlesubmit}
            className="h-[300px] w-[270px] text-black  mt-[10px]"
          >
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
              value={loading ? "loading..." : "submit"}
              disabled={loading}
              placeholder="Signup"
              className="text-black bg-indigo-800 h-[30px] w-[90%] rounded-md  m-[10px] mt-[5px] cursor-pointer hover:duration-500 hover:bg-black hover:text-white "
            />
            <p className="mb-[200px] text-black mb-6 ml-[20px]">
              Already have an account?
              <Link
                to="/signup"
                className="text-red-700 h-[40px] w-[400px] bg-indigo-100 rounded-[4px]"
              >
                signup
              </Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}

export default Login;

///now i am going to writng the code in which if the statttrutext password
