import { uploadFile } from "../services/authService";
import { useAuthStore } from "../store/authStore";

export default function FileUpload() {
  const token = useAuthStore((s) => s.accessToken);

  const handleUpload = async (e) => {
    const file = e.target.files[0];

    await uploadFile(file, token);

    alert("Uploaded!");
  };

  return (
    <input type="file" onChange={handleUpload} />
  );
}