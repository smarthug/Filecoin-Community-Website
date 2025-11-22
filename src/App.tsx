import React, { useState } from 'react';
import { 
  TrendingUp, 
  MessageSquare, 
  Users, 
  ArrowUpRight, 
  ArrowDownRight, 
  Search, 
  Menu, 
  Bell, 
  Database, 
  ShieldCheck, 
  Clock,
  ChevronUp
} from 'lucide-react';
import { motion } from 'motion/react';

// -----------------------------------------------------------------------------
// Types & Mock Data
// -----------------------------------------------------------------------------

interface Post {
  id: string;
  title: string;
  author: string;
  views: number;
  comments: number;
  likes: number;
  timeAgo: string;
  tag: 'Analysis' | 'News' | 'Question' | 'Humor';
}

interface MarketData {
  price: number;
  change24h: number;
  marketCap: string;
  storagePower: string;
}

const MOCK_POSTS: Post[] = [
  { id: '1', title: '파일코인 2025년 가격 예측 분석 보고서', author: 'CryptoAnalyst', views: 1240, comments: 45, likes: 120, timeAgo: '2시간 전', tag: 'Analysis' },
  { id: '2', title: '지금 진입해도 늦지 않았나요? 뉴비 질문입니다.', author: 'FileNewbie', views: 850, comments: 32, likes: 15, timeAgo: '4시간 전', tag: 'Question' },
  { id: '3', title: 'FVM(파일코인 가상머신) 업데이트 이후 변화 정리', author: 'TechGuru', views: 2100, comments: 12, likes: 340, timeAgo: '6시간 전', tag: 'News' },
  { id: '4', title: '채굴 수익률 인증합니다 (스토리지 제공자)', author: 'MinerKing', views: 3400, comments: 88, likes: 512, timeAgo: '1일 전', tag: 'Analysis' },
  { id: '5', title: '이더리움이랑 비교했을 때 장점', author: 'Web3Lover', views: 600, comments: 18, likes: 45, timeAgo: '1일 전', tag: 'Analysis' },
];

const MOCK_RANKING = [
  { rank: 1, title: '⚠️ 긴급: 바이낸스 상장 관련 루머 팩트체크', views: 5420 },
  { rank: 2, title: '채굴 수익률 인증합니다 (스토리지 제공자)', views: 3400 },
  { rank: 3, title: 'FVM 업데이트 이후 변화 정리', views: 2100 },
  { rank: 4, title: '파일코인 2025년 가격 예측', views: 1240 },
  { rank: 5, title: '저점 매수 구간 공유합니다', views: 1100 },
];

const MARKET_DATA: MarketData = {
  price: 4.35,
  change24h: 2.5,
  marketCap: "$2.4B",
  storagePower: "18.2 EiB"
};

// -----------------------------------------------------------------------------
// Components
// -----------------------------------------------------------------------------

const Header = () => (
  <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
    <div className="container mx-auto px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-gradient-to-tr from-cyan-400 to-blue-600 rounded-full flex items-center justify-center">
          <span className="font-bold text-white">F</span>
        </div>
        <span className="text-xl font-bold text-slate-100 tracking-tight">FileConnect</span>
      </div>

      <nav className="hidden md:flex items-center gap-8">
        <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm font-medium">홈</a>
        <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm font-medium">토론</a>
        <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm font-medium">정보</a>
        <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm font-medium">채굴</a>
      </nav>

      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-400 hover:text-white">
          <Search size={20} />
        </button>
        <button className="hidden md:block px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-full transition-colors border border-slate-700">
          지갑 연결
        </button>
        <button className="md:hidden p-2 text-slate-400">
          <Menu size={24} />
        </button>
      </div>
    </div>
  </header>
);

