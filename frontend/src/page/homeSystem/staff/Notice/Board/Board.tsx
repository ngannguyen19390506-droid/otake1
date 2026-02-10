import { useState } from "react";
import { CommentDetail } from "./CommentDetail";
import { PostDetail } from "./PostDetail";
import { PostList } from "./PostList";

interface Comment {
  key: string;
  id: string;
  title: string;
  role: string;
  time: string;
  read: number;
}

const Board = ({ onChangeTitle, setBoardTitle, setIsImportant }: any) => {
  const [part, setPart] = useState("PostList");
  const [postId, setPostId] = useState(null);
  const [detailType, setDetailType] = useState("");
  const [titleNotice, setTitleNotice] = useState("");
  const [replyTo, setReplyTo] = useState(null);

  const choosePart = () => {
    switch (part) {
      case "PostList":
        onChangeTitle("掲示板");
        setBoardTitle("掲示板");
        return (
          <PostList
            setPart={setPart}
            setPostId={setPostId}
            part={part}
            setDetailType={setDetailType}
            setReplyTo={setReplyTo}
          />
        );
      case "PostDetail":
        if (postId) {
          onChangeTitle("Re:◯◯◯◯ついての連絡");
          setBoardTitle("Re:◯◯◯◯ついての連絡");
        } else {
          onChangeTitle("掲示板　親スレッド投稿");
          setBoardTitle("掲示板　親スレッド投稿");
        }
        return (
          <PostDetail
            setPart={setPart}
            detailType={detailType}
            replyTo={replyTo}
            postId={postId}
          />
        );
      case "CommentDetail":
        onChangeTitle(`${titleNotice}`);
        setBoardTitle(`${titleNotice}`);
        return (
          <CommentDetail
            setPart={setPart}
            postId={postId}
            setDetailType={setDetailType}
            setReplyTo={setReplyTo}
            setTitleNotice={setTitleNotice}
            setIsImportant={setIsImportant}
          />
        );
      default:
        break;
    }
  };

  return <>{choosePart()}</>;
};

export { Board };

export type { Comment };
