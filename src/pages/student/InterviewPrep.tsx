import { useState, useRef, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Bot, User, RotateCcw, Send, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

type Language = 'en' | 'ja' | 'my';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

// Mock interview content (EN, JA, Burmese) – for testing without API
const MOCK_CONTENT = {
  en: {
    intro: "Hello! I'll be your interviewer today. Let's start with a few questions. Take your time.",
    questions: [
      "Can you tell me about yourself and why you're interested in this internship?",
      "What are your key strengths, and how do they apply to this role?",
      "Describe a challenge you faced in a team project and how you overcame it.",
      "Where do you see yourself in the next few years?",
    ],
    feedbackGood: [
      "That's a clear and confident answer. Good structure.",
      "Nice. You connected your experience to the role well.",
      "Good example. You showed both the problem and your contribution.",
      "Clear goals. That aligns well with growth in this field.",
    ],
    feedbackNeutral: [
      "Thanks. You could add a bit more about your motivation.",
      "Consider giving a concrete example next time.",
      "Try to emphasize what you learned from that experience.",
      "You might tie that back to how this role fits your plan.",
    ],
    complete: "We've covered the main points. Thank you for your time today. You did well—keep practicing!",
  },
  ja: {
    intro: "こんにちは。本日は面接官を務めます。いくつか質問をさせてください。落ち着いて答えてください。",
    questions: [
      "自己紹介と、このインターンに興味を持った理由を教えてください。",
      "あなたの強みは何ですか。このポジションにどう活かせますか。",
      "チームプロジェクトで直面した課題と、どう乗り越えたか教えてください。",
      "数年後、自分がどうなっていたいと思いますか。",
    ],
    feedbackGood: [
      "簡潔で自信のある回答でした。構成も良いです。",
      "経験と役割の結びつきがよく伝わりました。",
      "問題とご自身の貢献の両方が説明されていて良いです。",
      "目標が明確で、この分野の成長とも合っています。",
    ],
    feedbackNeutral: [
      "ありがとうございます。動機をもう少し具体的にすると良いでしょう。",
      "次は具体例を一つ入れてみてください。",
      "その経験から何を学んだかも強調すると良いです。",
      "この役割がその計画にどう結びつくかも話すと伝わりやすいです。",
    ],
    complete: "主要な質問は以上です。本日はありがとうございました。よくできています。練習を続けてください。",
  },
  my: {
    intro: "မင်္ဂလာပါ။ ဒီနေ့ အင်တာဗျူး မေးမြန်းပေးမယ့်သူ ဖြစ်ပါတယ်။ မေးခွန်းတချို့ စပြီး မေးပါမယ်။ ဖြေဖို့ အချိန်ယူပါ။",
    questions: [
      "ကိုယ့်ကိုယ်ကို မိတ်ဆက်ပြီး ဒီအလုပ်အတွေ့အကြုံ ပရိုဂရမ်ကို ဘာကြောင့် စိတ်ဝင်စားတာလဲ ပြောပါ။",
      "သင့်ရဲ့ အားသာချက်တွေက ဘာတွေလဲ၊ ဒီအခန်းကဏ္ဍမှာ ဘယ်လို အသုံးချမလဲ။",
      "အဖွဲ့နဲ့ လုပ်ခဲ့တဲ့ ပရောဂျက်မှာ ကြုံခဲ့တဲ့ စိန်ခေါ်မှု တစ်ခုနဲ့ ဘယ်လို ကျော်လွှားခဲ့တာလဲ ပြောပါ။",
      "နှစ်အနည်းငယ်အတွင်း ကိုယ့်ကိုယ်ကို ဘယ်လို မြင်လဲ။",
    ],
    feedbackGood: [
      "ပြောချက်က ရှင်းပြီး ယုံကြည်ချက်ရှိတယ်။ ဖွဲ့စည်းပုံလည်း ကောင်းပါတယ်။",
      "ကောင်းပါတယ်။ အတွေ့အကြုံနဲ့ အလုပ်ကို ကောင်းကောင်း ချိတ်ဆက်ပြတယ်။",
      "ဥပမာ ကောင်းပါတယ်။ ပြဿနာနဲ့ သင့်အကူအညီ နှစ်မျိုးလုံး ပြသတယ်။",
      "ရည်မှန်းချက် ရှင်းပါတယ်။ ဒီဘာသာရပ်မှာ တိုးတက်မှုနဲ့ ကိုက်ညီပါတယ်။",
    ],
    feedbackNeutral: [
      "ကျေးဇူးပါ။ မက်တီဗေးရှင်းအကြောင်း နည်းနည်း ထပ်ပြောရင် ပိုကောင်းမယ်။",
      "နောက်တစ်ခါ ဥပမာ တစ်ခု ထည့်ပြောကြည့်ပါ။",
      "အဲဒီအတွေ့အကြုံကနေ ဘာသင်ယူခဲ့တာလဲ ထပ်ပြီး ပြောကြည့်ပါ။",
      "ဒီအခန်းကဏ္ဍက သင့်အစီအစဉ်နဲ့ ဘယ်လို ဆက်စပ်လဲ ပြောရင် ပိုရှင်းမယ်။",
    ],
    complete: "အဓိက မေးခွန်းတွေ ပြီးပါပြီ။ ဒီနေ့ ပါဝင်ဖြေဆိုပေးတာကို ကျေးဇူးတင်ပါတယ်။ ကောင်းပါတယ်၊ ဆက်လေ့ကျင့်ပါ။",
  },
} as const;

function getMockResponse(
  language: Language,
  questionIndex: number,
  _userAnswer: string
): { feedback: string; nextQuestion: string | null } {
  const content = MOCK_CONTENT[language];
  const useGoodFeedback = questionIndex % 2 === 0;
  const feedback = useGoodFeedback
    ? content.feedbackGood[questionIndex]
    : content.feedbackNeutral[questionIndex];
  const nextIndex = questionIndex + 1;
  const nextQuestion =
    nextIndex < content.questions.length ? content.questions[nextIndex] : null;
  return { feedback, nextQuestion };
}

export default function InterviewPrep() {
  const [language, setLanguage] = useState<Language>('en');
  const [sessionStarted, setSessionStarted] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isAITyping, setIsAITyping] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const content = MOCK_CONTENT[language];

  // Auto-scroll to bottom when new messages appear
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isAITyping]);

  const addMessage = (role: 'user' | 'assistant', content: string) => {
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role, content },
    ]);
  };

  const startSession = () => {
    setSessionStarted(true);
    setMessages([]);
    setCurrentQuestionIndex(0);
    setInputValue('');
    addMessage('assistant', content.intro);
    setIsAITyping(true);
    setTimeout(() => {
      addMessage('assistant', content.questions[0]);
      setIsAITyping(false);
    }, 800);
  };

  const resetSession = () => {
    setSessionStarted(false);
    setMessages([]);
    setCurrentQuestionIndex(0);
    setInputValue('');
    setIsAITyping(false);
  };

  const sendMessage = () => {
    const text = inputValue.trim();
    if (!text || isAITyping) return;

    addMessage('user', text);
    setInputValue('');
    setIsAITyping(true);

    const questionIndex = currentQuestionIndex;
    const { feedback, nextQuestion } = getMockResponse(language, questionIndex, text);

    setTimeout(() => {
      addMessage('assistant', feedback);
      if (nextQuestion !== null) {
        setCurrentQuestionIndex(questionIndex + 1);
        setTimeout(() => {
          addMessage('assistant', nextQuestion);
          setIsAITyping(false);
        }, 600);
      } else {
        addMessage('assistant', content.complete);
        setIsAITyping(false);
      }
    }, 1200);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <DashboardLayout
      title="Interview Preparation AI"
      subtitle="Practice with an AI interviewer in English, Japanese, or Burmese"
    >
      <div className="space-y-4">
        {/* Language & Reset */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-muted-foreground">
              Interview language
            </span>
            <Select
              value={language}
              onValueChange={(v) => setLanguage(v as Language)}
              disabled={sessionStarted && messages.length > 0}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="ja">日本語</SelectItem>
                <SelectItem value="my">မြန်မာ (Burmese)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={resetSession}
            className="gap-2"
          >
            <RotateCcw className="h-4 w-4" />
            Start / Reset
          </Button>
        </div>

        {/* Chat Card */}
        <Card className="flex flex-col overflow-hidden">
          <CardHeader className="border-b py-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <MessageCircle className="h-5 w-5" />
              Interview Chat
            </CardTitle>
            <CardDescription>
              {language === 'en'
                ? 'Answer the questions. The AI will give brief feedback and ask the next question.'
                : language === 'ja'
                  ? '質問に答えてください。AIが短いフィードバックと次の質問を出します。'
                  : 'မေးခွန်းများကို ဖြေပါ။ AI က အတိုချုပ် ပြန်ပြောပြီး နောက်မေးခွန်း မေးမည်။'}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col p-0">
            {!sessionStarted ? (
              <div className="flex flex-col items-center justify-center gap-6 py-12 px-6">
                <p className="text-center text-muted-foreground max-w-md">
                  {language === 'en'
                    ? 'Click "Start / Reset" to begin a new mock interview. Choose your language above.'
                    : language === 'ja'
                      ? '「Start / Reset」をクリックして模擬面接を開始します。上で言語を選んでください。'
                      : '"Start / Reset" နှိပ်ပြီး အင်တာဗျူး အသစ်စတင်ပါ။ ဘာသာကို အပေါ်မှ ရွေးပါ။'}
                </p>
                <Button onClick={startSession} className="gap-2">
                  <MessageCircle className="h-4 w-4" />
                  Start Interview
                </Button>
              </div>
            ) : (
              <>
                <ScrollArea className="flex-1 min-h-[320px] max-h-[50vh] px-6">
                  <div className="space-y-4 py-4">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={cn(
                          'flex gap-3',
                          msg.role === 'user' ? 'justify-end' : 'justify-start'
                        )}
                      >
                        {msg.role === 'assistant' && (
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                            <Bot className="h-4 w-4 text-primary" />
                          </div>
                        )}
                        <div
                          className={cn(
                            'max-w-[85%] rounded-lg px-4 py-2.5 text-sm',
                            msg.role === 'user'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted'
                          )}
                        >
                          {msg.content}
                        </div>
                        {msg.role === 'user' && (
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
                            <User className="h-4 w-4 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                    ))}
                    {isAITyping && (
                      <div className="flex gap-3 justify-start">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <Bot className="h-4 w-4 text-primary" />
                        </div>
                        <div className="rounded-lg bg-muted px-4 py-2.5">
                          <span className="inline-flex gap-1">
                            <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
                            <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
                            <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" />
                          </span>
                        </div>
                      </div>
                    )}
                    <div ref={scrollRef} />
                  </div>
                </ScrollArea>
                <div className="border-t p-4">
                  <div className="flex gap-2">
                    <Textarea
                      placeholder={
                        language === 'en'
                          ? 'Type your answer...'
                          : language === 'ja'
                            ? '回答を入力...'
                            : 'သင့်အဖြေကို ရိုက်ထည့်ပါ...'
                      }
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={handleKeyDown}
                      disabled={isAITyping}
                      className="min-h-[80px] resize-none"
                      rows={2}
                    />
                    <Button
                      onClick={sendMessage}
                      disabled={!inputValue.trim() || isAITyping}
                      size="icon"
                      className="h-auto shrink-0 self-end"
                      title="Send"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
