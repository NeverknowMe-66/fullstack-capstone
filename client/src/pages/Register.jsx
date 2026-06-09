import { useForm } from "react-hook-form";
import PasswordStrength from "../components/PasswordStrength";
import { useState } from "react";
import { registerUser } from "../services/authService";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Register() {

 const navigate = useNavigate();

 const [password,setPassword] = useState("");

 const {
   register,
   handleSubmit,
   watch,
   formState:{errors}
 } = useForm();

 const onSubmit = async(data)=>{

   try{

      await registerUser(data);

      toast.success(
        "Account created"
      );

      navigate("/login");

   }catch{

      toast.error(
        "Registration failed"
      );

   }
 };

 return (

 <div className="max-w-md mx-auto mt-20">

  <h1 className="text-3xl font-bold mb-6">
   Register
  </h1>

  <form
   onSubmit={handleSubmit(onSubmit)}
   className="space-y-4"
  >

   <input
    placeholder="Full Name"
    {...register("name")}
   />

   <input
    placeholder="Email"
    {...register("email")}
   />

   <input
    type="password"
    placeholder="Password"
    {...register("password",{
      onChange:(e)=>
        setPassword(e.target.value)
    })}
   />

   <PasswordStrength
      password={password}
   />

   <input
    type="password"
    placeholder="Confirm Password"
    {...register("confirmPassword",{
      validate:(value)=>
      value===watch("password")
    })}
   />

   <button>
     Create Account
   </button>

  </form>

 </div>

 );
}