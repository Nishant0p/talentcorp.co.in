import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, ArrowLeft, Tag, Share2, Copy, MessageCircle, CheckCircle } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { extractMediaUrl, extractMediaVariants, fetchNews, parseMarkdown } from '../../utils/strapi';
import { useEffect, useState } from 'react';
import localNews from '../../data/localNews';
import useSEO from '../../hooks/useSEO';
import SnowfallEffect from '../../components/SnowfallEffect';
import CelebrationConfetti from '../../components/CelebrationConfetti';
import ChampionFireworks from '../../components/ChampionFireworks';

const stripHtml = (value) => {
  if (!value) return '';
  return String(value).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
};

const defaultEventsList = [];

const NewsDetailPage = () => {
  const { newsId } = useParams();
  const [items, setItems] = useState([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const load = async () => {
      const data = await fetchNews();
      setItems([...localNews, ...defaultEventsList, ...data]);
    };

    load();
  }, []);

  const newsItem = useMemo(
    () => items.find((item) => String(item.documentId || item.id) === String(newsId)),
    [items, newsId]
  );

  const isChristmasPost = useMemo(() => {
    if (!newsItem) return false;
    const idStr = String(newsItem.id || '');
    const docIdStr = String(newsItem.documentId || '');
    return (
      idStr === '108' ||
      docIdStr === 'e4mza3fuuno7p9dtggvfk3ry' ||
      /christmas/i.test(newsItem.title || '')
    );
  }, [newsItem]);

  const isUtsavCelebrationPost = useMemo(() => {
    if (!newsItem) return false;
    const idStr = String(newsItem.id || '');
    const docIdStr = String(newsItem.documentId || '');
    return (
      idStr === '116' ||
      idStr === '113' ||
      docIdStr === 'kmcqeujkl5ahvcexak5u39ef' ||
      docIdStr === 'jifax9bhjzsgukm8hj9y2vln'
    );
  }, [newsItem]);

  const fireworksTheme = useMemo(() => {
    if (!newsItem) return null;
    const idStr = String(newsItem.id || '');
    const docIdStr = String(newsItem.documentId || '');
    const title = newsItem.title || '';
    if (
      idStr === '109' ||
      docIdStr === 'qxrna0lvwd3atezhi2fld6fe' ||
      /crowned champions/i.test(title)
    ) {
      return 'vidarbha';
    }
    if (
      idStr === '111' ||
      docIdStr === 'bxq4uuytt8mt1zm5cbhvcvbo' ||
      /chennai kings.*runners-up/i.test(title)
    ) {
      return 'chennai';
    }
    return null;
  }, [newsItem]);

  const imageUrl = useMemo(() => {
    if (!newsItem || !newsItem.image) return 'https://tsplgroup.in/tspl%20main%20logo.png';
    const variants = extractMediaVariants(newsItem.image);
    return variants.original || variants.large || variants.medium || extractMediaUrl(newsItem.image);
  }, [newsItem]);

  const cleanDescription = useMemo(() => {
    if (!newsItem) return '';
    const cleanDesc = stripHtml(newsItem.description).replace(/\s+/g, ' ').trim();
    return cleanDesc.length > 160 ? cleanDesc.slice(0, 160) + '...' : cleanDesc;
  }, [newsItem]);

  useSEO({
    title: newsItem ? `${newsItem.title} | TSPL Group` : 'News Detail | TSPL Group',
    description: cleanDescription,
    image: imageUrl,
    url: typeof window !== 'undefined' ? window.location.href : '',
    type: 'article',
  });

  const shareUrl = typeof window !== 'undefined' ? window.location.href : `https://tsplgroup.in/news-events/${newsId}`;

  const shareText = useMemo(() => {
    if (!newsItem) return '';
    const cleanDesc = stripHtml(newsItem.description)
      .replace(/\s+/g, ' ')
      .trim();
    const truncatedDesc = cleanDesc.length > 200 ? cleanDesc.slice(0, 200) + '...' : cleanDesc;
    return `${newsItem.title}\n\n${truncatedDesc}\n\nRead more here:`;
  }, [newsItem]);

  const handleShareWhatsApp = () => {
    const message = `*${newsItem?.title || 'TSPL News'}*\n${shareUrl}\n\n${stripHtml(newsItem?.description || '').slice(0, 180)}...`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleShareFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank');
  };

  const handleShareLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: newsItem.title,
          text: stripHtml(newsItem.description),
          url: shareUrl,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    }
  };

  const related = useMemo(() => {
    if (!newsItem) return [];
    return items
      .filter((item) => String(item.documentId || item.id) !== String(newsId))
      .slice(0, 3);
  }, [items, newsItem, newsId]);

  if (!newsItem) {
    return (
      <div className="min-h-screen bg-white text-slate-800">
        <Navbar />
        <main className="mx-auto max-w-4xl px-6 py-36">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">News</p>
          <h1 className="mt-3 text-4xl font-bold text-slate-900">News item not found</h1>
          <p className="mt-4 text-slate-600">The requested update may have been removed or is not published yet.</p>
          <Link to="/news-events" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white">
            <ArrowLeft size={16} />
            Back to News
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-800">
      {isChristmasPost && <SnowfallEffect />}
      {isUtsavCelebrationPost && <CelebrationConfetti key={`confetti-${newsItem.documentId || newsItem.id}`} />}
      {fireworksTheme && (
        <ChampionFireworks
          key={`fireworks-${fireworksTheme}-${newsItem.documentId || newsItem.id}`}
          theme={fireworksTheme}
        />
      )}
      <Navbar />

      <main className="mx-auto max-w-6xl px-6 py-28">
        <Link to="/news-events" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700">
          <ArrowLeft size={16} />
          Back to News & Events
        </Link>

        <article className="mt-6 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
          <img
            src={newsItem.image ? extractMediaUrl(newsItem.image) : 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80'}
            alt={newsItem.title || 'News cover'}
            className="h-[280px] w-full object-cover md:h-[420px]"
          />

          <div className="p-6 md:p-10">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6 text-sm text-slate-500">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 font-semibold text-orange-600">
                  <Tag size={14} />
                  {newsItem.tag || 'News'}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar size={14} />
                  {newsItem.date || '-'}
                </span>
              </div>

              {/* Share Toolbar */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mr-1">Share:</span>
                <button
                  onClick={handleShareWhatsApp}
                  title="Share on WhatsApp"
                  className="rounded-full bg-green-50 p-2 text-green-600 hover:bg-green-100 transition-colors cursor-pointer"
                >
                  <MessageCircle size={16} />
                </button>
                <button
                  onClick={handleShareFacebook}
                  title="Share on Facebook"
                  className="rounded-full bg-blue-50 p-2 text-blue-600 hover:bg-blue-100 transition-colors cursor-pointer"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </button>
                <button
                  onClick={handleShareLinkedIn}
                  title="Share on LinkedIn"
                  className="rounded-full bg-indigo-50 p-2 text-indigo-600 hover:bg-indigo-100 transition-colors cursor-pointer"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </button>
                <button
                  onClick={handleCopyLink}
                  title={copied ? "Link Copied!" : "Copy Link"}
                  className={`rounded-full p-2 transition-colors cursor-pointer ${copied ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  {copied ? <CheckCircle size={16} /> : <Copy size={16} />}
                </button>
                {typeof navigator !== 'undefined' && navigator.share && (
                  <button
                    onClick={handleNativeShare}
                    title="Share via Device"
                    className="rounded-full bg-orange-50 p-2 text-orange-600 hover:bg-orange-100 transition-colors cursor-pointer"
                  >
                    <Share2 size={16} />
                  </button>
                )}
              </div>
            </div>

            <h1 className="text-3xl font-bold leading-tight text-slate-900 md:text-4xl">{newsItem.title}</h1>

            <div className="prose prose-slate mt-6 max-w-none text-slate-700">
              {newsItem.description ? (
                <div dangerouslySetInnerHTML={{ __html: parseMarkdown(newsItem.description) }} />
              ) : (
                <p>No description available.</p>
              )}
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-slate-900">Related Updates</h2>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {related.map((item) => {
                const itemId = item.documentId || item.id;
                return (
                  <Link key={itemId} to={`/news-events/${itemId}`} className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
                    <img
                      src={item.image ? extractMediaUrl(item.image) : 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=400'}
                      alt={item.title}
                      className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="p-4">
                      <p className="text-xs font-semibold uppercase tracking-widest text-orange-500">{item.tag || 'News'}</p>
                      <h3 className="mt-2 line-clamp-2 font-bold text-slate-900">{item.title}</h3>
                      <p className="mt-2 line-clamp-2 text-sm text-slate-600">{stripHtml(item.description)}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default NewsDetailPage;
