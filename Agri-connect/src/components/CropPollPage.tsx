import React, { useEffect } from 'react';
import { ThumbsUp, ThumbsDown, TrendingUp } from 'lucide-react';
import { cropVotes } from '../data/mockData';
import { useAppContext } from '../contexts/AppContext';
import { getTranslation } from '../data/translations';

interface CropPollPageProps {
  onPageChange: (page: string) => void;
}

export function CropPollPage({ onPageChange }: CropPollPageProps) {
  const { state, dispatch } = useAppContext();

  // Initialize crop votes if empty
  useEffect(() => {
    if (state.cropVotes.length === 0) {
      // Initialize with default votes
      cropVotes.forEach(crop => {
        dispatch({ 
          type: 'VOTE_CROP', 
          payload: { cropId: crop.id, vote: 'like' }
        });
        // Remove the vote to reset to null
        dispatch({ 
          type: 'VOTE_CROP', 
          payload: { cropId: crop.id, vote: 'like' }
        });
      });
    }
  }, [dispatch, state.cropVotes.length]);

  const currentCropVotes = state.cropVotes.length > 0 ? state.cropVotes : cropVotes;

  const handleVote = (cropId: string, vote: 'like' | 'dislike') => {
    dispatch({ type: 'VOTE_CROP', payload: { cropId, vote } });
  };

  const sortedCrops = [...currentCropVotes].sort((a, b) => b.votes - a.votes);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'fruits': return 'bg-red-100 text-red-700';
      case 'vegetables': return 'bg-green-100 text-green-700';
      case 'flowers': return 'bg-pink-100 text-pink-700';
      case 'grains': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {getTranslation(state.language, 'poll.title')}
          </h1>
          <p className="text-2xl text-blue-600 font-semibold mb-4">
            {getTranslation(state.language, 'poll.subtitle')}
          </p>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {getTranslation(state.language, 'poll.vote')}
          </p>
        </div>

        {/* Top Voted Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <TrendingUp className="h-6 w-6 text-green-600 mr-2" />
            <h2 className="text-2xl font-bold text-gray-900">Top Voted Crops</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4">
            {sortedCrops.slice(0, 3).map((crop, index) => (
              <div
                key={crop.id}
                className={`relative p-4 rounded-xl border-2 ${
                  index === 0 ? 'border-yellow-400 bg-yellow-50' :
                  index === 1 ? 'border-gray-400 bg-gray-50' :
                  'border-orange-400 bg-orange-50'
                }`}
              >
                <div className={`absolute -top-3 left-4 px-3 py-1 rounded-full text-sm font-bold ${
                  index === 0 ? 'bg-yellow-400 text-yellow-900' :
                  index === 1 ? 'bg-gray-400 text-gray-900' :
                  'bg-orange-400 text-orange-900'
                }`}>
                  #{index + 1}
                </div>
                <img
                  src={crop.image}
                  alt={crop.name}
                  className="w-full h-20 object-cover rounded-lg mb-3"
                />
                <h3 className="font-semibold text-gray-900">{crop.name}</h3>
                <p className="text-sm text-gray-600">{crop.votes} votes</p>
              </div>
            ))}
          </div>
        </div>

        {/* Voting Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {currentCropVotes.map((crop) => (
            <div
              key={crop.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative">
                <img
                  src={crop.image}
                  alt={crop.name}
                  className="w-full h-48 object-cover"
                />
                <span className={`absolute top-4 right-4 px-2 py-1 rounded-full text-xs font-medium capitalize ${getCategoryColor(crop.category)}`}>
                  {crop.category}
                </span>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {crop.name}
                </h3>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-bold text-blue-600">
                    {crop.votes} {getTranslation(state.language, 'poll.votes')}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getCategoryColor(crop.category)}`}>
                    {crop.category}
                  </span>
                </div>
                
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleVote(crop.id, 'like')}
                    className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg font-medium transition-all duration-300 ${
                      crop.userVoted === 'like'
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-green-100 hover:text-green-700'
                    }`}
                  >
                    <ThumbsUp className={`h-4 w-4 ${crop.userVoted === 'like' ? 'fill-current' : ''}`} />
                    <span>Like</span>
                  </button>
                  
                  <button
                    onClick={() => handleVote(crop.id, 'dislike')}
                    className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg font-medium transition-all duration-300 ${
                      crop.userVoted === 'dislike'
                        ? 'bg-red-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-red-100 hover:text-red-700'
                    }`}
                  >
                    <ThumbsDown className={`h-4 w-4 ${crop.userVoted === 'dislike' ? 'fill-current' : ''}`} />
                    <span>Dislike</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Your Voice Matters!</h2>
          <p className="text-xl mb-6">
            Help farmers decide what to grow next season. Your votes directly influence crop planning and ensure you get what you want to eat.
          </p>
          <button
            onClick={() => onPageChange('farmers')}
            className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Meet Our Farmers
          </button>
        </div>
      </div>
    </div>
  );
}