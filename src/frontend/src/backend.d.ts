import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Message {
    content: string;
    role: string;
    timestamp: Time;
}
export interface Session {
    id: string;
    messages: Array<Message>;
    language: string;
    timestamp: Time;
}
export type Time = bigint;
export interface backendInterface {
    addMessage(sessionId: string, role: string, content: string): Promise<Array<Message>>;
    createSession(sessionId: string, language: string): Promise<Session>;
    getAllSessions(): Promise<Array<Session>>;
    getMessages(sessionId: string): Promise<Array<Message>>;
    getSession(sessionId: string): Promise<Session>;
    updateLanguage(sessionId: string, language: string): Promise<Session>;
}
