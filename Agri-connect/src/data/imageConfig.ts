// Image configuration - Change these URLs to use your own images
export const imageConfig = {
  farmers: {
    farmer1: '/images/farmers/farmer1.jpg',
    farmer2: '/images/farmers/farmer2.jpg',
    farmer3: '/images/farmers/farmer3.jpg',
    farmer4: '/images/farmers/farmer4.jpg'
  },
  products: {
    // Fruits
    mangoes: 'https://images.pexels.com/photos/61127/pexels-photo-61127.jpeg?auto=compress&cs=tinysrgb&w=500',
    bananas: 'https://images.pexels.com/photos/2872755/pexels-photo-2872755.jpeg?auto=compress&cs=tinysrgb&w=500',
    oranges: 'https://images.pexels.com/photos/161559/background-bitter-breakfast-bright-161559.jpeg?auto=compress&cs=tinysrgb&w=500',
    apples: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=compress&cs=tinysrgb&w=500',
    grapes: 'https://images.pexels.com/photos/708777/pexels-photo-708777.jpeg?auto=compress&cs=tinysrgb&w=500',
    strawberries: 'https://images.pexels.com/photos/89778/strawberries-frisch-ripe-sweet-89778.jpeg?auto=compress&cs=tinysrgb&w=500',
    
    // Vegetables
    tomatoes: 'https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=500',
    carrots: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=500',
    spinach: 'https://images.pexels.com/photos/2325843/pexels-photo-2325843.jpeg?auto=compress&cs=tinysrgb&w=500',
    bellPeppers: 'https://images.pexels.com/photos/128536/pexels-photo-128536.jpeg?auto=compress&cs=tinysrgb&w=500',
    broccoli: 'https://images.pexels.com/photos/47347/broccoli-vegetable-food-healthy-47347.jpeg?auto=compress&cs=tinysrgb&w=500',
    onions: 'https://images.pexels.com/photos/144248/onions-food-vegetables-healthy-144248.jpeg?auto=compress&cs=tinysrgb&w=500',
    potatoes: 'https://images.pexels.com/photos/144248/potatoes-vegetables-erdfrucht-bio-144248.jpeg?auto=compress&cs=tinysrgb&w=500',
    cabbage: 'https://images.pexels.com/photos/51312/kohl-vegetables-brassica-oleracea-var-capitata-f-alba-51312.jpeg?auto=compress&cs=tinysrgb&w=500',
    
    // Flowers
    roses: 'https://images.pexels.com/photos/736230/pexels-photo-736230.jpeg?auto=compress&cs=tinysrgb&w=500',
    jasmine: 'https://images.pexels.com/photos/1408221/pexels-photo-1408221.jpeg?auto=compress&cs=tinysrgb&w=500',
    marigold: 'https://images.pexels.com/photos/1407305/pexels-photo-1407305.jpeg?auto=compress&cs=tinysrgb&w=500',
    sunflowers: 'https://images.pexels.com/photos/36729/sunflower-yellow-bright-flora.jpeg?auto=compress&cs=tinysrgb&w=500'
  },
  subscription: {
    familyEssentials: '/images/farmers/farmer5.jpg',
    fruitLover: 'https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=500',
    organicPremium: 'images/farmers/farmer6.jpg'
  },
  stories: {
    story1: '/images/farmers/farmer1.jpg',
    story2: '/images/farmers/farmer2.jpg',
    story3: '/images/farmers/farmer3.jpg',
    story4: '/images/farmers/farmer4.jpg',
    story5: 'https://images.pexels.com/photos/1128678/pexels-photo-1128678.jpeg?auto=compress&cs=tinysrgb&w=500',
    story6: 'https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=500',
    story7: 'https://images.pexels.com/photos/1458671/pexels-photo-1458671.jpeg?auto=compress&cs=tinysrgb&w=500',
    story8: 'https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=500'
  },
  cropVotes: {
    dragonFruit: 'https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=300',
    purpleCabbage: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=300',
    orchids: 'https://images.pexels.com/photos/736230/pexels-photo-736230.jpeg?auto=compress&cs=tinysrgb&w=300',
    avocado: 'https://images.pexels.com/photos/557659/pexels-photo-557659.jpeg?auto=compress&cs=tinysrgb&w=300',
    kale: 'https://images.pexels.com/photos/2325843/pexels-photo-2325843.jpeg?auto=compress&cs=tinysrgb&w=300'
  }
};

// Helper function to get image URL
export const getImageUrl = (category: keyof typeof imageConfig, imageName: string): string => {
  return imageConfig[category][imageName as keyof typeof imageConfig[typeof category]] || '';
};
