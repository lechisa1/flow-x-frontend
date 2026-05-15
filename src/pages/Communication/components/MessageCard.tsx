import React, { useState, useRef } from 'react';
import { Reply, Smile, Play, Pause, Check, CheckCheck } from 'lucide-react';
import { Message } from '../../../types/chattypes';
import { USER_DATA } from '../../Users/userData';
import { FileCard } from './FileCard';

interface MessageCardProps {
  msg: Message;
  onReply: (msg: Message) => void;
  onReact: (id: string, emoji: string) => void;
}

export const MessageCard: React.FC<MessageCardProps> = ({ msg, onReply, onReact }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  // u2 is the current user ID ('me')
  const me = USER_DATA.find(u => u.id === 'u2');
  const displayAvatar = msg.isMe ? me?.avatar : msg.avatar;
  const messageDate = new Date(msg.timestamp);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const emojis = ['👍', '❤️', '🔥', '😂', '😮', '🙏'];

  return (
    <div className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'} group/card font-jost mb-4`}>
      <div className={`flex items-start gap-3 max-w-[85%] sm:max-w-[75%] ${msg.isMe ? 'flex-row-reverse' : 'flex-row'}`}>
        
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 shadow-sm border border-slate-100 mt-1">
          <img 
            src={displayAvatar} 
            className="w-full h-full object-cover" 
            alt="avatar" 
            onError={(e) => { (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=User'; }}
          />
        </div>
        
        <div className="relative group">
          {/* Message Bubble */}
          <div className={`relative px-5 py-3.5 transition-all duration-200 shadow-sm ${
            msg.isMe 
              ? 'bg-[#DDE1EA] text-slate-900 rounded-2xl rounded-tr-none' 
              : 'bg-white border border-slate-200 rounded-2xl rounded-tl-none text-slate-800' 
          }`}>
            
            {/* Reply Preview */}
            {msg.replyToId && (
              <div className={`mb-3 p-2.5 rounded-xl text-[12px] flex items-center gap-2 border-l-4 ${
                msg.isMe ? 'bg-black/5 border-slate-400 text-slate-600' : 'bg-slate-50 border-slate-200 text-slate-500'
              }`}>
                <div className="truncate italic font-medium font-text">Replying to a message...</div>
              </div>
            )}

            {/* Voice Message */}
            {msg.voiceUrl && (
              <div className={`flex items-center gap-3 min-w-[220px] p-2 rounded-2xl ${msg.isMe ? 'bg-black/5' : 'bg-slate-50'}`}>
                <button 
                  onClick={toggleAudio}
                  className="p-3 rounded-full transition-transform active:scale-90 bg-[#143481] text-white"
                >
                  {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
                </button>
                <div className="flex-1 flex flex-col gap-1.5">
                  <div className={`h-1.5 w-full rounded-full overflow-hidden ${msg.isMe ? 'bg-slate-300' : 'bg-slate-200'}`}>
                    <div className="h-full w-1/3 rounded-full bg-[#143481]"></div>
                  </div>
                  <span className="text-[10px] font-text font-bold opacity-60">
                    0:12 / {msg.duration || "0:30"}
                  </span>
                </div>
                <audio 
                  ref={audioRef} 
                  src={msg.voiceUrl} 
                  onEnded={() => setIsPlaying(false)} 
                  className="hidden" 
                />
              </div>
            )}

            {/* Text */}
            {msg.text && (
              <div className="text-[15px] leading-relaxed font-text whitespace-pre-wrap">
                {msg.text}
              </div>
            )}
            
            {/* File */}
            {msg.file && (
              <div className="mt-2 min-w-[240px]">
                <FileCard 
                  name={msg.file.name}
                  extension={msg.file.name.split('.').pop() || 'file'}
                  url={msg.file.url}
                />
              </div>
            )}

            {/* Hover Action Menu */}
            <div className={`absolute top-0 ${msg.isMe ? '-left-20' : '-right-20'} opacity-0 group-hover/card:opacity-100 transition-all duration-200 flex items-center bg-white shadow-lg border border-slate-100 rounded-full p-1 z-30`}>
              <button 
                onClick={() => onReply(msg)} 
                className="p-2 hover:bg-slate-50 rounded-full text-slate-400 hover:text-[#143481]"
                title="Reply"
              >
                <Reply size={15} strokeWidth={2.5} />
              </button>
              <div className="relative">
                <button 
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)} 
                  className={`p-2 hover:bg-slate-50 rounded-full ${showEmojiPicker ? 'text-orange-400' : 'text-slate-400'}`}
                  title="React"
                >
                  <Smile size={15} strokeWidth={2.5} />
                </button>
                
                {showEmojiPicker && (
                  <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 bg-white shadow-2xl border border-slate-100 rounded-2xl p-2 flex gap-1 animate-in zoom-in-95 duration-100">
                    {emojis.map(emoji => (
                      <button 
                        key={emoji} 
                        onClick={() => { onReact(msg.id, emoji); setShowEmojiPicker(false); }} 
                        className="p-1.5 hover:bg-slate-50 rounded-lg text-lg hover:scale-125 transition-transform"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Reactions Overlay */}
            {msg.reactions && msg.reactions.length > 0 && (
              <div className={`flex flex-wrap gap-1 absolute -bottom-4 ${msg.isMe ? 'right-0' : 'left-0'} z-10`}>
                {msg.reactions.map((r, i) => (
                  <button 
                    key={i} 
                    onClick={() => onReact(msg.id, r.emoji)}
                    className="bg-white border border-slate-200 rounded-full px-2 py-0.5 flex items-center gap-1 shadow-sm hover:border-[#143481] transition-colors"
                  >
                    <span className="text-[12px]">{r.emoji}</span>
                    <span className="text-[10px] font-black text-[#143481]">{r.count}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Time and Date Meta - Consistent with ChatBubble */}
          <div className={`flex items-center gap-2 mt-2 ${msg.isMe ? 'justify-end pr-2' : 'justify-start pl-2'}`}>
            <span className="text-[9px] font-bold text-slate-400 capitalize tracking-tighter">
              {messageDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
            <span className="text-slate-200">•</span>
            <span className="text-[10px] font-black text-slate-400">
              {messageDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            {msg.isMe && (
              <div className="ml-1">
                {msg.isRead ? (
                  <CheckCheck size={12} className="text-blue-500" />
                ) : (
                  <Check size={12} className="text-slate-300" />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};