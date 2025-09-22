# App Customization Guide

## How to Customize Your Ibiza Families App

All customization can be done by editing the `src/config/app.config.ts` file. Here's what you can change:

### 🔗 URLs
Update all the navigation URLs in the `urls` section:
```typescript
urls: {
  home: "/",
  maps: "/maps",
  eatMaps: "/your-eat-maps-url", 
  playMaps: "/your-play-maps-url",
  babysitters: "/your-babysitters-url",
  // ... add more URLs
}
```

### 🎨 Colors
Customize the color scheme in the `colors` section:
```typescript
colors: {
  primary: "#your-primary-color",
  gradients: {
    hero: "your-custom-gradient",
    foodSpots: "your-food-gradient",
    activities: "your-activities-gradient",
    tools: "your-tools-gradient"
  },
  navigation: {
    background: "#your-nav-color"
  }
}
```

### 📝 Content
Update text content, slide information, and button labels:
```typescript
content: {
  heroSlides: [
    {
      title: "Your Custom Title",
      subtitle: "Your Custom Subtitle",
      url: "/your-custom-url"
    }
  ],
  // ... update other content sections
}
```

### 🖼️ Images
Replace image URLs with your own:
```typescript
images: {
  logo: "your-logo-url",
  map: "your-map-image-url",
  icons: {
    // ... your custom icons
  }
}
```

## Quick Customization Examples

### Change Navigation Color
```typescript
navigation: {
  background: "#ff6b6b", // Red navigation
  text: "#ffffff"
}
```

### Update Hero Carousel
```typescript
heroSlides: [
  {
    id: 1,
    image: "your-image-url",
    title: "Your Title",
    subtitle: "Your Subtitle", 
    url: "/your-page"
  }
]
```

### Modify Button URLs
```typescript
mapButtons: [
  {
    title: "Restaurant Map",
    url: "/restaurants"
  },
  {
    title: "Activities Map", 
    url: "/activities"
  }
]
```

The app will automatically use your new configuration without needing to modify individual components!
