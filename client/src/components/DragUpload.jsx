import { useDropzone } from "react-dropzone";
import { uploadFile } from "../services/authService";
import { useAuthStore } from "../store/authStore";

export default function DragUpload() {
  const token = useAuthStore((s) => s.accessToken);

  const onDrop = async (acceptedFiles) => {
    const file = acceptedFiles[0];

    await uploadFile(file, token);

    alert("Uploaded successfully!");
  };

  const { getRootProps, getInputProps } = useDropzone({ onDrop });

  return (
    <div
      {...getRootProps()}
      style={{
        border: "2px dashed #378ADD",
        padding: "40px",
        textAlign: "center",
      }}
    >
      <input {...getInputProps()} />
      <p>Drag & Drop files here</p>
    </div>
  );
}