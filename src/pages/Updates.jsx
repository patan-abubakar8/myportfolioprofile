import React, { useState, useEffect } from 'react';
import { marked } from 'marked';

const FALLBACK_UPDATES = [
  {
    id: 1,
    content: "Diving deep into Microservices design patterns, event-driven architectures, and messaging systems like RabbitMQ/Kafka.",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 2,
    content: "Focusing on SQL Server query optimizations, analyzing execution plans, and tuning indexes for massive dataset retrieval.",
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 3,
    content: "Working on generative AI integrations using Semantic Kernel in C# to automate workflow pipelines.",
    createdAt: new Date(Date.now() - 17 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const getFallbacks = () => {
  const fallbackLogs = FALLBACK_UPDATES.map(l => ({ ...l, type: 'log' }));
  const fallbackBlogs = [
    {
      id: 'fb-blog-1',
      title: 'Building Clean Architecture Web APIs with ASP.NET Core & SQLite',
      content: 'In this article, I discuss how to architect a modern C# .NET Web API from scratch using SQLite as a local datastore, setting up JWT security, and optimizing database context instantiation for high-performance portfolio applications. We look at mapping repositories and service layers to comply with engineering standards, and structuring projects cleanly.',
      tags: 'C#,.NET,Clean Architecture,SQL',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      type: 'blog'
    }
  ];
  return [...fallbackLogs, ...fallbackBlogs].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

const useFetchUpdatesAndBlogs = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchLogs = fetch('/api/updates').then(r => r.ok ? r.json() : []);
    const fetchBlogs = fetch('/api/blogs').then(r => r.ok ? r.json() : []);
    Promise.all([fetchLogs, fetchBlogs])
      .then(([logs, blogs]) => {
        const normalizedLogs = logs.map(l => ({ ...l, type: 'log' }));
        const normalizedBlogs = blogs.map(b => ({ ...b, type: 'blog' }));
        const combined = [...normalizedLogs, ...normalizedBlogs].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setItems(combined.length ? combined : getFallbacks());
      })
      .catch(() => setItems(getFallbacks()))
      .finally(() => setLoading(false));
  }, []);
  return { items, loading };
};

const UpdateCard = ({ update }) => {
  const dateStr = new Date(update.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  return (
    <div className="glass-effect rounded-2xl p-6 border border-white/5 hover:border-emerald-500/20 border-l-2 border-l-emerald-500/20 hover:border-l-emerald-400 hover:shadow-lg hover:shadow-emerald-500/2 transition-all duration-300 relative overflow-hidden">
      <div className="flex items-center justify-between gap-4">
        <span className="text-[10px] font-medium text-emerald-400 tracking-wider uppercase">{dateStr}</span>
        <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-full uppercase tracking-wider font-medium">Learning Log</span>
      </div>
      <p className="text-zinc-300 text-sm leading-relaxed mt-3.5 font-light">{update.content}</p>
    </div>
  );
};

const BlogCard = ({ blog, onRead }) => {
  const dateStr = new Date(blog.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  const snippet = blog.content.length > 180 ? `${blog.content.substring(0, 180)}...` : blog.content;
  return (
    <div className="glass-effect rounded-2xl p-6 border border-white/5 hover:border-purple-500/20 border-l-2 border-l-purple-500/20 hover:border-l-purple-400 hover:shadow-lg hover:shadow-purple-500/2 transition-all duration-300 relative overflow-hidden">
      <div className="flex items-center justify-between gap-4">
        <span className="text-[10px] font-medium text-purple-400 tracking-wider uppercase">{dateStr}</span>
        <span className="text-[9px] bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2.5 py-0.5 rounded-full uppercase tracking-wider font-medium">Blog Post</span>
      </div>
      <h3 className="text-lg font-medium text-white mt-3">{blog.title}</h3>
      <p className="text-zinc-400 text-xs leading-relaxed mt-2.5 font-light">{snippet}</p>
      <div className="flex flex-wrap gap-1 mt-4.5 justify-between items-center">
        <div className="flex flex-wrap gap-1">
          {blog.tags?.split(',').map((t, i) => (
            <span key={i} className="text-[9px] bg-white/5 border border-white/5 text-zinc-400 px-2.5 py-0.5 rounded-md uppercase tracking-wider">{t.trim()}</span>
          ))}
        </div>
        <button onClick={() => onRead(blog)} className="text-purple-400 hover:text-purple-300 text-xs font-medium flex items-center gap-1 cursor-pointer transition-colors">
          Read Post <i className="fa-solid fa-arrow-right text-[10px] ml-0.5" />
        </button>
      </div>
    </div>
  );
};

const BlogModalHeader = ({ title, dateStr, onClose }) => (
  <div className="flex justify-between items-start p-6 md:p-8 border-b border-white/5">
    <div>
      <span className="text-[10px] font-medium text-purple-400 tracking-wider uppercase">{dateStr}</span>
      <h2 className="text-2xl md:text-3xl font-medium text-white mt-2 leading-tight">{title}</h2>
    </div>
    <button onClick={onClose} className="p-2 rounded-full hover:bg-white/5 text-zinc-400 hover:text-zinc-200 transition-all cursor-pointer blog-modal-close-btn"><i className="fa-solid fa-xmark text-xl" /></button>
  </div>
);

const BlogModalContent = ({ content, tags }) => {
  const [html, setHtml] = useState('');
  useEffect(() => {
    if (content) {
      setHtml(marked.parse(content));
    }
  }, [content]);
  return (
    <div className="p-6 md:p-10 overflow-y-auto flex flex-col max-h-[70vh]">
      <div
        className="markdown-body text-zinc-300 text-sm md:text-base font-light"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-white/5">
        {tags?.split(',').map((t, i) => (
          <span key={i} className="text-[9px] bg-white/5 border border-white/5 text-zinc-400 px-3 py-1 rounded-md uppercase tracking-wider font-light">{t.trim()}</span>
        ))}
      </div>
    </div>
  );
};

const BlogModal = ({ blog, onClose }) => {
  if (!blog) return null;
  const dateStr = new Date(blog.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
      <div className="fixed inset-0 bg-zinc-950/85 backdrop-blur-md transition-opacity" onClick={onClose} />
      <div className="relative w-full max-w-6xl blog-modal-container border rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col animate-modal-in">
        <BlogModalHeader title={blog.title} dateStr={dateStr} onClose={onClose} />
        <BlogModalContent content={blog.content} tags={blog.tags} />
      </div>
    </div>
  );
};

const UpdatesTabs = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'all', label: 'All Updates', icon: 'fa-solid fa-layer-group' },
    { id: 'log', label: 'Learning Logs', icon: 'fa-solid fa-book-open' },
    { id: 'blog', label: 'Blog Posts', icon: 'fa-solid fa-feather' }
  ];
  return (
    <div className="flex gap-2 p-1.5 updates-tabs-container border rounded-2xl self-start">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-normal tracking-wide transition-all duration-300 cursor-pointer ${activeTab === tab.id
              ? 'active-tab'
              : 'inactive-tab'
            }`}
        >
          <i className={`${tab.icon} text-[10px]`} />
          {tab.label}
        </button>
      ))}
    </div>
  );
};

const Updates = () => {
  const { items, loading } = useFetchUpdatesAndBlogs();
  const [activeBlog, setActiveBlog] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  const filtered = items.filter(item => activeTab === 'all' || item.type === activeTab);
  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-4xl font-normal text-white">Learning & Writing <span className="text-emerald-500">Updates</span></h1>
      </div>
      <UpdatesTabs activeTab={activeTab} setActiveTab={setActiveTab} />
      {loading ? (
        <div className="text-zinc-500 text-sm animate-pulse">Loading feed...</div>
      ) : (
        <div className="grid grid-cols-1 gap-6 pb-12">
          {filtered.map(item => item.type === 'blog'
            ? <BlogCard key={`blog-${item.id}`} blog={item} onRead={setActiveBlog} />
            : <UpdateCard key={`log-${item.id}`} update={item} />
          )}
        </div>
      )}
      <BlogModal blog={activeBlog} onClose={() => setActiveBlog(null)} />
    </div>
  );
};

export default Updates;

