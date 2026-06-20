import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const StatsGrid = ({ stats }) => {
  const items = [
    { label: 'Projects', val: stats.projects || 0, icon: 'fa-solid fa-rocket', color: 'from-emerald-500 to-teal-500', glow: 'hover:border-emerald-500/20 hover:shadow-emerald-500/2' },
    { label: 'Skills', val: stats.skills || 0, icon: 'fa-solid fa-microchip', color: 'from-cyan-500 to-blue-500', glow: 'hover:border-cyan-500/20 hover:shadow-cyan-500/2' },
    { label: 'Blogs', val: stats.blogs || 0, icon: 'fa-solid fa-feather', color: 'from-indigo-500 to-purple-500', glow: 'hover:border-purple-500/20 hover:shadow-purple-500/2' },
    { label: 'Updates', val: stats.updates || 0, icon: 'fa-solid fa-bolt', color: 'from-amber-500 to-orange-500', glow: 'hover:border-amber-500/20 hover:shadow-amber-500/2' }
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
      {items.map((item, idx) => (
        <div key={idx} className={`glass-effect rounded-2xl p-5 flex items-center justify-between border border-white/5 relative overflow-hidden group hover:shadow-lg transition-all duration-300 ${item.glow}`}>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">{item.label}</span>
            <span className="text-3xl font-light text-white mt-1">{item.val}</span>
          </div>
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-md transition-all duration-300 group-hover:scale-105 group-hover:rotate-3`}>
            <i className={`${item.icon} text-base`} />
          </div>
        </div>
      ))}
    </div>
  );
};

const UpdateForm = ({ onSave, token, editItem, onCancel }) => {
  const [content, setContent] = useState(editItem ? editItem.content : '');
  const [msg, setMsg] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const url = editItem ? `/api/updates/${editItem.id}` : '/api/updates';
    fetch(url, {
      method: editItem ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ id: editItem?.id, content })
    }).then(res => res.ok ? onSave() : Promise.reject()).catch(() => setMsg('Failed to save'));
  };
  return (
    <form onSubmit={submit} className="glass-effect rounded-2xl p-6 flex flex-col gap-4 border border-emerald-500/10 mb-6 relative overflow-hidden shadow-lg shadow-emerald-500/3">
      <h3 className="text-sm font-medium text-white">{editItem ? 'Edit Weekly Log' : 'Post Weekly Learning Log'}</h3>
      {msg && <p className="text-red-400 text-xs">{msg}</p>}
      <textarea value={content} onChange={e => setContent(e.target.value)} required placeholder="What did you learn or build this week?"
        className="w-full bg-zinc-950/40 border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 rounded-xl px-4 py-3 text-xs text-gray-200 focus:outline-none h-24 transition-all duration-300 resize-none" />
      <div className="flex gap-3">
        <button type="submit" className="bg-linear-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-zinc-950 font-bold py-2 px-5 rounded-xl text-xs cursor-pointer transition-all duration-300 shadow-md shadow-emerald-500/5 hover:shadow-emerald-500/15 active:scale-[0.98]">Save Update</button>
        <button type="button" onClick={onCancel} className="border border-white/10 hover:bg-white/5 text-gray-300 py-2 px-5 rounded-xl text-xs cursor-pointer transition-all duration-300 active:scale-[0.98]">Cancel</button>
      </div>
    </form>
  );
};

const BlogForm = ({ onSave, token, editItem, onCancel }) => {
  const [form, setForm] = useState(editItem ? { title: editItem.title, tags: editItem.tags, content: editItem.content } : { title: '', tags: '', content: '' });
  const [msg, setMsg] = useState('');
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const url = editItem ? `/api/blogs/${editItem.id}` : '/api/blogs';
    fetch(url, {
      method: editItem ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ id: editItem?.id, ...form })
    }).then(res => res.ok ? onSave() : Promise.reject()).catch(() => setMsg('Failed to save'));
  };
  return (
    <form onSubmit={submit} className="glass-effect rounded-2xl p-6 flex flex-col gap-4 border border-purple-500/10 mb-6 relative overflow-hidden shadow-lg shadow-purple-500/3">
      <h3 className="text-sm font-medium text-white">{editItem ? 'Edit Blog Post' : 'Write a Blog Post'}</h3>
      {msg && <p className="text-red-400 text-xs">{msg}</p>}
      <input type="text" name="title" value={form.title} onChange={change} required placeholder="Blog Title" className="w-full bg-zinc-950/40 border border-white/10 focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 rounded-xl px-4 py-2.5 text-xs text-gray-200 focus:outline-none transition-all duration-300" />
      <input type="text" name="tags" value={form.tags} onChange={change} placeholder="Tags (comma separated)" className="w-full bg-zinc-950/40 border border-white/10 focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 rounded-xl px-4 py-2.5 text-xs text-gray-200 focus:outline-none transition-all duration-300" />
      <textarea name="content" value={form.content} onChange={change} required placeholder="Content..." className="w-full bg-zinc-950/40 border border-white/10 focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 rounded-xl px-4 py-3 text-xs text-gray-200 focus:outline-none h-32 transition-all duration-300 resize-none" />
      <div className="flex gap-3">
        <button type="submit" className="bg-linear-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white font-bold py-2 px-5 rounded-xl text-xs cursor-pointer transition-all duration-300 shadow-md shadow-purple-500/5 hover:shadow-purple-500/15 active:scale-[0.98]">Publish Blog</button>
        <button type="button" onClick={onCancel} className="border border-white/10 hover:bg-white/5 text-gray-300 py-2 px-5 rounded-xl text-xs cursor-pointer transition-all duration-300 active:scale-[0.98]">Cancel</button>
      </div>
    </form>
  );
};

const ProjectForm = ({ onSave, token, editItem, onCancel }) => {
  const [form, setForm] = useState(editItem ? { title: editItem.title, category: editItem.category, tags: editItem.tags, linkUrl: editItem.linkUrl, desc: editItem.description } : { title: '', category: '', tags: '', linkUrl: '', desc: '' });
  const [msg, setMsg] = useState('');
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const url = editItem ? `/api/projects/${editItem.id}` : '/api/projects';
    fetch(url, {
      method: editItem ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ id: editItem?.id, ...form, description: form.desc, linkText: 'View Code' })
    }).then(res => res.ok ? onSave() : Promise.reject()).catch(() => setMsg('Failed to save'));
  };
  return (
    <form onSubmit={submit} className="glass-effect rounded-2xl p-6 flex flex-col gap-3.5 border border-emerald-500/10 mb-6 relative overflow-hidden shadow-lg shadow-emerald-500/3">
      <h3 className="text-sm font-medium text-white">{editItem ? 'Edit Project' : 'Add Project'}</h3>
      {msg && <p className="text-red-400 text-xs">{msg}</p>}
      <div className="grid grid-cols-2 gap-3">
        <input type="text" name="title" value={form.title} onChange={change} required placeholder="Title" className="bg-zinc-950/40 border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 rounded-xl px-4 py-2.5 text-xs text-gray-200 focus:outline-none transition-all duration-300" />
        <input type="text" name="category" value={form.category} onChange={change} required placeholder="Category" className="bg-zinc-950/40 border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 rounded-xl px-4 py-2.5 text-xs text-gray-200 focus:outline-none transition-all duration-300" />
        <input type="text" name="tags" value={form.tags} onChange={change} placeholder="Tags (comma separated)" className="bg-zinc-950/40 border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 rounded-xl px-4 py-2.5 text-xs text-gray-200 focus:outline-none transition-all duration-300" />
        <input type="text" name="linkUrl" value={form.linkUrl} onChange={change} placeholder="Link URL" className="bg-zinc-950/40 border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 rounded-xl px-4 py-2.5 text-xs text-gray-200 focus:outline-none transition-all duration-300" />
      </div>
      <textarea name="desc" value={form.desc} onChange={change} required placeholder="Description..." className="w-full bg-zinc-950/40 border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 rounded-xl px-4 py-2.5 text-xs text-gray-200 focus:outline-none h-20 transition-all duration-300 resize-none" />
      <div className="flex gap-3">
        <button type="submit" className="bg-linear-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-zinc-950 font-bold py-2 px-5 rounded-xl text-xs cursor-pointer transition-all duration-300 shadow-md shadow-emerald-500/5 hover:shadow-emerald-500/15 active:scale-[0.98]">Save Project</button>
        <button type="button" onClick={onCancel} className="border border-white/10 hover:bg-white/5 text-gray-300 py-2 px-5 rounded-xl text-xs cursor-pointer transition-all duration-300 active:scale-[0.98]">Cancel</button>
      </div>
    </form>
  );
};

const SkillFormFields = ({ form, change }) => (
  <>
    <div className="grid grid-cols-2 gap-3">
      <input type="text" name="name" value={form.name} onChange={change} required placeholder="Skill Name (e.g. Java)" className="bg-zinc-950/40 border border-white/10 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 rounded-xl px-4 py-2.5 text-xs text-gray-200 focus:outline-none transition-all duration-300" />
      <input type="text" list="categories-list" name="category" value={form.category} onChange={change} required placeholder="Category (e.g. Languages)" className="bg-zinc-950/40 border border-white/10 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 rounded-xl px-4 py-2.5 text-xs text-gray-200 focus:outline-none transition-all duration-300" />
      <datalist id="categories-list">
        <option value="Languages" /><option value="Frameworks" /><option value="Databases & Tools" /><option value="Concepts" /><option value="Soft Skills" />
      </datalist>
    </div>
    <input type="text" name="imageUrl" value={form.imageUrl} onChange={change} placeholder="Logo Image URL (e.g. Devicon URL)" className="w-full bg-zinc-950/40 border border-white/10 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 rounded-xl px-4 py-2.5 text-xs text-gray-200 focus:outline-none transition-all duration-300" />
    <textarea name="description" value={form.description} onChange={change} required placeholder="Short description of experience/use-cases..." className="w-full bg-zinc-950/40 border border-white/10 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 rounded-xl px-4 py-2.5 text-xs text-gray-200 focus:outline-none h-20 transition-all duration-300 resize-none" />
  </>
);

const SkillForm = ({ onSave, token, editItem, onCancel }) => {
  const [form, setForm] = useState(editItem 
    ? { name: editItem.name, category: editItem.category, description: editItem.description, imageUrl: editItem.imageUrl } 
    : { name: '', category: '', description: '', imageUrl: '' });
  const [msg, setMsg] = useState('');
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const url = editItem ? `/api/skills/${editItem.id}` : '/api/skills';
    fetch(url, {
      method: editItem ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ id: editItem?.id, ...form })
    }).then(res => res.ok ? onSave() : Promise.reject()).catch(() => setMsg('Failed to save'));
  };
  return (
    <form onSubmit={submit} className="glass-effect rounded-2xl p-6 flex flex-col gap-4 border border-cyan-500/10 mb-6 relative overflow-hidden shadow-lg shadow-cyan-500/3">
      <h3 className="text-sm font-medium text-white">{editItem ? 'Edit Skill' : 'Add New Skill'}</h3>
      {msg && <p className="text-red-400 text-xs">{msg}</p>}
      <SkillFormFields form={form} change={change} />
      <div className="flex gap-3">
        <button type="submit" className="bg-linear-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-zinc-950 font-bold py-2 px-5 rounded-xl text-xs cursor-pointer transition-all duration-300 shadow-md shadow-cyan-500/5 hover:shadow-cyan-500/15 active:scale-[0.98]">Save Skill</button>
        <button type="button" onClick={onCancel} className="border border-white/10 hover:bg-white/5 text-gray-300 py-2 px-5 rounded-xl text-xs cursor-pointer transition-all duration-300 active:scale-[0.98]">Cancel</button>
      </div>
    </form>
  );
};

const JourneyFormFields = ({ form, change }) => (
  <>
    <div className="grid grid-cols-2 gap-3">
      <input type="text" name="grade" value={form.grade} onChange={change} required placeholder="Grade/Degree (e.g. B.Tech)" className="bg-zinc-950/40 border border-white/10 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 rounded-xl px-4 py-2.5 text-xs text-gray-200 focus:outline-none transition-all duration-300" />
      <input type="text" name="institution" value={form.institution} onChange={change} required placeholder="Institution" className="bg-zinc-950/40 border border-white/10 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 rounded-xl px-4 py-2.5 text-xs text-gray-200 focus:outline-none transition-all duration-300" />
    </div>
    <div className="grid grid-cols-3 gap-3">
      <input type="text" name="score" value={form.score} onChange={change} required placeholder="Score (e.g. 9.5/10)" className="bg-zinc-950/40 border border-white/10 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 rounded-xl px-4 py-2.5 text-xs text-gray-200 focus:outline-none transition-all duration-300" />
      <input type="text" name="location" value={form.location} onChange={change} required placeholder="Location" className="bg-zinc-950/40 border border-white/10 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 rounded-xl px-4 py-2.5 text-xs text-gray-200 focus:outline-none transition-all duration-300" />
      <input type="text" name="period" value={form.period} onChange={change} required placeholder="Period (e.g. 2020-2024)" className="bg-zinc-950/40 border border-white/10 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 rounded-xl px-4 py-2.5 text-xs text-gray-200 focus:outline-none transition-all duration-300" />
    </div>
  </>
);

const JourneyForm = ({ onSave, token, editItem, onCancel }) => {
  const [form, setForm] = useState(editItem ? { grade: editItem.grade, institution: editItem.institution, score: editItem.score, location: editItem.location, period: editItem.period } : { grade: '', institution: '', score: '', location: '', period: '' });
  const [msg, setMsg] = useState('');
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const url = editItem ? `/api/journey/${editItem.id}` : '/api/journey';
    fetch(url, {
      method: editItem ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ id: editItem?.id, ...form, icon: 'fa-solid fa-graduation-cap' })
    }).then(res => res.ok ? onSave() : Promise.reject()).catch(() => setMsg('Failed to save'));
  };
  return (
    <form onSubmit={submit} className="glass-effect rounded-2xl p-6 flex flex-col gap-3.5 border border-amber-500/10 mb-6 relative overflow-hidden shadow-lg shadow-amber-500/3">
      <h3 className="text-sm font-medium text-white">{editItem ? 'Edit Milestone' : 'Add Educational Milestone'}</h3>
      {msg && <p className="text-red-400 text-xs">{msg}</p>}
      <JourneyFormFields form={form} change={change} />
      <div className="flex gap-3">
        <button type="submit" className="bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-zinc-950 font-bold py-2 px-5 rounded-xl text-xs cursor-pointer transition-all duration-300 active:scale-[0.98]">Save Milestone</button>
        <button type="button" onClick={onCancel} className="border border-white/10 hover:bg-white/5 text-gray-300 py-2 px-5 rounded-xl text-xs cursor-pointer transition-all duration-300 active:scale-[0.98]">Cancel</button>
      </div>
    </form>
  );
};

const SidebarUserBanner = () => (
  <div className="flex items-center gap-3 pb-4 border-b border-white/5">
    <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-zinc-950 font-bold text-sm shadow-md shadow-emerald-500/15">
      AP
    </div>
    <div className="flex flex-col overflow-hidden">
      <span className="text-xs font-semibold text-white truncate">Abubakar Patan</span>
      <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider mt-0.5">Administrator</span>
    </div>
  </div>
);

const SidebarActionButtons = ({ onLogout, onViewSite }) => (
  <div className="mt-auto flex flex-col gap-2 pt-4 border-t border-white/5">
    <button onClick={onViewSite} className="w-full border border-white/10 hover:bg-white/5 text-gray-300 text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 font-medium">
      <i className="fa-solid fa-house text-[10px]"></i> View Site
    </button>
    <button onClick={onLogout} className="w-full border border-red-500/25 hover:bg-red-500/5 text-red-400 text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 font-medium">
      <i className="fa-solid fa-right-from-bracket text-[10px]"></i> Logout
    </button>
  </div>
);

const DashboardSidebar = ({ activeTab, setActiveTab, onLogout, onViewSite }) => (
  <aside className="flex flex-col gap-6 p-4 rounded-2xl glass-effect border border-white/5 md:sticky md:top-24 min-h-[480px]">
    <SidebarUserBanner />
    <div className="flex flex-col gap-1.5">
      {[
        { id: 'update', label: 'Updates', icon: 'fa-solid fa-bolt' },
        { id: 'blog', label: 'Blogs', icon: 'fa-solid fa-feather' },
        { id: 'project', label: 'Projects', icon: 'fa-solid fa-rocket' },
        { id: 'skill', label: 'Skills', icon: 'fa-solid fa-microchip' },
        { id: 'journey', label: 'Journey', icon: 'fa-solid fa-route' }
      ].map(tab => (
        <button key={tab.id} onClick={() => setActiveTab(tab.id)}
          className={`flex items-center gap-3 text-[11px] font-bold uppercase tracking-wider px-4.5 py-3 rounded-xl border transition-all duration-300 cursor-pointer text-left ${
            activeTab === tab.id 
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25 shadow-[inset_0_0_12px_rgba(16,185,129,0.08)]' 
              : 'border-transparent text-zinc-400 hover:text-gray-200 hover:bg-white/3'
          }`}>
          <i className={`${tab.icon} text-xs w-4`}></i>
          {tab.label}
        </button>
      ))}
    </div>
    <SidebarActionButtons onLogout={onLogout} onViewSite={onViewSite} />
  </aside>
);

const TabContentHeader = ({ title, search, setSearch, showForm, setShowForm, setEditItem }) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
    <div>
      <h2 className="text-xl font-normal text-white">{title}</h2>
      <p className="text-xs text-zinc-500">Manage and update your records</p>
    </div>
    <div className="flex items-center gap-3">
      <div className="relative">
        <i className="fa-solid fa-magnifying-glass text-gray-500 text-[10px] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input type="text" placeholder="Search records..." value={search} onChange={e => setSearch(e.target.value)}
          className="bg-zinc-950/60 border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 rounded-xl pl-9 pr-4 py-2 text-xs text-gray-200 focus:outline-none w-48 transition-all duration-300" />
      </div>
      <button onClick={() => { setShowForm(!showForm); setEditItem(null); }}
        className="bg-linear-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-zinc-950 font-bold py-2 px-4 rounded-xl text-xs cursor-pointer transition-all duration-300 flex items-center gap-1.5 shadow-md shadow-emerald-500/10 hover:shadow-emerald-500/25 active:scale-[0.98]">
        <i className={`fa-solid ${showForm ? 'fa-xmark' : 'fa-plus'} text-[10px]`}></i> {showForm ? 'Close' : 'New'}
      </button>
    </div>
  </div>
);

const FormSwitcher = ({ activeTab, editItem, handleSave, setShowForm, token }) => (
  <div className="w-full">
    {activeTab === 'update' && <UpdateForm editItem={editItem} onSave={handleSave} onCancel={() => setShowForm(false)} token={token} />}
    {activeTab === 'blog' && <BlogForm editItem={editItem} onSave={handleSave} onCancel={() => setShowForm(false)} token={token} />}
    {activeTab === 'project' && <ProjectForm editItem={editItem} onSave={handleSave} onCancel={() => setShowForm(false)} token={token} />}
    {activeTab === 'skill' && <SkillForm editItem={editItem} onSave={handleSave} onCancel={() => setShowForm(false)} token={token} />}
    {activeTab === 'journey' && <JourneyForm editItem={editItem} onSave={handleSave} onCancel={() => setShowForm(false)} token={token} />}
  </div>
);

const UpdateItem = ({ item, onEdit, onDelete }) => (
  <div className="glass-effect rounded-2xl p-5 border border-white/5 flex justify-between items-center gap-6 group hover:border-emerald-500/20 hover:shadow-lg hover:shadow-emerald-500/2 border-l-2 border-l-emerald-500/20 hover:border-l-emerald-400 transition-all duration-300 relative overflow-hidden">
    <div className="flex flex-col gap-1.5">
      <p className="text-[13px] text-zinc-300 leading-relaxed font-light">{item.content}</p>
      <span className="text-[9px] text-gray-500 flex items-center gap-1.5">
        <i className="fa-solid fa-clock text-[8px]"></i> {new Date(item.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
      </span>
    </div>
    <div className="flex gap-2 shrink-0">
      <button onClick={() => onEdit(item)} className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:text-emerald-400 hover:bg-emerald-500/10 border border-transparent hover:border-emerald-500/20 transition-all duration-300 cursor-pointer" aria-label="Edit"><i className="fa-solid fa-pen text-xs"></i></button>
      <button onClick={() => onDelete(item.id)} className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all duration-300 cursor-pointer" aria-label="Delete"><i className="fa-solid fa-trash text-xs"></i></button>
    </div>
  </div>
);

const UpdateList = ({ items, onEdit, onDelete }) => (
  <div className="flex flex-col gap-4">
    {items.map(item => <UpdateItem key={item.id} item={item} onEdit={onEdit} onDelete={onDelete} />)}
  </div>
);

const BlogItem = ({ item, onEdit, onDelete }) => (
  <div className="glass-effect rounded-2xl p-5 border border-white/5 flex justify-between items-center gap-6 group hover:border-purple-500/20 hover:shadow-lg hover:shadow-purple-500/2 border-l-2 border-l-purple-500/20 hover:border-l-purple-400 transition-all duration-300 relative overflow-hidden">
    <div className="flex flex-col gap-1.5">
      <h4 className="text-sm font-medium text-white group-hover:text-purple-455 transition-colors duration-300">{item.title}</h4>
      <p className="text-xs text-gray-405 line-clamp-1 leading-relaxed font-light">{item.content}</p>
      <div className="flex flex-wrap gap-1 mt-1">
        {item.tags?.split(',').map((t, i) => (
          <span key={i} className="text-[9px] bg-white/5 text-zinc-400 border border-white/5 px-2 py-0.5 rounded-md uppercase tracking-wider">{t.trim()}</span>
        ))}
      </div>
    </div>
    <div className="flex gap-2 shrink-0">
      <button onClick={() => onEdit(item)} className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:text-purple-400 hover:bg-purple-500/10 border border-transparent hover:border-purple-500/20 transition-all duration-300 cursor-pointer" aria-label="Edit"><i className="fa-solid fa-pen text-xs"></i></button>
      <button onClick={() => onDelete(item.id)} className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all duration-300 cursor-pointer" aria-label="Delete"><i className="fa-solid fa-trash text-xs"></i></button>
    </div>
  </div>
);

const BlogList = ({ items, onEdit, onDelete }) => (
  <div className="flex flex-col gap-4">
    {items.map(item => <BlogItem key={item.id} item={item} onEdit={onEdit} onDelete={onDelete} />)}
  </div>
);

const ProjectItem = ({ item, onEdit, onDelete }) => (
  <div className="new-project-card group p-5 flex flex-col justify-between gap-4">
    <div className="flex gap-4 items-start">
      <div className="w-12 h-12 rounded-xl flex-shrink-0 bg-zinc-800/80 border border-white/5 flex items-center justify-center text-emerald-400 text-lg group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
        <i className={item.icon || 'fa-solid fa-rocket'} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-white truncate max-w-[70%] group-hover:text-emerald-400 transition-colors">{item.title}</h4>
          <span className="text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 px-2 py-0.5 rounded-md uppercase tracking-wider font-semibold">{item.category}</span>
        </div>
        <p className="text-xs text-zinc-400 mt-1.5 line-clamp-2 leading-relaxed font-light">{item.description}</p>
      </div>
    </div>
    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5 justify-between items-center">
      <div className="flex flex-wrap gap-1">
        {item.tags?.split(',').map((t, i) => (
          <span key={i} className="text-[9px] border border-white/10 text-zinc-500 px-2 py-0.5 rounded-full">{t.trim()}</span>
        ))}
      </div>
      <div className="flex gap-1.5">
        <button onClick={() => onEdit(item)} className="w-7.5 h-7.5 rounded-lg flex items-center justify-center text-gray-400 hover:text-emerald-400 hover:bg-emerald-500/10 border border-transparent hover:border-emerald-500/20 transition-all duration-300 cursor-pointer" aria-label="Edit"><i className="fa-solid fa-pen text-[10px]" /></button>
        <button onClick={() => onDelete(item.id)} className="w-7.5 h-7.5 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all duration-300 cursor-pointer" aria-label="Delete"><i className="fa-solid fa-trash text-[10px]" /></button>
      </div>
    </div>
  </div>
);

const ProjectList = ({ items, onEdit, onDelete }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    {items.map(item => <ProjectItem key={item.id} item={item} onEdit={onEdit} onDelete={onDelete} />)}
  </div>
);

const SkillItem = ({ item, onEdit, onDelete }) => (
  <div className="glass-effect rounded-2xl p-5 border border-white/5 flex flex-col justify-between gap-4 group hover:border-cyan-500/20 hover:shadow-lg hover:shadow-cyan-500/2 transition-all duration-300 relative overflow-hidden">
    <div className="flex justify-between items-start gap-4">
      <div className="flex items-center gap-3">
        {item.imageUrl ? (
          <img src={item.imageUrl} alt={item.name} className="w-9 h-9 object-contain" />
        ) : (
          <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <i className="fa-solid fa-brain text-sm" />
          </div>
        )}
        <h4 className="text-sm font-semibold text-white group-hover:text-cyan-400 transition-colors duration-300">{item.name}</h4>
      </div>
      <span className="text-[8px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/15 px-2 py-0.5 rounded-md uppercase tracking-widest">{item.category}</span>
    </div>
    <p className="text-xs text-gray-400 mt-1 leading-relaxed font-light">{item.description}</p>
    <div className="flex gap-2 justify-end pt-3 border-t border-white/5">
      <button onClick={() => onEdit(item)} className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/10 border border-transparent hover:border-cyan-500/20 transition-all duration-300 cursor-pointer" aria-label="Edit"><i className="fa-solid fa-pen text-xs" /></button>
      <button onClick={() => onDelete(item.id)} className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all duration-300 cursor-pointer" aria-label="Delete"><i className="fa-solid fa-trash text-xs"></i></button>
    </div>
  </div>
);

const SkillList = ({ items, onEdit, onDelete }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    {items.map(item => <SkillItem key={item.id} item={item} onEdit={onEdit} onDelete={onDelete} />)}
  </div>
);

const JourneyItem = ({ item, onEdit, onDelete }) => (
  <div className="glass-effect rounded-2xl p-5 border border-white/5 flex justify-between items-center gap-6 group hover:border-amber-500/20 hover:shadow-lg hover:shadow-amber-500/2 border-l-2 border-l-amber-500/20 hover:border-l-amber-400 transition-all duration-300 relative overflow-hidden">
    <div className="flex flex-col gap-1.5">
      <h4 className="text-sm font-medium text-white group-hover:text-amber-455 transition-colors duration-300">{item.grade}</h4>
      <p className="text-xs text-gray-405 font-light">{item.institution}</p>
      <span className="text-[10px] text-gray-500 flex items-center gap-2 mt-1">
        <span className="text-amber-400/90 font-medium">{item.score}</span>
        <span>•</span>
        <span>{item.location}</span>
        <span>•</span>
        <span>{item.period}</span>
      </span>
    </div>
    <div className="flex gap-2 shrink-0">
      <button onClick={() => onEdit(item)} className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:text-amber-400 hover:bg-amber-500/10 border border-transparent hover:border-amber-500/20 transition-all duration-300 cursor-pointer" aria-label="Edit"><i className="fa-solid fa-pen text-xs"></i></button>
      <button onClick={() => onDelete(item.id)} className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all duration-300 cursor-pointer" aria-label="Delete"><i className="fa-solid fa-trash text-xs"></i></button>
    </div>
  </div>
);

const JourneyList = ({ items, onEdit, onDelete }) => (
  <div className="flex flex-col gap-4">
    {items.map(item => <JourneyItem key={item.id} item={item} onEdit={onEdit} onDelete={onDelete} />)}
  </div>
);

const ListSwitcher = ({ activeTab, items, handleEdit, handleDelete }) => (
  <div className="w-full">
    {activeTab === 'update' && <UpdateList items={items} onEdit={handleEdit} onDelete={handleDelete} />}
    {activeTab === 'blog' && <BlogList items={items} onEdit={handleEdit} onDelete={handleDelete} />}
    {activeTab === 'project' && <ProjectList items={items} onEdit={handleEdit} onDelete={handleDelete} />}
    {activeTab === 'skill' && <SkillList items={items} onEdit={handleEdit} onDelete={handleDelete} />}
    {activeTab === 'journey' && <JourneyList items={items} onEdit={handleEdit} onDelete={handleDelete} />}
  </div>
);

const useDashboardTab = (activeTab, loadStats, token) => {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const apiPath = activeTab === 'journey' ? 'journey' : `${activeTab}s`;
  const fetchItems = () => {
    fetch(`/api/${apiPath}`).then(res => res.json()).then(d => setItems(d || [])).catch(() => setItems([]));
  };
  useEffect(() => {
    setSearch(''); setShowForm(false); setEditItem(null); fetchItems();
  }, [activeTab]);
  const handleDelete = (id) => {
    if (!confirm('Are you sure?')) return;
    fetch(`/api/${apiPath}/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } })
      .then(res => res.ok && (fetchItems() || loadStats()));
  };
  const handleEdit = (item) => { setEditItem(item); setShowForm(true); };
  const handleSave = () => { setShowForm(false); setEditItem(null); fetchItems(); loadStats(); };
  const filtered = items.filter(item => 
    (item.name || item.category || item.description || item.content || item.title || item.grade || item.institution || '').toLowerCase().includes(search.toLowerCase())
  );
  return { search, setSearch, showForm, setShowForm, editItem, setEditItem, filtered, handleDelete, handleEdit, handleSave };
};

