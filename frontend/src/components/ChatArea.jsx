import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ChatInput from "./ChatInput";
import MessageList from "./MessageList";
import Nav from "./Nav";
import getMessage from "../features/getMessage";
import { setArtifacts, setMessages } from "../redux/messageSlice";

function ChatArea() {
  const {selectedConversation} = useSelector((state) => state.conversation)
  const {messages} = useSelector((state) => state.message)
  const dispatch = useDispatch()
  useEffect(()=>{
    const getMess = async()=>{
      if(selectedConversation){
        if(selectedConversation.title=="New Chat"){
          dispatch(setMessages([]))
          dispatch(setArtifacts([]))
          return
        }
        const data = await getMessage(selectedConversation?._id)
        dispatch(setMessages(data))
        const latestArtifactsMessage = [...data].reverse().find(msg => msg.artifacts && msg.artifacts.length > 0)
        dispatch(setArtifacts(latestArtifactsMessage?.artifacts || []))
      }
      
    }
    getMess()
  },[dispatch, selectedConversation?._id])

  return (
    <div className='min-w-0 flex-1 flex flex-col h-screen overflow-hidden'>
      <Nav/>
      <MessageList/>
      <ChatInput/>
    </div>
  )
}

export default ChatArea;
