"use client";
import { Button } from "./ui/button";
import { newsletterSubscription } from "@/app/actions/actions";
import { newsletterSchema } from "@/schema/formSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

const initialState = {
  email: "",
};

const NewsLetter = () => {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(newsletterSchema),
    mode: "onBlur",
    defaultValues: initialState,
  });

  const onSubmit = async (data: { email: string }) => {
    const result = await newsletterSubscription(data);
    if (result.success) {
      reset(initialState);
    } else {
      setError("email", { message: result.message });
    }
  };

  return (
    <section className="bg-background py-15">
      <div className="text-center mb-5">
        <h5 className="text-secondary-text text-size-m font-semibold">WANT THE LATEST NIGHT CLUB NEWS</h5>
        <p className="text-secondary-text font-semibold">
          Subscribe to our newsletter and never miss an <span className="text-active-nav">Event</span>
        </p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid md:grid-cols-[auto_auto] grid-cols-1 justify-center gap-4 items-end">
          <input {...register("email")} type="email" placeholder="Enter Your Email" className="border-b-2 border-white placeholder:text-secondary-text py-4 px-3 md:w-125 w-full text-secondary-text" />
          <Button variant="formButton" size="formButton" type="submit" className="text-secondary-text place-self-center">
            SUBSCRIBE
          </Button>
          {errors.email && <p className="text-red-500">{errors.email.message}</p>}
        </div>
      </form>
    </section>
  );
};

export default NewsLetter;
