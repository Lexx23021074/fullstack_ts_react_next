import { BiArchiveIn } from "react-icons/bi";
interface MailboxProps {
  username: string;
  messages: string[];
}

export default function Mailbox({ username, messages }: MailboxProps) {
  return (
    <>
      <p>Hello {username}</p>
      {messages.length > 0 ? (
        <>
          <p style={{ padding: "12px 16px", color: "red" }}>
            You have <BiArchiveIn />
            {messages.length} messages
          </p>
          <p>Check your inbox to read them!</p>
          <button>Open inbox </button>
        </>
      ) : (
        <p> No messages</p>
      )}
    </>
  );
}
