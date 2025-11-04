import { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Monitor, 
  MonitorOff, 
  Phone, 
  Users, 
  MessageSquare,
  Settings,
  Maximize,
  Grid3x3,
  X,
  Send
} from 'lucide-react';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';

interface VideoCallProps {
  classId: string;
  userRole: 'user' | 'trainer' | 'admin';
  onLeave: () => void;
}

interface Participant {
  id: string;
  name: string;
  role: 'trainer' | 'user';
  isAudioOn: boolean;
  isVideoOn: boolean;
}

interface ChatMessage {
  id: string;
  sender: string;
  message: string;
  timestamp: string;
}

export function VideoCall({ classId, userRole, onLeave }: VideoCallProps) {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [viewMode, setViewMode] = useState<'speaker' | 'grid'>('speaker');
  const [callDuration, setCallDuration] = useState(0);
  
  const videoRef = useRef<HTMLVideoElement>(null);

  // Mock participants
  const [participants, setParticipants] = useState<Participant[]>([
    { id: '1', name: 'Sarah Johnson (Trainer)', role: 'trainer', isAudioOn: true, isVideoOn: true },
    { id: '2', name: 'John Doe', role: 'user', isAudioOn: true, isVideoOn: true },
    { id: '3', name: 'Emma Smith', role: 'user', isAudioOn: true, isVideoOn: false },
    { id: '4', name: 'Mike Wilson', role: 'user', isAudioOn: false, isVideoOn: true },
  ]);

  // Mock chat messages
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', sender: 'Sarah Johnson', message: 'Welcome everyone! Let\'s start with some breathing exercises.', timestamp: '10:00 AM' },
    { id: '2', sender: 'John Doe', message: 'Ready!', timestamp: '10:01 AM' },
  ]);

  // Timer for call duration
  useEffect(() => {
    const interval = setInterval(() => {
      setCallDuration((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Initialize camera
  useEffect(() => {
    const initCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: true, 
          audio: true 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing media devices:', error);
      }
    };
    
    initCamera();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      setMessages([
        ...messages,
        {
          id: Date.now().toString(),
          sender: 'You',
          message: chatMessage,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setChatMessage('');
    }
  };

  const handleLeaveCall = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    onLeave();
  };

  return (
    <div className="h-screen bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div>
              <h2 className="text-white">Morning Vinyasa Flow</h2>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <span className="flex items-center gap-1">
                  <span className="flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                  </span>
                  LIVE
                </span>
                <span>•</span>
                <span>{formatDuration(callDuration)}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {participants.length} participants
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setViewMode(viewMode === 'speaker' ? 'grid' : 'speaker')}
              className="bg-gray-700 border-gray-600 text-white hover:bg-gray-600"
            >
              <Grid3x3 className="w-4 h-4 mr-2" />
              {viewMode === 'speaker' ? 'Grid View' : 'Speaker View'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Video Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Video Grid */}
        <div className="flex-1 p-4">
          {viewMode === 'speaker' ? (
            <div className="h-full space-y-4">
              {/* Main Speaker */}
              <div className="h-[calc(100%-120px)] bg-gray-800 rounded-lg overflow-hidden relative">
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                {!isVideoOn && (
                  <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-24 h-24 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-white text-3xl">SJ</span>
                      </div>
                      <p className="text-white">Sarah Johnson</p>
                    </div>
                  </div>
                )}
                <div className="absolute bottom-4 left-4 bg-black/50 px-3 py-1 rounded">
                  <p className="text-white text-sm">Sarah Johnson (Trainer)</p>
                </div>
                {userRole === 'trainer' && (
                  <Badge className="absolute top-4 right-4 bg-purple-600">
                    You're presenting
                  </Badge>
                )}
              </div>

              {/* Participant Thumbnails */}
              <div className="grid grid-cols-4 gap-2 h-28">
                {participants.slice(1).map((participant) => (
                  <div
                    key={participant.id}
                    className="bg-gray-800 rounded-lg overflow-hidden relative"
                  >
                    <div className="w-full h-full flex items-center justify-center">
                      {participant.isVideoOn ? (
                        <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-500" />
                      ) : (
                        <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm">
                            {participant.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="absolute bottom-1 left-1 bg-black/50 px-2 py-0.5 rounded text-xs text-white">
                      {participant.name.split(' ')[0]}
                    </div>
                    {!participant.isAudioOn && (
                      <MicOff className="absolute top-1 right-1 w-4 h-4 text-red-500" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-4 h-full">
              {participants.map((participant, index) => (
                <div
                  key={participant.id}
                  className="bg-gray-800 rounded-lg overflow-hidden relative"
                >
                  {index === 0 && isVideoOn ? (
                    <video
                      ref={index === 0 ? videoRef : null}
                      autoPlay
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : participant.isVideoOn ? (
                    <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center">
                        <span className="text-white text-2xl">
                          {participant.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 bg-black/50 px-3 py-1 rounded">
                    <p className="text-white text-sm">{participant.name}</p>
                  </div>
                  {!participant.isAudioOn && (
                    <MicOff className="absolute top-3 right-3 w-5 h-5 text-red-500" />
                  )}
                  {participant.role === 'trainer' && (
                    <Badge className="absolute top-3 left-3 bg-purple-600">
                      Trainer
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Chat Panel */}
        {showChat && (
          <div className="w-80 bg-gray-800 border-l border-gray-700 flex flex-col">
            <div className="p-4 border-b border-gray-700 flex items-center justify-between">
              <h3 className="text-white">Chat</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowChat(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div key={msg.id} className="space-y-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm text-purple-400">{msg.sender}</span>
                      <span className="text-xs text-gray-500">{msg.timestamp}</span>
                    </div>
                    <p className="text-sm text-gray-300">{msg.message}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="p-4 border-t border-gray-700">
              <div className="flex gap-2">
                <Input
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type a message..."
                  className="bg-gray-700 border-gray-600 text-white placeholder:text-gray-400"
                />
                <Button 
                  onClick={handleSendMessage}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Control Bar */}
      <div className="bg-gray-800 border-t border-gray-700 px-6 py-4">
        <div className="flex items-center justify-center gap-3">
          <Button
            variant="outline"
            size="lg"
            onClick={() => setIsAudioOn(!isAudioOn)}
            className={`rounded-full w-12 h-12 p-0 ${
              isAudioOn
                ? 'bg-gray-700 hover:bg-gray-600 border-gray-600'
                : 'bg-red-600 hover:bg-red-700 border-red-600'
            }`}
          >
            {isAudioOn ? (
              <Mic className="w-5 h-5 text-white" />
            ) : (
              <MicOff className="w-5 h-5 text-white" />
            )}
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={() => setIsVideoOn(!isVideoOn)}
            className={`rounded-full w-12 h-12 p-0 ${
              isVideoOn
                ? 'bg-gray-700 hover:bg-gray-600 border-gray-600'
                : 'bg-red-600 hover:bg-red-700 border-red-600'
            }`}
          >
            {isVideoOn ? (
              <Video className="w-5 h-5 text-white" />
            ) : (
              <VideoOff className="w-5 h-5 text-white" />
            )}
          </Button>

          {userRole === 'trainer' && (
            <Button
              variant="outline"
              size="lg"
              onClick={() => setIsScreenSharing(!isScreenSharing)}
              className={`rounded-full w-12 h-12 p-0 ${
                isScreenSharing
                  ? 'bg-purple-600 hover:bg-purple-700 border-purple-600'
                  : 'bg-gray-700 hover:bg-gray-600 border-gray-600'
              }`}
            >
              {isScreenSharing ? (
                <MonitorOff className="w-5 h-5 text-white" />
              ) : (
                <Monitor className="w-5 h-5 text-white" />
              )}
            </Button>
          )}

          <Button
            variant="outline"
            size="lg"
            onClick={() => setShowChat(!showChat)}
            className="rounded-full w-12 h-12 p-0 bg-gray-700 hover:bg-gray-600 border-gray-600 relative"
          >
            <MessageSquare className="w-5 h-5 text-white" />
            {messages.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                {messages.length}
              </span>
            )}
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="rounded-full w-12 h-12 p-0 bg-gray-700 hover:bg-gray-600 border-gray-600"
          >
            <Settings className="w-5 h-5 text-white" />
          </Button>

          <div className="w-px h-8 bg-gray-700 mx-2" />

          <Button
            variant="destructive"
            size="lg"
            onClick={handleLeaveCall}
            className="rounded-full bg-red-600 hover:bg-red-700 px-6"
          >
            <Phone className="w-5 h-5 mr-2" />
            Leave Call
          </Button>
        </div>
      </div>
    </div>
  );
}
