import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { createItem } from "../services/authService";
import { useAuthStore } from "../store/authStore";

export default function CreateItem() {
  const token = useAuthStore((s) => s.accessToken);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await createItem(data, token);
      toast.success("Item created successfully!");
      reset(); // clear form after success
    } catch (error) {
      toast.error("Failed to create item");
    }
  };

  return (
    <div>
      <h2>Create Item</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          placeholder="Title"
          {...register("title", { required: "Title is required" })}
        />
        {errors.title && <p>{errors.title.message}</p>}

        <textarea
          placeholder="Description"
          {...register("description")}
        />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Save"}
        </button>
      </form>
    </div>
  );
}