const MarketTicker = () => (
  <div className="bg-slate-900 border-b border-slate-800 py-2 overflow-hidden">
    <div className="container mx-auto px-4 flex items-center gap-6 text-xs md:text-sm overflow-x-auto whitespace-nowrap no-scrollbar">
      <div className="flex items-center gap-2">
        <span className="text-slate-400">FIL Price:</span>
        <span className="text-white font-bold">${MARKET_DATA.price}</span>
        <span className={`flex items-center ${MARKET_DATA.change24h >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
          {MARKET_DATA.change24h >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {Math.abs(MARKET_DATA.change24h)}%
        </span>
      </div>
      <div className="w-px h-4 bg-slate-800" />
      <div className="flex items-center gap-2">
        <span className="text-slate-400">Market Cap:</span>
        <span className="text-white">{MARKET_DATA.marketCap}</span>
      </div>
      <div className="w-px h-4 bg-slate-800" />
      <div className="flex items-center gap-2">
        <span className="text-slate-400">Network Power:</span>
        <span className="text-cyan-400">{MARKET_DATA.storagePower}</span>
      </div>
    </div>
  </div>
);

const Hero = () => (
  <section className="relative py-12 md:py-20 overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950" />
    <div className="container mx-auto px-4 relative z-10 text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-block py-1 px-3 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-bold mb-4 border border-cyan-500/20">
          Filecoin Community Korea
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight">
          분산형 웹의 미래,<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            투자의 확신을 찾다
          </span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-8">
          파일코인(FIL) 투자자와 개발자를 위한 국내 최대 커뮤니티.<br />
          최신 뉴스, 심층 분석, 그리고 실시간 토론에 참여하세요.
        </p>
        <div className="flex justify-center gap-4">
          <button className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold rounded-lg shadow-lg shadow-cyan-500/20 transition-all">
            커뮤니티 참여하기
          </button>
          <button className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium rounded-lg border border-slate-700 transition-all">
            가이드 보기
          </button>
        </div>
      </motion.div>
    </div>
  </section>
);

const RankingWidget = () => {
  return (
    <motion.div 
      className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="p-4 border-b border-slate-800 bg-slate-900 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="text-rose-500" size={20} />
          <h3 className="font-bold text-white">실시간 인기글</h3>
        </div>
        <span className="text-xs text-slate-500 flex items-center gap-1">
          <Clock size={12} /> 1시간 기준
        </span>
      </div>
      <div className="divide-y divide-slate-800/50">
        {MOCK_RANKING.map((item, index) => (
          <div key={index} className="p-4 hover:bg-slate-800/50 transition-colors group cursor-pointer flex items-start gap-3">
            <div className={`
              w-6 h-6 flex-shrink-0 flex items-center justify-center rounded text-xs font-bold
              ${index === 0 ? 'bg-yellow-500/20 text-yellow-400' : 
                index === 1 ? 'bg-slate-400/20 text-slate-300' : 
                index === 2 ? 'bg-orange-700/20 text-orange-400' : 'text-slate-500'}
            `}>
              {item.rank}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-slate-200 font-medium truncate group-hover:text-cyan-400 transition-colors">
                {item.title}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                조회수 {item.views.toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="p-3 bg-slate-900/30 text-center">
        <button className="text-xs text-slate-400 hover:text-white transition-colors font-medium">
          전체 랭킹 보기
        </button>
      </div>
    </motion.div>
  );
};

const CategoryTag = ({ type }: { type: Post['tag'] }) => {
  const styles = {
    Analysis: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    News: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    Question: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Humor: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  };

  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${styles[type]}`}>
      {type === 'Analysis' ? '분석' : type === 'News' ? '뉴스' : type === 'Question' ? '질문' : '유머'}
    </span>
  );
};

const PostCard = ({ post }: { post: Post }) => (
  <div className="p-5 bg-slate-900/30 border border-slate-800 rounded-xl hover:border-slate-600 transition-all cursor-pointer group">
    <div className="flex items-center gap-2 mb-3">
      <CategoryTag type={post.tag} />
      <span className="text-xs text-slate-500">{post.author}</span>
      <span className="text-xs text-slate-600">•</span>
      <span className="text-xs text-slate-500">{post.timeAgo}</span>
    </div>
    <h3 className="text-lg font-semibold text-slate-200 group-hover:text-cyan-400 transition-colors mb-3">
      {post.title}
    </h3>
    <div className="flex items-center gap-4 text-slate-500 text-xs">
      <div className="flex items-center gap-1">
        <Users size={14} />
        <span>{post.views}</span>
      </div>
      <div className="flex items-center gap-1">
        <MessageSquare size={14} />
        <span>{post.comments}</span>
      </div>
      <div className="flex items-center gap-1">
        <ChevronUp size={14} />
        <span>{post.likes}</span>
      </div>
    </div>
  </div>
);

const StatsCard = ({ icon: Icon, label, value, subValue }: any) => (
  <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl flex items-center gap-4">
    <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-cyan-400">
      <Icon size={20} />
    </div>
    <div>
      <p className="text-xs text-slate-500 font-medium">{label}</p>
      <p className="text-lg font-bold text-white">{value}</p>
      {subValue && <p className="text-xs text-slate-400">{subValue}</p>}
    </div>
  </div>
);

