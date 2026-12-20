export type QueuedMessage = {
    type: "queued";
}

export type GameStartMessage = {
    type: "game-start";
    gameId: string;
    yourSymbol: "X" | "O";
    opponentSymbol: "X" | "O";
    board: string[];
    currentTurn: "X" | "O";
}

export type GameOverMessage = {
    type: "game-over";
    gameId: string;
    result: string;
    board: string[];
    won: "won" | "lost" | "draw";
}

export type GameUpdateMessage = {
    type: "game-update";
    gameId: string;
    board: string[];
    currentTurn: "X" | "O";
}

export type OpponentDisconnectedMessage = {
    type: "oponent-disconnected";
    gameId: string;
}

export type ServerMessage = QueuedMessage | GameStartMessage |
    GameOverMessage | GameUpdateMessage | OpponentDisconnectedMessage;



