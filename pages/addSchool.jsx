import { useForm } from "react-hook-form";
import { useState } from "react";

export default function AddSchool() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [message, setMessage] = useState("");

  const onSubmit = async (data) => {
    try {
      const imageFile = data.image?.[0];
      const imagePath = imageFile
        ? `/schoolImages/${imageFile.name}`
        : "/schoolImages/default.jpg";

      // send data to backend api
      const res = await fetch("/api/addSchool", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          image: imagePath,
        }),
      });

      if (res.ok) {
        setMessage("School added successfully");
      } else {
        setMessage("Error adding school.");
      }
    } catch (error) {
      console.log(error);
      setMessage("Something went wrong");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white text-black shadow rounded mt-8">
      <h1 className="text-2xl font-bold mb-4 text-center">Add School</h1>

      {/* form start */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* School Name */}
        <div>
          <input
            {...register("name", { required: true })}
            placeholder="School Name"
            className="w-full border p-2 rounded"
          />
          {errors.name && (
            <p className="text-red-500">School name is required</p>
          )}
        </div>

        {/* Address */}
        <div>
          <input
            {...register("address", { required: true })}
            placeholder="Address"
            className="w-full border p-2 rounded"
          />
          {errors.address && (
            <p className="text-red-500">Address is required</p>
          )}
        </div>

        {/* City */}
        <div>
          <input
            {...register("city", { required: true })}
            placeholder="City"
            className="w-full border p-2 rounded"
          />
          {errors.city && <p className="text-red-500">City is required</p>}
        </div>

        {/* State */}
        <div>
          <input
            {...register("state", { required: true })}
            placeholder="State"
            className="w-full border p-2 rounded"
          />
          {errors.state && <p className="text-red-500">State is required</p>}
        </div>

        {/* Contact */}
        <div>
          <input
            type="tel"
            {...register("contact", {
              required: true,
              pattern: /^[0-9]{10}$/, // only 10 digit number
            })}
            placeholder="Contact Number"
            className="w-full border p-2 rounded"
          />
          {errors.contact && (
            <p className="text-red-500">Valid 10 digit number required</p>
          )}
        </div>

        {/* Email */}
        <div>
          <input
            type="email"
            {...register("email_id", { required: true })}
            placeholder="Email"
            className="w-full border p-2 rounded"
          />
          {errors.email_id && (
            <p className="text-red-500">Valid email is required</p>
          )}
        </div>

        {/* Image Upload */}
        <div>
          <input
            type="file"
            {...register("image", { required: true })}
            className="w-full"
          />
          {errors.image && <p className="text-red-500">Image is required</p>}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-blue-500 text-white w-full p-2 rounded hover:bg-blue-600"
        >
          Add School
        </button>
      </form>

      {/* Success/Error Message */}
      {message && <p className="mt-4 text-center">{message}</p>}
    </div>
  );
}
