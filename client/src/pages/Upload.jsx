import { useAuthStore } from "../store/authStore";
import { uploadFile } from "../services/authService";
import DragUpload from "../components/DragUpload";
import toast from "react-hot-toast";

export default function Upload() {
  const token = useAuthStore((s) => s.accessToken);

  const handleUpload = async (file) => {
    try {
      await uploadFile(file, token);
      toast.success("File uploaded successfully!");
    } catch (error) {
      toast.error("Upload failed");
    }
  };

  return (
    <div>
      <h2>Upload Files</h2>

      <DragUpload onUpload={handleUpload} />
    </div>
  );
}