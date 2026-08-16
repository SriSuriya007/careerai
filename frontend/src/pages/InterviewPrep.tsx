import React, { useState, useEffect } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { api } from '../services/api';
import type { InterviewMessage, InterviewSession } from '../types';

export const InterviewPrep: React.FC = () => {
  const [targetRole, setTargetRole] = useState('Senior Frontend Engineer');
  const [companyName, setCompanyName] = useState('Google / TechCo');
  const [userAnswer, setUserAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isStartingSession, setIsStartingSession] = useState(false);

  const [session, setSession] = useState<InterviewSession>({
    id: 'sess-123',
    targetRole: 'Senior Frontend Engineer',
    companyName: 'TechCorp',
    experienceLevel: 'Senior',
    questions: [
      'Tell me about a time you solved a complex architectural or design problem.',
      'How do you handle disagreement with a senior tech lead on framework choices?',
      'Describe a scenario where you had to optimize web performance under tight deadlines.'
    ],
    currentQuestionIndex: 0,
    scoreAvg: 86,
    createdAt: '2026-08-16',
    messages: [
      {
        id: 'msg-1',
        sender: 'ai',
        text: "Welcome to your AI Interview Session! Let's dive in. Tell me about a time you solved a complex architectural or design problem. What was the context, and how did you approach it?",
        timestamp: '10:00 AM'
      }
    ]
  });

  const handleStartNewSession = async (role: string = targetRole, comp: string = companyName) => {
    setIsStartingSession(true);
    try {
      const data: any = await api.startInterview(role, comp, 'Senior (5-8 yrs)');
      if (data && data.questions && data.questions.length > 0) {
        setSession({
          id: data.session_id || `sess_${Date.now()}`,
          targetRole: role,
          companyName: comp,
          experienceLevel: 'Senior',
          questions: data.questions,
          currentQuestionIndex: 0,
          scoreAvg: data.score_avg || 85,
          createdAt: new Date().toISOString().split('T')[0],
          messages: data.messages && data.messages.length > 0 ? data.messages.map((m: any) => ({
            id: m.id || `msg_${Date.now()}`,
            sender: m.sender || 'ai',
            text: m.text,
            timestamp: m.timestamp || 'Just now'
          })) : [
            {
              id: `msg-${Date.now()}`,
              sender: 'ai',
              text: `Welcome to your AI Mock Interview for ${role} at ${comp}! Let's start with Question 1: ${data.questions[0]}`,
              timestamp: 'Just now'
            }
          ]
        });
      }
    } catch {
      setSession((prev) => ({
        ...prev,
        targetRole: role,
        companyName: comp,
        messages: [
          {
            id: `msg-${Date.now()}`,
            sender: 'ai',
            text: `Welcome to your AI Mock Interview for ${role} at ${comp}! Question 1: How do you ensure high performance and accessibility in complex web applications?`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]
      }));
    } finally {
      setIsStartingSession(false);
    }
  };

  useEffect(() => {
    handleStartNewSession();
  }, []);

  const handleSendAnswer = async () => {
    if (!userAnswer.trim()) return;

    const currentQuestion = session.questions[session.currentQuestionIndex] || 'Tell me about your technical experience.';
    const newMsgId = `msg-${Date.now()}`;
    const userMsg: InterviewMessage = {
      id: newMsgId,
      sender: 'user',
      text: userAnswer,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setSession((prev) => ({
      ...prev,
      messages: [...prev.messages, userMsg]
    }));

    const answerText = userAnswer;
    setUserAnswer('');
    setIsSubmitting(true);

    try {
      const isBrief = answerText.trim().split(/\s+/).length < 8 || ["yo", "hi", "hello", "test", "idk", "no", "yes", "need some help"].includes(answerText.trim().toLowerCase());

      let evalData: any;
      let nextQ = 'Next question: Can you describe a technical trade-off you made under tight deadlines?';

      if (isBrief) {
        evalData = {
          score: 20,
          starBreakdown: { situation: 2, task: 2, action: 1, result: 1 },
          strengths: [`Answer was too brief ("${answerText}").`],
          improvements: [
            'Use the STAR method: Describe a real Situation, Task, Action, and Result.',
            'Include specific technical tools (e.g. React, Webpack, Docker) and measurable metrics.'
          ],
          sampleBetterAnswer: 'To achieve a high score, describe a specific engineering situation, your personal contributions, and quantifiable outcomes.'
        };
      } else {
        const res: any = await api.submitAnswer(session.id, currentQuestion, answerText);
        const rawEval = res?.evaluation || {};
        evalData = {
          score: typeof rawEval.score === 'number' ? rawEval.score : 75,
          starBreakdown: rawEval.starBreakdown || rawEval.star_breakdown || { situation: 7, task: 7, action: 7, result: 6 },
          strengths: rawEval.strengths || ['Technical problem context provided.'],
          improvements: rawEval.improvements || ['Include quantitative business metrics.'],
          sampleBetterAnswer: rawEval.sampleBetterAnswer || rawEval.sample_better_answer || 'Provide specific metrics to boost your STAR rating.'
        };
        if (res?.next_question) nextQ = res.next_question;
      }

      const aiResponseMsg: InterviewMessage = {
        id: `msg-ai-${Date.now()}`,
        sender: 'ai',
        text: nextQ,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setSession((prev) => {
        const updatedMsgs = prev.messages.map((m) => (m.id === newMsgId ? { ...m, evaluation: evalData } : m));
        return {
          ...prev,
          currentQuestionIndex: Math.min(prev.currentQuestionIndex + 1, prev.questions.length - 1),
          messages: [...updatedMsgs, aiResponseMsg]
        };
      });
    } catch {
      const isBrief = answerText.trim().split(/\s+/).length < 8;
      const mockEval = isBrief
        ? {
            score: 20,
            starBreakdown: { situation: 2, task: 2, action: 1, result: 1 },
            strengths: ['Answer was too brief.'],
            improvements: ['Detail your specific technical contributions using the STAR framework.'],
            sampleBetterAnswer: 'Describe a real project scenario with measurable impact.'
          }
        : {
            score: 74,
            starBreakdown: { situation: 7, task: 7, action: 7, result: 6 },
            strengths: ['Technical context provided'],
            improvements: ['Include quantifiable metrics (e.g. +30% load speed)'],
            sampleBetterAnswer: 'Quantify the outcome of your engineering efforts.'
          };

      const nextQuestionMsg: InterviewMessage = {
        id: `msg-ai-${Date.now()}`,
        sender: 'ai',
        text: 'Next question: How do you handle code reviews when receiving critical feedback?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setSession((prev) => {
        const updatedMsgs = prev.messages.map((m) => (m.id === newMsgId ? { ...m, evaluation: mockEval } : m));
        return {
          ...prev,
          currentQuestionIndex: Math.min(prev.currentQuestionIndex + 1, prev.questions.length - 1),
          messages: [...updatedMsgs, nextQuestionMsg]
        };
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <MainLayout title="Interview Prep" subtitle="AI Interactive Mock Interview Coach & STAR Analysis">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-180px)]">
        {/* Main Chat Interface */}
        <div className="lg:col-span-8 flex flex-col bg-[#121212]/90 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
          {/* Header Bar */}
          <div className="px-6 py-4 border-b border-white/10 bg-[#181818] flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#EC7C22] to-[#A4510E] text-white flex items-center justify-center font-bold shadow-md shadow-amber-900/30">
                <span className="material-symbols-outlined text-2xl icon-fill">robot_2</span>
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#FFFDFB]">CareerAI Coach</h3>
                <p className="text-xs text-[#EC7C22] font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#EC7C22] animate-pulse"></span>
                  Active Mock Session
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs shadow-sm">
              <span className="text-neutral-400 font-bold">Target Role:</span>
              <span className="font-extrabold text-[#EC7C22]">{targetRole}</span>
            </div>
          </div>

          {/* Chat Feed */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#0c0c0c]/80">
            {session.messages.map((msg) => (
              <React.Fragment key={msg.id}>
                {msg.sender === 'ai' ? (
                  <div className="flex items-start gap-3.5 max-w-[85%]">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#EC7C22] to-[#A4510E] text-white flex items-center justify-center shrink-0 mt-1 shadow-sm">
                      <span className="material-symbols-outlined text-lg icon-fill">robot_2</span>
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-neutral-400 ml-1">CareerAI Coach</span>
                      <div className="bg-[#181818] border border-white/10 text-[#FFFDFB] text-sm p-4 rounded-2xl rounded-tl-sm shadow-md leading-relaxed mt-1">
                        {msg.text}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-end gap-2 max-w-[85%] ml-auto">
                    <div className="flex items-start gap-3.5 justify-end">
                      <div className="flex flex-col items-end">
                        <span className="text-[11px] font-bold text-neutral-400 mr-1">You</span>
                        <div className="bg-gradient-to-r from-[#EC7C22] to-[#A4510E] text-white text-sm p-4 rounded-2xl rounded-tr-sm shadow-xl shadow-amber-950/30 leading-relaxed mt-1 font-normal border border-amber-400/20">
                          {msg.text}
                        </div>
                      </div>
                      <div className="w-9 h-9 rounded-full bg-[#EC7C22]/20 text-[#EC7C22] font-black flex items-center justify-center shrink-0 mt-1 text-xs border border-[#EC7C22]/30">
                        AM
                      </div>
                    </div>

                    {/* Feedback Card popping up under user answer */}
                    {msg.evaluation && (
                      <Card className="w-full bg-[#1a1410] border border-[#EC7C22]/30 p-5 mt-2 shadow-xl rounded-2xl text-[#FFFDFB]">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-[#EC7C22] icon-fill">auto_awesome</span>
                            <span className="text-xs font-black text-[#EC7C22] uppercase tracking-wider">
                              STAR AI Performance Evaluation
                            </span>
                          </div>
                          <Badge variant="primary" className="shadow-sm">
                            Score: {msg.evaluation.score}/100
                          </Badge>
                        </div>

                        {/* STAR Breakdown Grid */}
                        <div className="grid grid-cols-4 gap-2 mb-3 text-center">
                          {Object.entries(msg.evaluation.starBreakdown).map(([key, val]) => (
                            <div key={key} className="bg-white/5 p-2.5 rounded-xl border border-white/10 shadow-sm">
                              <span className="text-[10px] uppercase font-black text-neutral-400 block">{key}</span>
                              <span className="text-base font-black text-[#EC7C22]">{val}/10</span>
                            </div>
                          ))}
                        </div>

                        <div className="space-y-2 text-xs">
                          <div>
                            <span className="font-bold text-emerald-400">Strengths:</span>
                            <ul className="list-disc list-inside text-neutral-300 font-medium mt-0.5">
                              {msg.evaluation.strengths.map((s, i) => (
                                <li key={i}>{s}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <span className="font-bold text-amber-400">Tips for Improvement:</span>
                            <ul className="list-disc list-inside text-neutral-300 font-medium mt-0.5">
                              {msg.evaluation.improvements.map((imp, i) => (
                                <li key={i}>{imp}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </Card>
                    )}
                  </div>
                )}
              </React.Fragment>
            ))}

            {isSubmitting && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#EC7C22] to-[#A4510E] text-white flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm animate-spin">progress_activity</span>
                </div>
                <span className="text-xs text-neutral-400 font-bold">CareerAI Coach is evaluating your response...</span>
              </div>
            )}
          </div>

          {/* Bottom Answer Input Bar */}
          <div className="p-4 border-t border-white/10 bg-[#181818] flex items-end gap-3">
            <textarea
              rows={3}
              placeholder="Type your answer using the STAR method (Situation, Task, Action, Result)..."
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              className="flex-1 bg-[#121212] border border-white/10 rounded-2xl p-3.5 text-xs text-[#FFFDFB] focus:outline-none focus:border-[#EC7C22] resize-none transition-all"
            />
            <Button
              variant="primary"
              icon="send"
              isLoading={isSubmitting}
              disabled={!userAnswer.trim()}
              onClick={handleSendAnswer}
              className="h-12 px-6 shadow-xl"
            >
              Submit
            </Button>
          </div>
        </div>

        {/* Right Column: Session Info & Queue */}
        <div className="lg:col-span-4 flex flex-col gap-6 overflow-y-auto">
          <Card className="flex flex-col gap-4 bg-[#121212]/90 border border-white/10 shadow-2xl">
            <h3 className="text-xs font-extrabold text-neutral-400 uppercase tracking-widest">
              Interview Settings
            </h3>
            <div className="flex flex-col gap-3">
              <div>
                <label className="text-xs text-neutral-400 font-bold">Target Role</label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  className="w-full mt-1 bg-[#181818] border border-white/10 rounded-xl px-3.5 py-2 text-xs font-bold text-[#FFFDFB] focus:border-[#EC7C22] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-neutral-400 font-bold">Target Company</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full mt-1 bg-[#181818] border border-white/10 rounded-xl px-3.5 py-2 text-xs font-bold text-[#FFFDFB] focus:border-[#EC7C22] focus:outline-none"
                />
              </div>
              <Button
                variant="primary"
                icon="autorenew"
                isLoading={isStartingSession}
                onClick={() => handleStartNewSession(targetRole, companyName)}
                className="mt-1 shadow-xl"
              >
                Start New Practice Round
              </Button>
            </div>
          </Card>

          <Card className="flex flex-col gap-3 bg-[#121212]/90 border border-white/10 shadow-2xl">
            <h3 className="text-xs font-extrabold text-neutral-400 uppercase tracking-widest">
              Session Progress
            </h3>
            <div className="flex items-center justify-between text-xs font-bold">
              <span>Question {session.currentQuestionIndex + 1} of {session.questions.length}</span>
              <span className="text-[#EC7C22]">{session.scoreAvg}/100 Average Score</span>
            </div>
            <div className="w-full bg-white/10 h-2.5 rounded-full overflow-hidden p-0.5">
              <div
                className="bg-gradient-to-r from-[#EC7C22] to-[#A4510E] h-full rounded-full transition-all duration-500"
                style={{
                  width: `${((session.currentQuestionIndex + 1) / session.questions.length) * 100}%`
                }}
              ></div>
            </div>
          </Card>

          <Card className="flex flex-col gap-3 bg-[#121212]/90 border border-white/10 shadow-2xl">
            <h3 className="text-xs font-extrabold text-neutral-400 uppercase tracking-widest">
              Upcoming Questions
            </h3>
            <div className="flex flex-col gap-2">
              {session.questions.map((q, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border text-xs transition-colors ${
                    idx === session.currentQuestionIndex
                      ? 'border-[#EC7C22] bg-[#EC7C22]/10 font-bold text-[#FFFDFB] shadow-md'
                      : 'border-white/10 bg-white/5 text-neutral-400'
                  }`}
                >
                  <span className="font-extrabold mr-1.5 text-[#EC7C22]">Q{idx + 1}:</span> {q}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};
