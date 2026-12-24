'use client';

import { useState, useRef, useEffect, Component } from 'react';
import dynamic from 'next/dynamic';
import { createUsePuck } from '@measured/puck';
import '@measured/puck/puck.css';
import { puckConfig } from '@/lib/puck-config';
import { savePageContent } from './actions';
import { useRouter } from 'next/navigation';

// 👇 Puck ko dynamic import kar rahe hain
const Puck = dynamic(() => import('@measured/puck').then((mod) => mod.Puck), {
  ssr: false,
  loading: () => (
    <div className='p-10 text-center text-gray-500'>
      Loading Puck Editor... ⏳
    </div>
  ),
});

const usePuck = createUsePuck();

// 👇 1. Error Boundary
class ErrorBoundary extends Component<
  { children: any },
  { hasError: boolean }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: any) {
    console.log('Puck Error:', error);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className='flex flex-col items-center justify-center h-full bg-gray-50'>
          <p className='text-red-500 mb-4'>Editor me kuch error aaya hai.</p>
          <button
            onClick={() => window.location.reload()}
            className='bg-blue-600 text-white px-4 py-2 rounded'
          >
            Reload Editor
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// 👇 2. Coding Animation Component
function CodingAnimation() {
  const lines = [
    'import { Website } from "@ai/studio";',
    '',
    'const site = new Website({',
    '  type: "modern",',
    '  theme: "premium",',
    '});',
    '',
    'await site.addSection("Hero", {',
    '  title: "Welcome",',
    '  background: "gradient",',
    '});',
    '',
    'await site.addSection("Features");',
    'await site.addSection("Gallery");',
    'await site.addSection("Contact");',
    '',
    'await site.generateImages();',
    'await site.deploy();',
    '',
    '// ✅ Website ready!',
  ];

  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState('');
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (lineIndex >= lines.length) return;

    const current = lines[lineIndex];

    if (charIndex < current.length) {
      const timer = setTimeout(() => {
        setCurrentLine((prev) => prev + current[charIndex]);
        setCharIndex((c) => c + 1);
      }, 25);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setDisplayedLines((prev) => [...prev, current]);
        setCurrentLine('');
        setCharIndex(0);
        setLineIndex((i) => i + 1);
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [lineIndex, charIndex]);

  return (
    <div className='bg-gray-900 rounded-xl p-3 font-mono text-xs text-green-400 w-full'>
      <div className='flex items-center gap-2 mb-2 pb-2 border-b border-gray-700'>
        <div className='w-2.5 h-2.5 rounded-full bg-red-500'></div>
        <div className='w-2.5 h-2.5 rounded-full bg-yellow-500'></div>
        <div className='w-2.5 h-2.5 rounded-full bg-green-500'></div>
        <span className='ml-2 text-gray-400 text-xs'>AI Website Studio</span>
      </div>

      <div className='max-h-48 overflow-hidden'>
        {displayedLines.map((line, i) => (
          <div key={i} className='flex'>
            <span className='text-gray-600 w-6 select-none'>{i + 1}</span>
            <span className='whitespace-pre-wrap'>{line || ' '}</span>
          </div>
        ))}

        {lineIndex < lines.length && (
          <div className='flex'>
            <span className='text-gray-600 w-6 select-none'>
              {lineIndex + 1}
            </span>
            <span className='whitespace-pre-wrap'>
              {currentLine}
              <span className='animate-pulse text-green-400'>▋</span>
            </span>
          </div>
        )}
      </div>

      <div className='mt-2 pt-2 border-t border-gray-700 flex items-center gap-2 text-blue-400'>
        <span className='animate-spin'>⚙️</span>
        <span className='text-xs'>AI is building your website...</span>
      </div>
    </div>
  );
}

// 👇 3. AI Chatbot
function AIChatbot({
  isOpen,
  onClose,
  messages,
  setMessages,
  onApplyContent,
  currentData,
}: any) {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const textToSend = input.trim();
    setMessages((prev: any) => [...prev, { role: 'user', text: textToSend }]);
    setInput('');
    setIsLoading(true);

    try {
      const dataToSend = {
        content: Array.isArray(currentData?.content) ? currentData.content : [],
        root: currentData?.root || { props: {} },
      };

      const res = await fetch('/api/generate-website', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: textToSend,
          currentData: dataToSend,
        }),
      });

      const aiData = await res.json();
      if (!res.ok) throw new Error(aiData.error || 'AI failed');

      let rawContent = Array.isArray(aiData?.content) ? aiData.content : [];
      if (rawContent.length === 0) throw new Error('AI ne khaali data bheja.');

      const formattedContent = rawContent.map((item: any, index: number) => {
        let type = item?.type || 'Hero';
        if (type === 'Text') type = 'Paragraph';
        return {
          type,
          props: {
            ...(item?.props || item || {}),
            id: item?.props?.id || `${type}-${Date.now()}-${index}`,
          },
        };
      });

      onApplyContent(formattedContent);
      setMessages((prev: any) => [
        ...prev,
        { role: 'ai', text: `✅ Update applied!` },
      ]);
    } catch (error: any) {
      setMessages((prev: any) => [
        ...prev,
        { role: 'ai', text: `❌ Error: ${error.message}` },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 bg-black/50 z-[99999] flex items-center justify-center'>
      <div className='bg-white w-[450px] h-[600px] rounded-2xl shadow-2xl flex flex-col overflow-hidden'>
        <div className='bg-indigo-600 text-white p-4 flex justify-between items-center'>
          <h3 className='font-bold'>✨ AI Designer</h3>
          <button
            onClick={onClose}
            className='hover:bg-indigo-700 px-2 py-1 rounded'
          >
            ✕
          </button>
        </div>
        <div className='flex-1 p-4 overflow-y-auto bg-gray-50 flex flex-col gap-4'>
          {messages.map((msg: any, i: number) => (
            <div
              key={i}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-xl text-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-800 border shadow-sm'}`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {isLoading && <CodingAnimation />}

          <div ref={messagesEndRef} />
        </div>
        <div className='p-3 bg-white border-t border-gray-200'>
          <div className='flex items-center gap-2 bg-gray-100 rounded-xl p-1'>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder='Type school, hotel, bakery, etc...'
              className='flex-1 bg-transparent p-2 outline-none text-sm text-gray-800 resize-none'
              rows={1}
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className='bg-indigo-600 text-white px-4 py-2 rounded-lg disabled:opacity-50 text-sm font-semibold'
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// 👇 4. Sync Bridge (Clean root ke saath)
function PuckSyncBridge({ aiDataVersion, pendingAiContent }: any) {
  const dispatch = usePuck((s: any) => s.dispatch);
  const lastProcessedVersion = useRef(0);

  useEffect(() => {
    if (
      aiDataVersion > 0 &&
      pendingAiContent &&
      pendingAiContent.length > 0 &&
      aiDataVersion !== lastProcessedVersion.current
    ) {
      lastProcessedVersion.current = aiDataVersion;
      dispatch({
        type: 'setData',
        data: {
          content: pendingAiContent,
          root: { props: { title: 'My Website' } },
        },
      });
    }
  }, [aiDataVersion, pendingAiContent, dispatch]);

  return null;
}

// 👇 5. MAIN EDITOR COMPONENT
export default function EditorClient({
  tenantSlug,
  pageSlug,
  tenantName,
  initialData,
}: any) {
  const router = useRouter();
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [publishCount, setPublishCount] = useState(0);

  const [puckData, setPuckData] = useState(() => {
    const defaultData = { content: [], root: { props: {} } };
    const data =
      initialData && Array.isArray(initialData.content)
        ? initialData
        : defaultData;

    const cleanContent = (data.content || [])
      .filter((item: any) => item.type !== 'Navbar')
      .map((item: any) => ({
        ...item,
        props: {
          ...item.props,
          id:
            item.props?.id ||
            `${item.type}-${Math.random().toString(36).substring(2, 9)}`,
        },
      }));

    return {
      ...data,
      content: cleanContent,
      root: {
        props: {
          title: data.root?.props?.title || 'My Website',
        },
      },
    };
  });

  const [messages, setMessages] = useState<any[]>([
    {
      role: 'ai',
      text: 'Hi! I am your AI Designer. What kind of website do you want to build?',
    },
  ]);
  const [aiDataVersion, setAiDataVersion] = useState(0);
  const [pendingAiContent, setPendingAiContent] = useState<any[] | null>(null);

  // const liveUrl = `http://${tenantSlug}.localhost:3000${pageSlug === 'home' ? '' : `/${pageSlug}`}`;

  const liveUrl = `/sites/${tenantSlug}${pageSlug === 'home' ? '/home' : `/${pageSlug}`}`;

  // ✅ AI content ko defaultProps + image fallback ke saath merge karo
  const handleApplyAiContent = (formattedContent: any[]) => {
    const components = puckConfig?.components || {};

    const existingCount = puckData.content?.length || 0;
    const receivedCount = formattedContent.length;

    console.log(`🔧 Existing: ${existingCount}, Received: ${receivedCount}`);

    // ✅ Duplicate detection
    const deduplicated = formattedContent.filter(
      (item: any, index: number, arr: any[]) => {
        const firstIndex = arr.findIndex(
          (c: any) =>
            c.type === item.type &&
            JSON.stringify(c.props) === JSON.stringify(item.props),
        );
        return firstIndex === index;
      },
    );

    // ✅ Final content — deduplicated + Navbar filter
    let finalContent: any[] = deduplicated.filter(
      (item: any) => item.type !== 'Navbar',
    );

    // Agar AI ne sirf naya component diya aur existing hai
    if (existingCount > 0 && receivedCount === 1) {
      const firstNew = deduplicated[0];
      const isDuplicate =
        firstNew &&
        puckData.content.some(
          (c: any) =>
            c.type === firstNew.type &&
            JSON.stringify(c.props) === JSON.stringify(firstNew.props),
        );

      if (!isDuplicate && firstNew?.type !== 'Navbar') {
        finalContent = [...puckData.content, ...deduplicated].filter(
          (item: any) => item.type !== 'Navbar',
        );
      } else {
        finalContent = puckData.content.filter(
          (item: any) => item.type !== 'Navbar',
        );
      }
    }

    // ✅ AUTO-SORT: Hero (Home) sabse aage, phir baaki
    const orderPriority: Record<string, number> = {
      Hero: 1,
      AnnouncementBar: 2,
    };

    finalContent = [...finalContent].sort((a, b) => {
      const pA = orderPriority[a.type] ?? 10;
      const pB = orderPriority[b.type] ?? 10;
      return pA - pB;
    });

    // ✅ Image fallback helper
    const getFallbackImage = (index: number) => {
      const fallbacks = [
        // ✅ School / Education
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=1200&auto=format&fit=crop',
        // Business
        'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
        // Solar
        'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1200&auto=format&fit=crop',
        // Restaurant
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',
      ];
      return fallbacks[index % fallbacks.length];
    };

    // ✅ Merge + defaultProps + image fallback
    const mergedContent = finalContent
      .filter((item: any) => {
        const exists = item?.type && components[item.type];
        if (!exists) {
          console.warn(`⚠️ Unknown component skipped: ${item?.type}`);
        }
        return exists;
      })
      .map((item: any) => {
        const componentConfig = components[item.type] || {};
        const defaultProps = componentConfig?.defaultProps || {};
        const props = { ...defaultProps, ...(item.props || {}) };

        // ✅ Image fields validate karo — blank/invalid ho toh fallback lagao
        const imageKeys = [
          'bgImage',
          'image',
          'img',
          'img1',
          'img2',
          'img3',
          'p1_imageUrl',
          'p2_imageUrl',
          'p3_imageUrl',
          'p4_imageUrl',
        ];

        imageKeys.forEach((key, idx) => {
          if (key in props) {
            const val = props[key];
            if (!val || typeof val !== 'string' || !val.startsWith('http')) {
              props[key] = getFallbackImage(idx);
            }
          }
        });

        return { ...item, props };
      });

    // ✅ Root ko clean karo
    const cleanRoot = {
      props: {
        title: puckData.root?.props?.title || 'My Website',
      },
    };

    setPuckData((prev: any) => ({
      ...prev,
      root: cleanRoot,
      content: mergedContent,
    }));

    setPendingAiContent(mergedContent);
    setAiDataVersion((v) => v + 1);
  };

  return (
    <div className='h-screen flex flex-col'>
      <div className='bg-gray-900 text-white p-3 flex justify-between items-center relative z-[999]'>
        <div className='flex items-center gap-4'>
          <h1 className='font-bold'>
            Editing: {tenantName} / {pageSlug}
          </h1>
          <a
            href={liveUrl}
            target='_blank'
            rel='noreferrer'
            className='bg-green-600 text-xs px-3 py-1 rounded hover:bg-green-500'
          >
            View Live ↗
          </a>
        </div>
        <div className='flex items-center gap-3'>
          <button
            onClick={() => setIsAiOpen(true)}
            className='bg-indigo-600 text-white px-4 py-1.5 rounded-md text-sm font-semibold hover:bg-indigo-700'
          >
            ✨ AI Chat
          </button>
          <a
            href={`/dashboard/${tenantSlug}/pages`}
            className='bg-gray-700 px-4 py-1.5 rounded text-sm hover:bg-gray-600'
          >
            Back to Pages
          </a>
        </div>
      </div>

      <div className='flex-grow relative z-0'>
        <ErrorBoundary>
          <Puck
            key={`puck-editor-${publishCount}`}
            config={puckConfig}
            data={puckData}
            onChange={(newData) => setPuckData(newData)}
            overrides={{
              headerActions: ({ children }) => (
                <>
                  <PuckSyncBridge
                    aiDataVersion={aiDataVersion}
                    pendingAiContent={pendingAiContent}
                  />
                  {children}
                </>
              ),
            }}
            onPublish={async (data) => {
              try {
                const components = puckConfig?.components || {};
                const mergedContent = (data.content || [])
                  .filter((item: any) => {
                    const exists =
                      item?.type &&
                      item.type !== 'Navbar' &&
                      components[item.type];
                    return exists;
                  })
                  .map((item: any) => {
                    const componentConfig = components[item.type] || {};
                    const defaultProps = componentConfig?.defaultProps || {};

                    return {
                      ...item,
                      props: {
                        ...defaultProps,
                        ...(item.props || {}),
                      },
                    };
                  });

                const mergedData = {
                  ...data,
                  root: {
                    props: {
                      title: data.root?.props?.title || 'My Website',
                    },
                  },
                  content: mergedContent,
                };

                await savePageContent(tenantSlug, pageSlug, mergedData);
                setPuckData(mergedData);
                setPublishCount((c) => c + 1);
                router.refresh();
                alert('Page successfully saved and published!');
              } catch (error: any) {
                alert('Save failed: ' + error.message);
              }
            }}
          />
        </ErrorBoundary>
      </div>

      <AIChatbot
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
        messages={messages}
        setMessages={setMessages}
        onApplyContent={handleApplyAiContent}
        currentData={{
          content: puckData.content || [],
          root: puckData.root || { props: {} },
        }}
      />
    </div>
  );
}
