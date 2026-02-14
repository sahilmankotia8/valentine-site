// ============================================
// DIGITAL VAULT OF LOVE - CONFIGURATION
// ============================================
// Customize this file to personalize the app for your loved one!

export const config = {
  // ============================================
  // PERSONAL DETAILS
  // ============================================
  partnerName: "My Avu", // Change to your partner's name
  yourName: "Sahil", // Your name
  
  // ============================================
  // VAULT UNLOCK CODE
  // ============================================
  // This is the secret code to unlock the vault
  // Examples: "02142024" (anniversary), "0214" (Valentine's Day), "iloveyou"
  unlockCode: "avu", // Change this to your special code
  
  // ============================================
  // OPEN WHEN ENVELOPES
  // ============================================
  // Each envelope contains a message, image, or link
  envelopes: [
    {
      id: 1,
      label: "Open when you miss me",
      type: "message", // "message", "image", or "link"
      content: "I miss you too my love! Remember, distance means nothing when someone means everything. You're always in my heart so always keep smiling :). 💕",
      image: "/images/envelope_miss_me.png", // Beautiful romantic illustration
      link: null, // Optional: external link (e.g., Spotify playlist)
    },
    {
      id: 2,
      label: "Open when you're sad",
      type: "message",
      content: "My dear avu, I know things are tough right now, but remember: you are stronger than you think, braver than you believe, and i love you more than you know. I'm always here for you and we will be together for sure. ❤️",
      image: "/images/envelope_sad.png",
      link: null,
    },
    {
      id: 3,
      label: "Open when you need a laugh",
      type: "message",
      content: "i miss you my avu, but i also miss your laugh. Remember that time we laughed so hard we cried? Let's have more moments like that soon! 😂",
      image: "/images/envelope_laugh.png",
      link: null,
    },
    {
      id: 4,
      label: "Open when you can't sleep",
      type: "link",
      content: "Here's a playlist I made for you. Close your eyes and let the music carry you to dreamland. Sweet dreams, my love. 🌙",
      image: "/images/envelope_sleep.png",
      link: "https://open.spotify.com/playlist/37i9dQZF1DWZd79rJ6a7lp", // Replace with your playlist
    },
    {
      id: 5,
      label: "Open when you need motivation",
      type: "message",
      content: "You are capable of amazing things! Don't let anyone (including yourself) tell you otherwise. I believe in you more than you'll ever know. 💪✨",
      image: "/images/envelope_motivation.png",
      link: null,
    },
    {
      id: 6,
      label: "Open when you just want to feel loved",
      type: "message",
      content: "I love you for everything you are and everything you do. 💖",
      image: "/images/tuesday.jpg",
      link: null,
    },
  ],
  
  // ============================================
  // COUPON BOOK
  // ============================================
  // Digital coupons your partner can "redeem"
  coupons: [
    {
      id: 1,
      title: "One Free Foot Rub",
      description: "Redeemable anytime, anywhere. No expiration date!",
      icon: "💆",
    },
    {
      id: 2,
      title: "Dinner at Your Favorite Place",
      description: "You pick the restaurant, I'll pick up the bill.",
      icon: "🍽️",
    },
    {
      id: 3,
      title: "Movie Night of Your Choice",
      description: "Even if it's a rom-com I've seen 100 times.",
      icon: "🎬",
    },
    {
      id: 4,
      title: "One Day of No Arguments",
      description: "I'll agree with everything you say. Use wisely!",
      icon: "🤝",
    },
    {
      id: 5,
      title: "Breakfast in Bed",
      description: "Pancakes, waffles, or whatever your heart desires.",
      icon: "🥞",
    },
    {
      id: 6,
      title: "Surprise gift",
      description: "Let me plan everything. Just show up and enjoy!",
      icon: "🎁",
    },
  ],
  
  // ============================================
  // THEME CUSTOMIZATION (Advanced)
  // ============================================
  theme: {
    primaryColor: "#D4AF37", // Gold
    secondaryColor: "#C9A0DC", // Lavender
    backgroundColor: "#1a0a2e", // Deep purple/midnight
    textColor: "#ffffff",
  },
};