// -----------------------------------------------------------------------------
// Main App Component
// -----------------------------------------------------------------------------

export default function App() {
  const [activeTab, setActiveTab] = useState('trending');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30">
      <Header />
      <MarketTicker />
      
      <main>
        <Hero />

        <div className="container mx-auto px-4 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Main Feed Section (Left) */}
            <div className="lg:col-span-8">
              {/* Tabs */}
              <div className="flex items-center gap-6 border-b border-slate-800 mb-6">
                {['trending', 'latest', 'analysis'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 text-sm font-medium transition-all relative ${
                      activeTab === tab ? 'text-cyan-400' : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    {tab === 'trending' ? '인기 토론' : tab === 'latest' ? '최신글' : '전문가 분석'}
                    {activeTab === tab && (
                      <motion.div 
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400"
                      />
                    )}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                {MOCK_POSTS.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
              
              <div className="mt-8 text-center">
                <button className="px-6 py-2 bg-slate-900 hover:bg-slate-800 text-slate-400 rounded-full text-sm transition-colors border border-slate-800">
                  더 많은 글 보기
                </button>
              </div>
            </div>

            {/* Sidebar Section (Right) */}
            <div className="lg:col-span-4 space-y-6">
              {/* Ranking Widget (Key Requirement) */}
              <RankingWidget />

              {/* Quick Stats */}
              <div className="grid grid-cols-1 gap-3">
                <StatsCard 
                  icon={Database} 
                  label="총 스토리지 용량" 
                  value="18.2 EiB" 
                  subValue="전세계 데이터 센터"
                />
                <StatsCard 
                  icon={ShieldCheck} 
                  label="활성 거래 건수" 
                  value="3.4M+" 
                  subValue="지난 24시간"
                />
              </div>

              {/* Banner / CTA */}
              <div className="p-6 rounded-xl bg-gradient-to-br from-blue-900/40 to-cyan-900/40 border border-blue-500/20 text-center">
                <h4 className="font-bold text-white mb-2">투자가치가 궁금하신가요?</h4>
                <p className="text-xs text-slate-300 mb-4">
                  검증된 전문가들의 리포트를 확인하고<br/>직접 질문을 남겨보세요.
                </p>
                <button className="w-full py-2 bg-white text-slate-900 font-bold rounded text-sm hover:bg-slate-100 transition-colors">
                  글 쓰기
                </button>
              </div>
            </div>

          </div>
        </div>
      </main>

      <footer className="border-t border-slate-900 py-12 bg-slate-950">
        <div className="container mx-auto px-4 text-center md:text-left">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h5 className="font-bold text-white mb-4">FileConnect</h5>
              <p className="text-sm text-slate-500">
                파일코인 투자자와 생태계 참여자를 위한<br/>No.1 커뮤니티 플랫폼
              </p>
            </div>
            <div>
              <h6 className="font-bold text-slate-300 mb-3 text-sm">커뮤니티</h6>
              <ul className="space-y-2 text-sm text-slate-500">
                <li><a href="#" className="hover:text-cyan-400">자유게시판</a></li>
                <li><a href="#" className="hover:text-cyan-400">질문과 답변</a></li>
                <li><a href="#" className="hover:text-cyan-400">채굴 정보</a></li>
              </ul>
            </div>
            <div>
              <h6 className="font-bold text-slate-300 mb-3 text-sm">정보</h6>
              <ul className="space-y-2 text-sm text-slate-500">
                <li><a href="#" className="hover:text-cyan-400">코인 시세</a></li>
                <li><a href="#" className="hover:text-cyan-400">시장 분석</a></li>
                <li><a href="#" className="hover:text-cyan-400">이벤트</a></li>
              </ul>
            </div>
            <div>
              <h6 className="font-bold text-slate-300 mb-3 text-sm">지원</h6>
              <ul className="space-y-2 text-sm text-slate-500">
                <li><a href="#" className="hover:text-cyan-400">이용약관</a></li>
                <li><a href="#" className="hover:text-cyan-400">개인정보처리방침</a></li>
                <li><a href="#" className="hover:text-cyan-400">문의하기</a></li>
              </ul>
            </div>
          </div>
          <div className="text-xs text-slate-600 pt-8 border-t border-slate-900">
            &copy; 2025 FileConnect. All rights reserved. 투자에 대한 책임은 본인에게 있습니다.
          </div>
        </div>
      </footer>
    </div>
  );
}
