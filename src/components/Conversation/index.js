import React from "react";
import { Stack, Box } from "@mui/material";
import Header from "./Header";
import ConversationWrapper from "./ConversationWrapper";

const Conversation = ({ 
  chat, 
  onBack, 
  user, 
  messagesMap, 
  setMessagesMap, 
  chats, 
  setChats 
}) => {
  if (!chat) return null;

  return (
    <Stack height="100%" width="100%">
      {/* Uncomment if you want to use Header */}
      {/* <Header chat={chat} onBack={onBack} /> */}
      
      <Box sx={{ flexGrow: 1, overflowY: "auto" }}>
        <ConversationWrapper 
          chat={chat} 
          user={user}
          messagesMap={messagesMap}
          setMessagesMap={setMessagesMap}
          chats={chats}
          setChats={setChats}
        />
      </Box>
    </Stack>
  );
};

export default Conversation;