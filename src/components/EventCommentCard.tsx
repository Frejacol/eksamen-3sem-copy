type CommentType = {
  id: number;
  eventId: number;
  name: string;
  content: string;
  date: string;
};

const EventCommentCard = ({ comment }: { comment: CommentType }) => {
  return (
    <div className="flex flex-col gap-2 mb-15">
      <div className="flex flex-row gap-2 text-secondary-text font-medium">
        <h5 className="text-size-s">
          {comment.name} <span className="p-1">-</span>
        </h5>
        <span className="text-accent">
          <h5>
            Posted{" "}
            {new Date(comment.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
              timeZone: "Europe/Copenhagen",
            })}
          </h5>
        </span>
      </div>
      <p className="text-primary-text">{comment.content}</p>
    </div>
  );
};

export default EventCommentCard;
