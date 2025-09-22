export const APP_CONFIG = {
  // App Information
  name: "Ibiza Families",
  shortName: "IbizaFam",
  description: "Your complete family guide to Ibiza - activities, food, maps and more",
  
  // URLs and Navigation
  urls: {
    home: "/",
    maps: "/maps",
    eatMaps: "/eatmaps", 
    playMaps: "/map-spots",
    favorites: "/favorites",
    babysitters: "/babysitters-ibiza",
    foodAI: "/fooddai",
    plans: "/plans",
    english: "/english",
    spanish: "/espanol",
    privacyPolicy: "/privacy-policy"
  },

  // Colors and Theme
  colors: {
    primary: "#7aa1d2",        // Main blue
    secondary: "#cc95c0",      // Purple/pink
    accent: "#dbd4b4",         // Light yellow/beige
    background: "#ffffff",     // White background
    surface: "#f8f9fa",        // Light gray surface
    text: {
      primary: "#1a1a1a",      // Dark text
      secondary: "#6b7280",    // Gray text
      light: "#ffffff"         // White text
    },
    gradients: {
      hero: "linear-gradient(to bottom, rgba(135, 206, 235, 0.4) 0%, rgba(255, 182, 193, 0.4) 100%)", // Monte Carlo gradient
      foodSpots: "linear-gradient(135deg, #dbeafe 0%, #bfdbfe 50%, #c084fc 100%)",
      activities: "linear-gradient(135deg, #fef3c7 0%, #fed7aa 50%, #fdba74 100%)",
      tools: "linear-gradient(135deg, #dbeafe 0%, #e879f9 50%, #f9a8d4 100%)",
      monteCarlo: "linear-gradient(to bottom, rgba(135, 206, 235, 0.4) 0%, rgba(255, 182, 193, 0.4) 100%)"
    },
    navigation: {
      background: "#a855f7",   // Purple navigation
      text: "#ffffff"          // White text
    }
  },

  // Content
  content: {
    heroSlides: [
      {
        id: 1,
        image: "https://c.animaapp.com/mfpf3zdpNRfUXi/img/screenshot-2025-09-18-at-15-40-22.png",
        title: "August Family Favorites",
        subtitle: "Plan #23: Glam at Parco's Boho...",
        url: "/plans/i/90174630/23-chill-swim-glamp-parco-ibizas-boho-pool"
      },
      {
        id: 2,
        image: "https://c.animaapp.com/mfpf3zdpNRfUXi/assets/3.jpg",
        title: "September Family Favorites", 
        subtitle: "Plan #100: Kid's Photo Safari",
        url: "/plans/i/90199002/100-kids-photo-safari-handmade-holiday-memory-book"
      },
      {
        id: 3,
        image: "https://c.animaapp.com/mfpf3zdpNRfUXi/assets/2.jpg",
        title: "October Family Favorites", 
        subtitle: "Plan #45: Beach Day Adventures",
        url: "/plans/i/90199003/45-beach-day-adventures"
      }
    ],
    toolsSlides: [
      {
        id: 1,
        title: "Family Tools",
        subtitle: "To find your Ibiza babysitter...",
        buttonText: "IBIZA BABYSITTERS",
        url: "/babysitters-ibiza"
      },
      {
        id: 2,
        title: "Family Tools",
        subtitle: "For picky eaters...",
        buttonText: "OUR KIDS FOOD AI",
        url: "/fooddai"
      }
    ],
    gridItems: [
      {
        title: "All Best Family Food",
        subtitle: "SPOTS",
        url: "/eatmaps",
        gradient: "foodSpots"
      },
      {
        title: "Top 100 Family Plans",
        subtitle: "ACTIVITIES", 
        url: "/plans",
        gradient: "activities"
      }
    ],
    mapButtons: [
      {
        title: "Eat Map",
        url: "/eatmaps",
        icon: "heart"
      },
      {
        title: "Play Map", 
        url: "/map-spots",
        icon: "heart"
      }
    ],
    exploreButtons: [
      {
        title: "Explore more...",
        url: "/english"
      },
      {
        title: "Explora más...",
        url: "/espanol"
      }
    ]
  },

  // Images
  images: {
    logo: "https://c.animaapp.com/mfpf3zdpNRfUXi/assets/7.png",
    map: "https://c.animaapp.com/mfpf3zdpNRfUXi/img/screenshot-2025-09-18-at-15-40-49.png",
    icons: {
      search: "https://c.animaapp.com/mfpf3zdpNRfUXi/assets/icon-3.svg",
      home: "https://c.animaapp.com/mfpf3zdpNRfUXi/assets/icon-1.svg",
      maps: "https://c.animaapp.com/mfpf3zdpNRfUXi/assets/icon-2.svg",
      eat: "https://c.animaapp.com/mfpf3zdpNRfUXi/assets/icon-4.svg",
      play: "https://c.animaapp.com/mfpf3zdpNRfUXi/assets/icon-5.svg",
      explore: "https://c.animaapp.com/mfpf3zdpNRfUXi/assets/icon-6.svg"
    }
  }
};
