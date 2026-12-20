export type JoinQueueMessage = {
    type: "join-queue";
}

export type MoveMessage = {
    type: "move";
    gameId: string;
    indexClicked: number;
}

export type ClientMessage = MoveMessage | JoinQueueMessage;