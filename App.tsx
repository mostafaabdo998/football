
import React, { useState } from 'react';
import { ViewType, Article, Match, SiteSettings } from './types';
import { INITIAL_ARTICLES, MOCK_MATCHES, INITIAL_SETTINGS } from './constants';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import Home from './pages/Home';
import ArticleView from './pages/ArticleView';
import DashboardOverview from './pages/DashboardOverview';
import PostEditor from './pages/PostEditor';
import ArticleList from './pages/ArticleList';
import MediaLibrary from './pages/MediaLibrary';
import Login from './pages/Login';
import SettingsEditor from './pages/SettingsEditor';
import MatchManager from './pages/MatchManager';

const App: React.FC = () => {
  const [view, setView] = useState<ViewType>('public');
  const [currentPath, setCurrentPath] = useState<string>('home');
  const [articles, setArticles] = useState<Article[]>(INITIAL_ARTICLES);
  const [matches, setMatches] = useState<Match[]>(MOCK_MATCHES);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(INITIAL_SETTINGS);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  const navigateTo = (path: string, payload?: any) => {
    if (path.startsWith('dashboard')) {
      if (!isAuthenticated) {
        setView('public');
        setCurrentPath('login');
        return;
      }
      setView('dashboard');
    } else {
      setView('public');
    }
    
    if (path === 'article' && payload) {
      setSelectedArticle(payload);
    }
    
    if (path === 'dashboard/edit' && payload) {
      setSelectedArticle(payload);
    }
    
    setCurrentPath(path);
    window.scrollTo(0, 0);
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    navigateTo('dashboard');
  };

  const renderPublicContent = () => {
    switch (currentPath) {
      case 'home':
        return <Home articles={articles} matches={matches} onArticleClick={(a) => navigateTo('article', a)} />;
      case 'article':
        return selectedArticle ? <ArticleView article={selectedArticle} /> : <Home articles={articles} matches={matches} onArticleClick={(a) => navigateTo('article', a)} />;
      case 'login':
        return <Login onLogin={handleLogin} />;
      default:
        return <Home articles={articles} matches={matches} onArticleClick={(a) => navigateTo('article', a)} />;
    }
  };

  const renderDashboardContent = () => {
    switch (currentPath) {
      case 'dashboard':
        return <DashboardOverview articles={articles} onEdit={(a) => navigateTo('dashboard/edit', a)} />;
      case 'dashboard/posts':
        return <ArticleList articles={articles} onEdit={(a) => navigateTo('dashboard/edit', a)} />;
      case 'dashboard/new':
      case 'dashboard/edit':
        return <PostEditor 
                  article={currentPath === 'dashboard/edit' ? selectedArticle : null} 
                  onSave={(updatedArticle) => {
                    if (currentPath === 'dashboard/edit') {
                      setArticles(prev => prev.map(a => a.id === updatedArticle.id ? updatedArticle : a));
                    } else {
                      setArticles(prev => [updatedArticle, ...prev]);
                    }
                    navigateTo('dashboard/posts');
                  }}
                  onCancel={() => navigateTo('dashboard/posts')}
                />;
      case 'dashboard/media':
        return <MediaLibrary />;
      case 'dashboard/seo':
        return <SettingsEditor settings={siteSettings} onSave={setSiteSettings} />;
      case 'dashboard/matches':
        return <MatchManager matches={matches} onSave={setMatches} />;
      default:
        return <DashboardOverview articles={articles} onEdit={(a) => navigateTo('dashboard/edit', a)} />;
    }
  };

  return (
    <div className="min-h-screen">
      {view === 'public' ? (
        <PublicLayout onNavigate={navigateTo} settings={siteSettings}>
          {renderPublicContent()}
        </PublicLayout>
      ) : (
        <DashboardLayout onNavigate={navigateTo} currentPath={currentPath}>
          {renderDashboardContent()}
        </DashboardLayout>
      )}
    </div>
  );
};

export default App;
