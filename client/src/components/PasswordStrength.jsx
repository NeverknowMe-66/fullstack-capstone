export default function PasswordStrength({
  password
}) {

 let strength = 0;

 if(password.length > 7) strength++;
 if(/[A-Z]/.test(password)) strength++;
 if(/[0-9]/.test(password)) strength++;
 if(/[!@#$%^&*]/.test(password)) strength++;

 return (
  <div className="mt-2">

   <div className="flex gap-1">

    {[1,2,3,4].map(level=>(
      <div
        key={level}
        className={`
        h-2 flex-1 rounded
        ${level <= strength
          ? "bg-green-500"
          : "bg-gray-200"}
        `}
      />
    ))}

   </div>

   <p className="text-xs mt-1">
      Strength: {strength}/4
   </p>

  </div>
 );
}