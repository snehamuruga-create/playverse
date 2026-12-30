import React, { useState } from 'react'
import { Newspaper, Clock, ArrowLeft } from 'lucide-react'
import { DEMO_NEWS } from '../data/demoData'
import GameArtwork from '../components/GameArtwork'

const NEWS_CATEGORIES = ['All', 'Announcements', 'Upcoming Releases', 'Industry News', 'Reviews']

export default function NewsPage() {
  const [category, setCategory] = useState('All')
  const [selectedArticle, setSelectedArticle] = useState(null)

  const filtered = DEMO_NEWS.filter((n) => category === 'All' || n.category === category)
  const featured = DEMO_NEWS.find((n) => n.featured) || DEMO_NEWS[0]

  if (selectedArticle) {
    return (
      <article className="max-w-3xl mx-auto space-y-6 animate-fade-in">
        <button
          onClick={() => setSelectedArticle(null)}
          className="inline-flex items-center gap-2 text-sm text-cyan-300 hover:text-cyan-200"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Gaming News
        </button>

        <div className="pv-card rounded-3xl overflow-hidden">
          <div className="h-64 sm:h-80 relative">
            <GameArtwork
              artKey={selectedArticle.artKey}
              imageUrl={selectedArticle.imageUrl}
              alt={selectedArticle.title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f1f] via-transparent to-transparent" />
          </div>
          <div className="p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
              <span className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 font-semibold">
                {selectedArticle.category}
              </span>
              <span>{selectedArticle.date}</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {selectedArticle.readTime}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{selectedArticle.title}</h1>
            <p className="text-slate-300 leading-relaxed">{selectedArticle.summary}</p>
            <p className="text-slate-300 leading-relaxed border-t border-slate-800 pt-4">
              {selectedArticle.content}
            </p>
          </div>
        </div>
      </article>
    )
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
          Editorial • Sample Demo News
        </span>
        <h1 className="text-3xl font-bold text-white mt-1 flex items-center gap-2.5">
          <Newspaper className="w-7 h-7 text-cyan-400" /> Gaming News & Updates
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Sample announcements, upcoming releases, reviews, and industry briefs.
        </p>
      </div>

      {/* Featured Article */}
      <div
        onClick={() => setSelectedArticle(featured)}
        className="pv-card rounded-3xl overflow-hidden grid lg:grid-cols-12 cursor-pointer group"
      >
        <div className="lg:col-span-7 h-60 lg:h-80 overflow-hidden">
          <GameArtwork
            artKey={featured.artKey}
            imageUrl={featured.imageUrl}
            alt={featured.title}
            className="group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center space-y-3">
          <span className="inline-block w-fit px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
            Featured • {featured.category}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition">
            {featured.title}
          </h2>
          <p className="text-sm text-slate-300 line-clamp-3">{featured.summary}</p>
          <span className="text-xs text-slate-400 pt-2">
            {featured.date} • {featured.readTime}
          </span>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {NEWS_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium border transition ${
              category === cat
                ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-300'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((article) => (
          <article
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="pv-card rounded-2xl overflow-hidden cursor-pointer flex flex-col group"
          >
            <div className="h-44 overflow-hidden">
              <GameArtwork
                artKey={article.artKey}
                imageUrl={article.imageUrl}
                alt={article.title}
                className="group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <span className="text-[11px] font-semibold text-purple-300">
                  {article.category} • {article.date}
                </span>
                <h3 className="font-bold text-base text-white group-hover:text-cyan-300 transition mt-1">
                  {article.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1.5 line-clamp-2">{article.summary}</p>
              </div>
              <span className="text-xs text-cyan-300 font-medium">Read Article →</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
