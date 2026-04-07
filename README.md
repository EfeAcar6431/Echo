# Echo

A short-form vertical video social platform (TikTok/Reels-style) built with React Native and Expo.

## Tech Stack

- **React Native** via **Expo SDK 54** (managed workflow)
- **Expo Router** — file-based navigation
- **Zustand** — state management
- **React Native Reanimated** — animations (heart burst, floating reactions)
- **@gorhom/bottom-sheet** — comments and reaction sheets
- **expo-image** — performant image/GIF rendering
- **TypeScript** throughout

## Getting Started

### Prerequisites

- **Node.js** 18+ installed
- **Expo Go** app on your phone ([iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))
- Both your computer and phone on the **same Wi-Fi network**

### Run the app

```bash
cd Echo
npx expo start
```

This opens the Expo dev tools in your terminal. From there:

- **iOS physical device** — scan the QR code with your iPhone camera
- **Android physical device** — scan the QR code with the Expo Go app
- **iOS Simulator** — press `i` in the terminal (requires Xcode installed)
- **Android Emulator** — press `a` in the terminal (requires Android Studio installed)

> The app uses mock data — no backend or API keys needed. Just start and go.

## Project Structure

```
Echo/
├── app/                        # Screens (Expo Router file-based routes)
│   ├── _layout.tsx             # Root layout + auth gate
│   ├── index.tsx               # Entry redirect (auth check)
│   ├── (auth)/                 # Auth flow
│   │   ├── welcome.tsx         # Welcome screen with CTAs
│   │   ├── login.tsx           # Email/password login
│   │   └── signup.tsx          # Registration form
│   ├── (tabs)/                 # Main tab navigator
│   │   ├── index.tsx           # Feed — vertical video feed
│   │   ├── discover.tsx        # Search & trending topics
│   │   ├── create.tsx          # Camera/upload placeholder
│   │   ├── inbox.tsx           # Notifications
│   │   └── profile.tsx         # Own profile
│   ├── user/[id].tsx           # Other user's profile
│   ├── settings.tsx            # Settings grouped list
│   └── edit-profile.tsx        # Edit profile form (modal)
│
├── components/
│   ├── feed/                   # Video feed components
│   │   ├── VideoCard.tsx       # Full-screen video item
│   │   ├── VideoFeed.tsx       # Snap-scroll FlatList
│   │   ├── ActionBar.tsx       # Right-side action icons
│   │   ├── VideoOverlay.tsx    # Caption, username, sound overlay
│   │   └── HeartAnimation.tsx  # Double-tap heart burst
│   ├── reactions/              # Reaction system
│   │   ├── ReactionSheet.tsx   # Bottom sheet (emoji + GIF tabs)
│   │   ├── ReactionBar.tsx     # Emoji quick-select row
│   │   ├── GifPicker.tsx       # GIF search grid
│   │   └── FloatingReaction.tsx # Floating emoji animation
│   ├── comments/               # Comments
│   │   ├── CommentsSheet.tsx   # Bottom sheet with list + input
│   │   └── CommentItem.tsx     # Single comment row
│   ├── profile/                # Profile components
│   │   ├── ProfileHeader.tsx   # Avatar, stats, follow button
│   │   └── VideoGrid.tsx       # 3-column thumbnail grid
│   ├── search/                 # Discover components
│   │   ├── SearchBar.tsx       # Search input
│   │   ├── TrendingTopics.tsx  # Topic category grid
│   │   └── SearchResults.tsx   # Tabbed results (videos/users/topics)
│   ├── shared/                 # Reusable primitives
│   │   ├── Button.tsx          # Multi-variant button
│   │   ├── Avatar.tsx          # User avatar with optional border
│   │   ├── IconButton.tsx      # Icon + optional label + badge
│   │   └── Badge.tsx           # Colored tag/badge
│   └── auth/                   # Auth form components
│       ├── AuthInput.tsx       # Styled text input with icon
│       └── SocialLoginButtons.tsx # Apple/Google sign-in buttons
│
├── store/                      # Zustand stores
│   ├── useAuthStore.ts         # Auth state (login/signup/logout)
│   ├── useFeedStore.ts         # Video feed + like/bookmark
│   ├── useProfileStore.ts      # Follow/unfollow state
│   └── useReactionStore.ts     # Reactions + floating animations
│
├── constants/
│   ├── colors.ts               # Dark theme palette
│   ├── layout.ts               # Spacing, radius, font size tokens
│   └── mockData.ts             # 8 users, 10 videos, 12 comments, etc.
│
├── types/index.ts              # TypeScript interfaces
└── utils/formatters.ts         # formatCount(), timeAgo()
```

## Screens

| Screen | Description |
|--------|-------------|
| **Welcome** | Gradient background, logo, sign up / log in buttons, Apple & Google social login |
| **Login** | Email + password, forgot password link, social login |
| **Sign Up** | Username, email, password with validation hint |
| **Feed** | Full-screen vertical video feed with snap scroll. Right-side action bar: like, comment, react, share, bookmark. Double-tap to like with heart animation |
| **Discover** | Search bar, 12 trending topic cards, suggested video grid. Search results tabbed by Videos / Users / Topics |
| **Create** | Camera placeholder with record button, gallery shortcut, flip camera. Post flow with caption and tag picker |
| **Inbox** | Sectioned notifications (Today / This Week / Earlier) with type icons and video thumbnails |
| **Profile** | Avatar, stats (following/followers/likes), videos + liked tabs, 3-column video grid |
| **Settings** | Grouped sections: Account, Privacy, Notifications, About, Log Out |
| **Edit Profile** | Form fields for display name, username, bio |

## Design

- **Dark theme**: `#0A0A0A` background, white text
- **Accent**: violet `#8B5CF6` for CTAs and active states
- **Heart**: coral `#FF6B6B` for likes
- Rounded corners (12–16px), blur overlays on bottom sheets

## Notes

- All data is mock/static — no backend required
- Auth "works" via Zustand (tap social login or fill any values to enter the app)
- Videos display as thumbnail images (actual video playback ready to wire up with expo-video)
- The GIF picker uses placeholder Giphy URLs (ready to connect to Tenor/Giphy API)
