"use client";
import FormInput from "./FormInput";
import FormTextArea from "./FormTextArea";
import { sendCommentInfo } from "@/app/actions/actions";
import { SubmitHandler, useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { commentSchema } from "@/schema/formSchema";
import { useState } from "react";
import { Button } from "./ui/button";
import SectionSubTitle from "./SectionSubTitle";
import EventCommentCard from "./EventCommentCard";

type CommentType = {
  id: number;
  eventId: number;
  name: string;
  content: string;
  date: string;
};

type CommentForm = z.infer<typeof commentSchema>;

const initialState = {
  name: "",
  email: "",
  content: "",
};

const EventCommentSection = ({
  eventId,
  comments,
}: {
  eventId: number;
  comments: CommentType[];
}) => {
  const [serverMessage, setServerMessage] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CommentForm>({
    resolver: zodResolver(commentSchema),
    mode: "onBlur",
    defaultValues: initialState,
  });

  const onSubmit: SubmitHandler<CommentForm> = async (data) => {
    const result = await sendCommentInfo(data, eventId);
    setServerMessage(result.message);
    if (result.success) reset(initialState);
  };

  return (
    <section className="mb-20">
      <SectionSubTitle
        title={`${comments.length} ${comments.length === 1 ? "COMMENT" : "COMMENTS"}`}
      />
      {comments.map((comment) => (
        <EventCommentCard key={comment.id} comment={comment} />
      ))}

      <SectionSubTitle title="LEAVE A COMMENT" />

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col md:flex-row gap-5">
          <div className="flex flex-col flex-1">
            <FormInput
              {...register("name")}
              type="text"
              placeholder="Your name"
            />
            {errors.name && (
              <div className="text-red-500">{errors.name.message}</div>
            )}
          </div>

          <div className="flex flex-col flex-1">
            <FormInput
              {...register("email")}
              type="email"
              placeholder="Your email"
            />
            {errors.email && (
              <div className="text-red-500">{errors.email.message}</div>
            )}
          </div>
        </div>
        <FormTextArea {...register("content")} placeholder="Your comment" />
        {errors.content && (
          <div className="text-red-500">{errors.content.message}</div>
        )}
        <Button
          disabled={isSubmitting}
          variant="formButton"
          size="formButton"
          type="submit"
        >
          {isSubmitting ? "Sending.." : "SEND"}
        </Button>
        {serverMessage && <p className="text-white mt-3">{serverMessage}</p>}
      </form>
    </section>
  );
};

export default EventCommentSection;
