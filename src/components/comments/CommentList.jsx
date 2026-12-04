import CommentCard from "./CommentCard.jsx";


export default function CommentList({
  comments,
  newCommentId,
  isOwner,
  onDelete,
  deleting,
}) {

  if (comments.length === 0) {
    return (
      <p className="text-sm text-white/60">
        No comments yet. Be the first to leave a comment!
      </p>
    );
  }


  return (
    <ul className="flex flex-col gap-10">
      {comments.map((comment) => (
        <li
          key={comment.id}
          className={
            comment.id === newCommentId
              ? "comment-reveal"
              : ""
          }
        >
          <CommentCard
            comment={comment}
            isOwner={isOwner(comment.id)}
            onDelete={onDelete}
            deleting={deleting}
          />
        </li>
      ))}
    </ul>
  );
}