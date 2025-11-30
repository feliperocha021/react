import { useForm, type SubmitHandler } from "react-hook-form"

interface FormData {
  name: string;
  email: string;
  password: string;
}

const HookFormDraft = () => {
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting } 
  } = useForm<FormData>();

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    console.log(data);
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }

  return (
    <div className="w-screen h-screen bg-black text-white rounded-b-lg flex justify-center items-center">
      <form className="w-100 flex flex-col justify-center gap-4 border rounded-4xl h-100" onSubmit={handleSubmit(onSubmit)}>
        <div className="p-1 flex flex-col">
          <label htmlFor="name">Name:</label>
          <input className="border w-full" type="text" id="name" {...register("name", { 
            required: "Name is required" })}
          />
          {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        </div>
        <div className="p-1 flex flex-col">
          <label htmlFor="email">Email:</label>
          <input className="border w-full" type="email" id="email" {...register("email", { 
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email address",
            }
          })}
          />
          {errors.email && <p className="text-red-500">{errors.email.message}</p>}
        </div>
        <div className="p-1 flex flex-col">
          <label htmlFor="password">Password:</label>
          <input className="border w-full" type="password" id="password" {...register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password must be at least 8 characters",
            }
          })}
          />
          {errors.password && <p className="text-red-500">{errors.password.message}</p>}
        </div>
        <button className="transform self-center w-1/2 mt-2 border rounded-md " type="submit" disabled={isSubmitting}>{isSubmitting ? "Loading" : "Submit"}</button>
      </form>
    </div>
  )
}

export default HookFormDraft