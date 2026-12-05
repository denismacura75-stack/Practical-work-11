import { useForm } from "react-hook-form";
import "./index.css";

function App() {
  const {
    register,
    reset,
    formState: { errors },
    handleSubmit,
  } = useForm({
    mode: "onSubmit",
  });

  const onSubmit = (data) => {
    console.log(JSON.stringify(data));

    reset({
      login: "",
      firstName: "Пам'ятай",
      lastName: "Про курсову роботу",
    });
  };

  return (
    <div className="App">
      <h1>React Hook Form for IPZ</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Login */}
        <label>
          Login:
          <input
            {...register("login", {
              required: "Поле обов'язкове!",
              pattern: {
                value: /^[A-Za-z0-9]+$/,
                message:
                  " русский военный корабль иди...",
              },
            })}
          />
        </label>

        <div style={{ height: 40 }}>
          {errors?.login && (
            <p>{errors.login.message}</p>
          )}
        </div>

        {/* First Name */}
        <label>
          FirstName:
          <input
            {...register("firstName", {
              required:
                "Поле обов'язкове для заповнення!",
              minLength: {
                value: 5,
                message:
                  " Мінімальне значення 5",
              },
            })}
          />
        </label>

        <div style={{ height: 40 }}>
          {errors?.firstName && (
            <p>{errors.firstName.message}</p>
          )}
        </div>

        {/* Last Name */}
        <label>
          LastName:
          <input
            {...register("lastName", {
              required:
                "Поле обов'язкове для заповнення!",
              minLength: {
                value: 5,
                message:
                  " Мінімальне значення 5",
              },
              maxLength: {
                value: 25,
                message:
                  " Максимальне значення 25",
              },
            })}
          />
        </label>

        <div style={{ height: 40 }}>
          {errors?.lastName && (
            <p>{errors.lastName.message}</p>
          )}
        </div>

        <input type="submit" value="Відправити" />
      </form>
    </div>
  );
}

export default App;