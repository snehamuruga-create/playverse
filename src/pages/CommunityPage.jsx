import React, { useState } from 'react'
import { MessageSquare, Heart, Send, PlusCircle, Flame } from 'lucide-react'
import { usePlayverse } from '../context/PlayverseContext'

const POST_TAGS = ['All', 'Discussion', 'Strategy', 'Arcade']

export default function CommunityPage() {
  const { posts, createPost, toggleLikePost, addComment, user, openAuth } = usePlayverse()
  const [filterTag, setFilterTag] = useState('All')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [tag, setTag] = useState('Discussion')
  const [commentDrafts, setCommentDrafts] = useState({})

  const handlePublish = (e) => {
    e.preventDefault()
    if (!title.trim() || !body.trim()) return
    const ok = createPost({ title: title.trim(), body: body.trim(), tag })
    if (ok) {
      setTitle('')
      setBody('')
    }
  }

  const handleComment = (postId, e) => {
    e.preventDefault()
    const text = (commentDrafts[postId] || '').trim()
    if (!text) return
    const ok = addComment(postId, text)
    if (ok) {
      setCommentDrafts((prev) => ({ ...prev, [postId]: '' }))
    }
  }

  const visiblePosts = posts.filter((p) => filterTag === 'All' || p.tag === filterTag)

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider">
            Social Hub • Sample Demo Feed
          </span>
          <h1 className="text-3xl font-bold text-white mt-1 flex items-center gap-2.5">
            <MessageSquare className="w-7 h-7 text-cyan-400" /> Community
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Share strategies, celebrate high scores, and earn XP for participating.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {POST_TAGS.map((t) => (
            <button
              key={t}
              onClick={() => setFilterTag(t)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
                filterTag === t
                  ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Post Composer */}
      <form onSubmit={handlePublish} className="pv-card rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <PlusCircle className="w-4 h-4 text-cyan-400" /> Create a Post
          </h2>
          {!user && (
            <button
              type="button"
              onClick={() => openAuth('login')}
              className="text-xs text-cyan-300 hover:underline"
            >
              Sign in to post
            </button>
          )}
        </div>
        <div className="grid sm:grid-cols-4 gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Discussion title..."
            className="sm:col-span-3 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-400"
          />
          <select
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            aria-label="Post category"
            className="px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-200 focus:outline-none focus:border-cyan-400"
          >
            <option value="Discussion">Discussion</option>
            <option value="Strategy">Strategy</option>
            <option value="Arcade">Arcade</option>
          </select>
        </div>
        <textarea
          rows={2}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Share a tip, high score, or question with fellow players..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-400"
        />
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-semibold flex items-center gap-1.5 glow-btn"
          >
            <Send className="w-3.5 h-3.5" /> Publish (+25 XP)
          </button>
        </div>
      </form>

      {/* Feed */}
      <div className="space-y-4">
        {visiblePosts.map((post) => (
          <article key={post.id} className="pv-card rounded-2xl p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                  {post.authorAvatar}
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{post.authorName}</p>
                  <p className="text-[11px] text-slate-400">
                    Lv.{post.authorLevel} • {post.createdAt}
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-purple-500/15 text-purple-300 border border-purple-400/30">
                {post.tag}
              </span>
            </div>

            <div>
              <h3 className="font-bold text-base text-white">{post.title}</h3>
              <p className="text-sm text-slate-300 mt-1 leading-relaxed">{post.body}</p>
            </div>

            <div className="flex items-center gap-4 pt-1 border-t border-slate-800/80 text-xs">
              <button
                onClick={() => toggleLikePost(post.id)}
                className={`flex items-center gap-1.5 font-medium transition ${
                  post.likedByMe ? 'text-rose-400' : 'text-slate-400 hover:text-rose-300'
                }`}
              >
                <Heart className={`w-4 h-4 ${post.likedByMe ? 'fill-rose-400' : ''}`} />
                {post.likes}
              </button>
              <span className="flex items-center gap-1.5 text-slate-400">
                <Flame className="w-4 h-4 text-cyan-400" />
                {post.comments.length} Comments
              </span>
            </div>

            {/* Comments */}
            {post.comments.length > 0 && (
              <div className="space-y-2 pl-3 border-l-2 border-slate-800">
                {post.comments.map((c) => (
                  <div key={c.id} className="text-xs">
                    <span className="font-semibold text-cyan-300">{c.author}</span>{' '}
                    <span className="text-slate-300">{c.body}</span>
                    <span className="text-slate-500 ml-2">{c.createdAt}</span>
                  </div>
                ))}
              </div>
            )}

            <form onSubmit={(e) => handleComment(post.id, e)} className="flex gap-2">
              <input
                type="text"
                value={commentDrafts[post.id] || ''}
                onChange={(e) =>
                  setCommentDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                }
                placeholder="Write a reply (+15 XP)..."
                className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-cyan-300"
              >
                Reply
              </button>
            </form>
          </article>
        ))}
      </div>
    </div>
  )
}
