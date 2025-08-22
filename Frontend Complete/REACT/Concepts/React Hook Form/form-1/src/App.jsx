import React from "react";
import { useForm } from "react-hook-form";
import "./App.css";

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors,isSubmitting},
  } = useForm();

  const onSubmit = async (data) => {
    console.log("Submitting...");
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log("Submitted:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label htmlFor="first">First Name:</label>
        <input
          type="text"
          id="first"
          {...register("firstname", {
            required: "First name is required",
            minLength: {
              value: 3,
              message: "Minimum 3 characters required",
            },
            maxLength: {
              value: 10,
              message: "Max 10 characters allowed",
            },
          })}
        />
        {errors.firstname && <p className="error">{errors.firstname.message}</p>}
      </div>
      <br />

      <div>
        <label htmlFor="middle">Middle Name:</label>
        <input
          type="text"
          id="middle"
          {...register("middlename", {
            required: "Middle name is required",
            minLength: {
              value: 3,
              message: "Minimum 3 characters required",
            },
            maxLength: {
              value: 10,
              message: "Max 10 characters allowed",
            },
          })}
        />
        {errors.middlename && <p className="error">{errors.middlename.message}</p>}
      </div>
      <br />

      <div>
        <label htmlFor="last">Last Name:</label>
        <input
          type="text"
          id="last"
          {...register("lastname", {
            required: "Last name is required",
            minLength: {
              value: 3,
              message: "Minimum 3 characters required",
            },
            maxLength: {
              value: 10,
              message: "Max 10 characters allowed",
            },
          })}
        />
        {errors.lastname && <p className="error">{errors.lastname.message}</p>}
      </div>
      <br />

      <div>
       <div>
          <button disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
      </div>

      </div>
    </form>
  );
}

export default App;
