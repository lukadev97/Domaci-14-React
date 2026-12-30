import {useForm} from "react-hook-form";
import {EmailValidator} from "../Validators/EmailValidator";
import {PasswordValidator} from "../Validators/PasswordValidators";

const LoginForm = () => {
    const {
        register,
        handleSubmit,
        formState: {errors},
    } = useForm();

    const onSubmit = (data) => console.log(data);

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <input {...register("email",
                    EmailValidator
                )} type="email" placeholder="Unesite email"/>

                {errors.email && <p>{errors.email.message}</p>}

                <input  {...register("password",
                    PasswordValidator
                )} type="password" placeholder="Unesite lozinku"/>

                {errors.password && <p>{errors.password.message}</p>}

                <button type="submit">Login</button>
            </form>
        </>
    );
};

export default LoginForm;