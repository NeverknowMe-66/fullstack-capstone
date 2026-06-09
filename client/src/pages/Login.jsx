import { useForm } from "react-hook-form";
import { loginUser } from "../services/authService";
import useAuthStore from "../store/authStore";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Login() {

 const navigate = useNavigate();

 const { login } = useAuthStore();

 const [loading,setLoading] = useState(false);

 const {
   register,
   handleSubmit,
   formState:{errors}
 } = useForm();

 const onSubmit = async(data)=>{

   try{

     setLoading(true);

     const res = await loginUser(data);

     login(
       res.data.user,
       res.data.token
     );

     toast.success("Welcome back");

     navigate("/dashboard");

   }catch(err){

     toast.error(
       err.response?.data?.message
     );

   }finally{

     setLoading(false);

   }
 };

 return (
   <div className="max-w-md mx-auto mt-20">

      <h1 className="text-3xl font-bold mb-6">
        Login
      </h1>

      <form
       onSubmit={handleSubmit(onSubmit)}
       className="space-y-4"
      >

       <input
        placeholder="Email"
        {...register("email")}
       />

       <input
        type="password"
        placeholder="Password"
        {...register("password")}
       />

       <button>
         Login
       </button>

      </form>

   </div>
 );
}