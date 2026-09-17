import React, { useState } from 'react';
import { BLOG_POSTS } from '../data/mockData';
import { BlogPost, Language } from '../types';
import {
  BookOpen,
  Calendar,
  Clock,
  User,
  ArrowRight,
  X,
  Share2,
  Tag,
  CheckCircle2,
} from 'lucide-react';

interface BlogSectionProps {
  language: Language;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ language }) => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Toutes les actualités' },
    { id: 'Gestion de Flotte', label: 'Gestion de Flotte' },
    { id: 'Vidéosurveillance & IA', label: 'Vidéosurveillance & IA' },
    { id: 'Réglementation & Droit', label: 'Législation & ARTCI' },
  ];

  const filteredPosts = BLOG_POSTS.filter(
    (post) => activeCategory === 'all' || post.category === activeCategory
  );

  return (
    <section id="blog-section" className="py-20 bg-white px-4 sm:px-6 lg:px-8 border-b border-slate-200">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-4 shadow-xs">
            <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
            <span>Veille & Connaissances Métier</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Actualités, Sécurité Routière & Innovations
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Conseils d’experts, analyses sectorielles et guides juridiques pour optimiser votre flotte et sécuriser vos actifs en Côte d’Ivoire.
          </p>

          {/* Categories */}
          <div className="flex items-center justify-center gap-2 flex-wrap mt-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`text-xs px-3.5 py-1.5 rounded-lg font-bold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-50 text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-emerald-500/50 hover:shadow-lg transition-all duration-300 shadow-xs group cursor-pointer"
              onClick={() => setSelectedPost(post)}
            >
              <div className="p-6">
                <div className="flex items-center justify-between text-[11px] text-emerald-700 font-bold mb-3">
                  <span className="bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    {post.category}
                  </span>
                  <span className="text-slate-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {post.readTime}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-2 mb-3">
                  {post.title}
                </h3>

                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                  {post.excerpt}
                </p>
              </div>

              <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-white border border-slate-200 text-emerald-700 font-bold flex items-center justify-center text-[10px] shadow-xs">
                    {post.author.charAt(0)}
                  </div>
                  <div className="text-left">
                    <span className="text-slate-900 font-semibold block text-[11px]">
                      {post.author}
                    </span>
                    <span className="text-[10px] text-slate-500">{post.date}</span>
                  </div>
                </div>

                <span className="text-emerald-700 font-bold text-xs flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Lire ➔
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Detail Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white border border-slate-200 w-full max-w-3xl rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-slate-200 pb-4 mb-6">
              <div>
                <div className="flex items-center gap-2 text-xs text-emerald-700 font-bold mb-2">
                  <span className="bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    {selectedPost.category}
                  </span>
                  <span>•</span>
                  <span className="text-slate-500">{selectedPost.date}</span>
                  <span>•</span>
                  <span className="text-slate-500">{selectedPost.readTime}</span>
                </div>
                <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {selectedPost.title}
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  Par <strong className="text-slate-900">{selectedPost.author}</strong> ({selectedPost.authorRole})
                </p>
              </div>
              <button
                onClick={() => setSelectedPost(null)}
                className="p-2 text-slate-400 hover:text-slate-800 rounded-xl hover:bg-slate-100"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
              {selectedPost.content.map((paragraph, idx) => (
                <p key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-slate-200">
              {selectedPost.tags.map((tag, i) => (
                <span key={i} className="text-[11px] px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-700 flex items-center gap-1">
                  <Tag className="w-3 h-3 text-emerald-600" /> #{tag}
                </span>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedPost(null)}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm"
              >
                Fermer la lecture
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
