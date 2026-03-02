import Map "mo:core/Map";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Order "mo:core/Order";

actor {
  type Message = {
    role : Text; // "user" or "assistant"
    content : Text;
    timestamp : Time.Time;
  };

  module Message {
    public func compare(message1 : Message, message2 : Message) : Order.Order {
      switch (Text.compare(message1.role, message2.role)) {
        case (#equal) { Int.compare(message1.timestamp, message2.timestamp) };
        case (order) { order };
      };
    };
  };

  type Session = {
    id : Text;
    language : Text;
    timestamp : Time.Time;
    messages : [Message];
  };

  module Session {
    public func compare(session1 : Session, session2 : Session) : Order.Order {
      switch (Text.compare(session1.id, session2.id)) {
        case (#equal) { Int.compare(session1.timestamp, session2.timestamp) };
        case (order) { order };
      };
    };
  };

  let sessions = Map.empty<Text, Session>();

  public shared ({ caller }) func createSession(sessionId : Text, language : Text) : async Session {
    if (sessions.containsKey(sessionId)) { Runtime.trap("Session already exists") };

    let newSession : Session = {
      id = sessionId;
      language;
      timestamp = Time.now();
      messages = [];
    };

    sessions.add(sessionId, newSession);
    newSession;
  };

  public shared ({ caller }) func addMessage(sessionId : Text, role : Text, content : Text) : async [Message] {
    switch (sessions.get(sessionId)) {
      case (?session) {
        let newMessage : Message = {
          role;
          content;
          timestamp = Time.now();
        };
        let updatedMessages = session.messages.concat([newMessage]);
        let updatedSession : Session = {
          id = session.id;
          language = session.language;
          timestamp = session.timestamp;
          messages = updatedMessages;
        };
        sessions.add(sessionId, updatedSession);
        updatedMessages;
      };
      case (null) { Runtime.trap("Session not found") };
    };
  };

  public query ({ caller }) func getSession(sessionId : Text) : async Session {
    switch (sessions.get(sessionId)) {
      case (?session) { session };
      case (null) { Runtime.trap("Session not found") };
    };
  };

  public shared ({ caller }) func updateLanguage(sessionId : Text, language : Text) : async Session {
    switch (sessions.get(sessionId)) {
      case (?session) {
        let updatedSession : Session = {
          id = session.id;
          language;
          timestamp = session.timestamp;
          messages = session.messages;
        };
        sessions.add(sessionId, updatedSession);
        updatedSession;
      };
      case (null) { Runtime.trap("Session not found") };
    };
  };

  public query ({ caller }) func getMessages(sessionId : Text) : async [Message] {
    switch (sessions.get(sessionId)) {
      case (?session) { session.messages.sort() };
      case (null) { Runtime.trap("Session not found") };
    };
  };

  public query ({ caller }) func getAllSessions() : async [Session] {
    sessions.values().toArray().sort();
  };
};