const DashboardContent = ({ activeTab, loadStats, token }) => {
  const { search, setSearch, showForm, setShowForm, editItem, setEditItem, filtered, handleDelete, handleEdit, handleSave } = useDashboardTab(activeTab, loadStats, token);
  const title = activeTab === 'update' ? 'Updates Log' : activeTab === 'blog' ? 'Blogs' : activeTab === 'project' ? 'Projects Showcase' : activeTab === 'skill' ? 'Skills' : 'Journey Timeline';
  return (
    <div className="flex flex-col gap-6 w-full">
      <TabContentHeader title={title} search={search} setSearch={setSearch} showForm={showForm} setShowForm={setShowForm} setEditItem={setEditItem} />
      {showForm && <FormSwitcher activeTab={activeTab} editItem={editItem} handleSave={handleSave} setShowForm={setShowForm} token={token} />}
      <ListSwitcher activeTab={activeTab} items={filtered} handleEdit={handleEdit} handleDelete={handleDelete} />
    </div>
  );
};

const Dashboard = () => {
  const [stats, setStats] = useState({});
  const [activeTab, setActiveTab] = useState('update');
  const navigate = useNavigate();
  const token = localStorage.getItem('adminToken');
  const loadStats = () => {
    if (!token) { navigate('/login'); return; }
    fetch('/api/stats', { headers: { 'Authorization': `Bearer ${token}` } })
      .then(res => res.ok ? res.json() : Promise.reject())
      .then(d => setStats(d))
      .catch(() => { localStorage.removeItem('adminToken'); navigate('/login'); });
  };
  useEffect(() => { loadStats(); }, []);
  return (
    <div className="max-w-6xl mx-auto pb-24 md:pb-12 pt-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
        <DashboardSidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={() => { localStorage.removeItem('adminToken'); navigate('/login'); }} onViewSite={() => navigate('/')} />
        <div className="md:col-span-3 flex flex-col gap-6">
          <StatsGrid stats={stats} />
          <DashboardContent activeTab={activeTab} loadStats={loadStats} token={token} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

