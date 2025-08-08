import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { FarmersPage } from './components/FarmersPage';
import { FarmerProfile } from './components/FarmerProfile';
import { ProducePage } from './components/ProducePage';
import { SubscriptionPage } from './components/SubscriptionPage';
import { CropPollPage } from './components/CropPollPage';
import { FarmStoriesPage } from './components/FarmStoriesPage';
import { ChatPage } from './components/ChatPage';
import { CartPage } from './components/CartPage';
import { PaymentPage } from './components/PaymentPage';
import { AppProvider } from './contexts/AppContext';
import { cropVotes } from './data/mockData';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [pageData, setPageData] = useState<any>(null);

  const handlePageChange = (page: string, data?: any) => {
    setCurrentPage(page);
    setPageData(data || null);
    window.scrollTo(0, 0);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onPageChange={handlePageChange} />;
      case 'farmers':
        return <FarmersPage onPageChange={handlePageChange} />;
      case 'farmer-profile':
        return (
          <FarmerProfile
            farmerId={pageData?.farmerId}
            onPageChange={handlePageChange}
          />
        );
      case 'produce':
        return <ProducePage onPageChange={handlePageChange} />;
      case 'subscription':
        return <SubscriptionPage onPageChange={handlePageChange} />;
      case 'poll':
        return <CropPollPage onPageChange={handlePageChange} />;
      case 'stories':
        return <FarmStoriesPage onPageChange={handlePageChange} />;
      case 'chat':
        return <ChatPage onPageChange={handlePageChange} />;
      case 'cart':
        return <CartPage onPageChange={handlePageChange} />;
      case 'payment':
        return (
          <PaymentPage
            paymentData={pageData}
            onPageChange={handlePageChange}
          />
        );
      default:
        return <HomePage onPageChange={handlePageChange} />;
    }
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-50">
        <Navbar currentPage={currentPage} onPageChange={handlePageChange} />
        <main>{renderCurrentPage()}</main>
      </div>
    </AppProvider>
  );
}

export default App;