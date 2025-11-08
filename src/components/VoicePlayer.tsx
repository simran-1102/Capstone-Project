'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Headphones, Play, Pause, Square } from 'lucide-react';

interface VoicePlayerProps {
  text: string;
}

export function VoicePlayer({ text }: VoicePlayerProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<string | undefined>();

  useEffect(() => {
    const handleVoicesChanged = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      const filteredVoices = availableVoices.filter(
        voice => voice.lang.startsWith('en') || voice.lang.startsWith('hi')
      );
      setVoices(filteredVoices);
      if (filteredVoices.length > 0) {
        const defaultVoice = filteredVoices.find(v => v.lang === 'en-US');
        setSelectedVoice(defaultVoice ? defaultVoice.voiceURI : filteredVoices[0].voiceURI);
      }
    };

    window.speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged);
    handleVoicesChanged(); // Initial load

    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
      window.speechSynthesis.cancel();
    };
  }, []);
  
  const handleToggleSpeech = () => {
    if (isSpeaking) {
      window.speechSynthesis.pause();
      setIsSpeaking(false);
    } else {
      if (window.speechSynthesis.paused) {
         window.speechSynthesis.resume();
         setIsSpeaking(true);
         return;
      }
      
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const voice = voices.find(v => v.voiceURI === selectedVoice);
      if (voice) {
        utterance.voice = voice;
      }
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  const handleStopSpeech = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }

  return (
    <div className="flex flex-wrap items-center gap-4 p-4 rounded-lg bg-muted border">
      <Headphones className="h-6 w-6 text-accent" />
      <span className="font-semibold text-foreground">Listen to this article</span>
      
      <div className="flex items-center gap-2">
        <Button onClick={handleToggleSpeech} size="sm" variant="outline" disabled={!text}>
          {isSpeaking ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
          {isSpeaking ? 'Pause' : 'Play'}
        </Button>
        <Button onClick={handleStopSpeech} size="sm" variant="outline" disabled={!isSpeaking && !window.speechSynthesis.paused}>
            <Square className="h-4 w-4 mr-2" /> Stop
        </Button>
      </div>

      <Select value={selectedVoice} onValueChange={setSelectedVoice} disabled={isSpeaking}>
        <SelectTrigger className="w-[200px] bg-background">
          <SelectValue placeholder="Select a voice" />
        </SelectTrigger>
        <SelectContent>
          {voices.map(voice => (
            <SelectItem key={voice.voiceURI} value={voice.voiceURI}>
              {`${voice.name} (${voice.lang})`}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
