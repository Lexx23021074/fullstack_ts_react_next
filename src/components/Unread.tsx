interface unreadProps {
    username: string;
    unreadMessages: string[];
}

export default function Mailbox({ username, unreadMessages }:
    
    unreadProps) {
    return (
        <>
            <p>Hello {username}</p>
             <p>
                    {unreadMessages.length > 0
                ?`You have ${unreadMessages.length} unread messages`
                :" No unread messages "}
                </p>
        </>
    );
}