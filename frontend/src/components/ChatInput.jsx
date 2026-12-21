import { Code2, FileText, Globe, ImageIcon, MessageSquare, Mic, Paperclip, Presentation, Send, X, Zap } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'
import sendMessage from '../features/sendMessage'
import { useDispatch, useSelector } from 'react-redux'
import { addMessage, setArtifacts, setIsLoading, setSelectedMessage } from '../redux/messageSlice'
import { createConverstion } from '../features/createConversation'
import { addConversations, setConvTitle, setSelectedConversations } from '../redux/conversationSlice'
import { setUserdata } from '../redux/userSlice'
import getCurrentUsers from '../features/getCurrentUser'
import api from '../utils/axios'

function ChatInput() {
  const [value, setValue] = useState("")
  const [selectedAgent, setSelectedAgent] = useState("Auto")
  const { selectedConversation } = useSelector((state) => state.conversation)
  const dispatch = useDispatch()
  const [selectedFile, setSelectFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const fileRef = useRef(null)

  useEffect(() => {
    if (!selectedFile || !selectedFile.type?.startsWith("image/")) {
      setPreviewUrl(null)
      return
    }
    const url = URL.createObjectURL(selectedFile)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [selectedFile])

  const removeSelectedFile = () => {
    setSelectFile(null)
    if (fileRef.current) {
      fileRef.current.value = ""
    }
  }
  const handleSendMessage = async () => {
    dispatch(setIsLoading(true))
    let conversation = selectedConversation

    if (!conversation) {
      const conv = await createConverstion()
      dispatch(setSelectedConversations(conv))
      dispatch(addConversations(conv))
      conversation = conv
    }

    const prompt = value.trim()
    if ((!prompt && !selectedFile) || !conversation?._id) return

    if (conversation.title === "New Chat") {
      try {
        const { data } = await api.post('/api/chat/update-conversation', {
          id: conversation._id,
          title: prompt
        })
        if (data?._id) {
          dispatch(setConvTitle({ conversationId: conversation._id, title: data.title || prompt }))
        }
      } catch (error) {
        console.log(error)
      }
    }

    const formData = new FormData()
    formData.append("prompt", prompt)
    formData.append("conversationId", conversation?._id)
    formData.append("agent", selectedAgent.toLowerCase())
    if (selectedFile) {
      formData.append("file", selectedFile)
    }

    dispatch(addMessage({ role: "user", content: prompt || `Uploaded ${selectedFile?.name}` }))
    setValue("")
    setSelectFile(null)
    if (fileRef.current) {
      fileRef.current.value = ""
    }

    const data = await sendMessage(formData)
    dispatch(setIsLoading(false))
    if (!data) return

    dispatch(setArtifacts(data.artifacts || []))
    if (data?.answer) {
      dispatch(addMessage({ role: "assistant", content: data.answer, images: data.images, artifacts: data.artifacts }))
    }

    const updatedUser = await getCurrentUsers()
    if (updatedUser) {
      dispatch(setUserdata(updatedUser))
    }
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      handleSendMessage()
    }
  }

  const agents = [
    {
      id: "auto",
      icon: Zap,
      label: "Auto"
    },
    {
      id: "chat",
      icon: MessageSquare,
      label: "Chat"
    },
    {
      id: "coding",
      icon: Code2,
      label: "Coding"
    },
    {
      id: "pdf",
      icon: FileText,
      label: "PDF"
    },
    {
      id: "ppt",
      icon: Presentation,
      label: "PPT"
    },
    {
      id: "vision",
      icon: ImageIcon,
      label: "vision"
    },
    {
      id: "search",
      icon: Globe,
      label: "Search"
    }
  ]

  return (
    <div className='w-full overflow-hidden px-3 md:px-5 py-4 border-t border-white/[0.06] bg-[#0d0f14]'>
      <div className='flex flex-col gap-2 bg-white/[0.03] border border-white/[0.07] rounded-2xl px-4 pt-3.5 pb-3'>

        <div className='flex w-[80%] gap-2 pr-2 flex-wrap'>
          {agents.map((agent) => {
            const isActive = selectedAgent === agent.label
            const Icon = agent.icon

            return (
              <button
                key={agent.id}
                type='button'
                onClick={() => setSelectedAgent(agent.label)}
                className={`flex-shrink-0 cursor-pointer inline-flex items-center justify-center gap-1.5 px-3 py-3 rounded-full text-xs font-medium border transition-all
                  ${isActive
                    ? 'bg-gradient-to-r from-indigo-500 to-violet-600 text-white border-transparent shadow-[0_1px_8px_rgba(99,102,241,.35)]'
                    : 'bg-white/[0.03] text-slate-400 border-white/[0.06] hover:bg-white/[0.07]'
                  }
                `}
              >
                <Icon
                  size={14}
                  className={isActive ? 'text-white' : 'text-slate-500'}
                />
                <span>{agent.label}</span>
              </button>
            )
          })}
        </div>

        {selectedFile && (
          <div className='mt-2 mb-1'>
            <div className='inline-flex max-w-full items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2'>
              {selectedFile.type === "application/pdf" ? (
                <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-500/10 border border-red-500/20'>
                  <FileText size={18} className='text-red-400' />
                </div>
              ) : previewUrl ? (
                <img
                  src={previewUrl}
                  alt={selectedFile.name}
                  className='h-10 w-10 shrink-0 rounded-lg object-cover border border-white/10'
                />
              ) : (
                <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.06]'>
                  <ImageIcon size={18} className='text-slate-400' />
                </div>
              )}

              <div className='min-w-0 max-w-[200px]'>
                <p className='truncate text-xs font-medium text-slate-200'>{selectedFile.name}</p>
                <p className='text-[11px] text-slate-500'>
                  {selectedFile.type === "application/pdf" ? "PDF" : "Image"} · {(selectedFile.size / 1024).toFixed(1)} KB
                </p>
              </div>

              <button
                type='button'
                onClick={removeSelectedFile}
                aria-label='Remove file'
                className='ml-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-white/[0.08] hover:text-white transition-colors cursor-pointer'
              >
                <X size={14} />
              </button>
            </div>
          </div>
        )}

        <textarea placeholder='Ask Anything...'
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          value={value}
          className='w-full bg-transparent outline-none resize-none text-[14px] text-slate-200 placeholder:text-slate-600 leading-relaxed [scrollbar-width:none] [$::-webkit-scrollbar]:hidden disabled:opacity-50'
          rows={3} />
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-1'>

            <input type="file" accept='.pdf,image/*' hidden ref={fileRef} onChange={(e) => {
              const file = e.target.files[0]
              if (file) {
                setSelectFile(file)
              }
            }} />

            <button className='flex items-center justify-center w-8 h-8 rounded-lg text-slate-600
             hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06]
             transition-all duration-150 bg-transparent cursor-pointer' onClick={() => fileRef.current.click()}>
              <Paperclip size={16} />
            </button>
            <button className='flex items-center justify-center w-8 h-8 rounded-lg text-slate-600
             hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06]
             transition-all duration-150 bg-transparent cursor-pointer'>
              <Mic size={16} />
            </button>
          </div>
          <button
            disabled={!value.trim() && !selectedFile}
            onClick={handleSendMessage}
            className={`flex items-center justify-center w-8 h-8 rounded-lg border-none cursor-pointer
           transition-all duration-150 ${value.trim() || selectedFile ? "bg-linear-to-br from-indigo-500 to-violet-700 hover:capacity-90 text-white" : "bg-white/[0.05] text-slate-600 cursor-not-allowed"}`}>
            <Send size={15} />
          </button>

        </div>
      </div>

    </div>
  )
}

export default ChatInput