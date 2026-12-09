export interface MessageProps {
    id: string;
    conversationId: string;
    senderId: string;
    body: string;
    images: string[];
    created_at: string;
    date_created_at: string;
    time_created_at: string;
    readAt: string | null;
}

export interface MessageType {
    hasMore: boolean;
    messages: MessageProps[];
}