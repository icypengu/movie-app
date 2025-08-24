# Components

This folder contains all reusable components organized by their purpose and scope.

## Structure

```
src/components/
├── ui/           # Basic UI components (Icon, Button, Card, Typography, Input, Badge)
├── layout/       # Layout components (Box, Stack, Grid, Divider)
├── business/     # Business-specific components (MovieCard, ThemeToggle)
└── index.ts      # Main export file
```

## Component Categories

### 🎨 UI Components (`/ui`)
Basic, reusable UI elements that are not specific to any business logic.

- **Icon**: Lucide React Native icons with theme integration
- **Button**: Various button styles with different variants and sizes
- **Card**: Container component with shadows and borders
- **Typography**: Text components with consistent typography scale
- **Input**: Form input component with validation and icons
- **Badge**: Status indicators and tags with different variants

### 📐 Layout Components (`/layout`)
Components for layout and spacing that help structure the UI.

- **Box**: Flexible container with theme-aware spacing and styling
- **Stack**: Layout component for consistent spacing between children
- **Grid**: Responsive grid layout with customizable columns
- **Divider**: Visual separation component with orientation options

### 💼 Business Components (`/business`)
Components specific to the movie app business logic.

- **MovieCard**: Movie display card with favorite functionality
- **ThemeToggle**: Theme switching component

## Custom Hooks

### 🪝 Available Hooks (`/hooks`)

- **useMovies**: Data fetching hooks for movie-related operations
- **useDebounce**: Debounce values for search and input optimization
- **useLocalStorage**: MMKV-based local storage hook
- **useTheme**: Theme management hook with toggle functionality
- **useAppState**: App state monitoring hook

## Usage

### Import from main index
```typescript
import { Icon, Button, Box, MovieCard, Input, Badge } from "@/components";
```

### Import from specific category
```typescript
import { Icon, Button, Input } from "@/components/ui";
import { Box, Stack, Grid } from "@/components/layout";
import { MovieCard } from "@/components/business";
```

### Import hooks
```typescript
import { useDebounce, useTheme, useLocalStorage } from "@/hooks";
```

### Direct import
```typescript
import { Icon } from "@/components/ui/Icon";
import { useDebounce } from "@/hooks/useDebounce";
```

## Component Examples

### Input with Icons
```typescript
<Input
  label="Search Movies"
  placeholder="Enter movie title..."
  leftIcon="Search"
  rightIcon="X"
  onRightIconPress={() => setSearchText("")}
/>
```

### Badge with Status
```typescript
<Badge variant="success" dot>
  Available
</Badge>
```

### Grid Layout
```typescript
<Grid columns={2} spacing="md">
  <MovieCard movie={movie1} />
  <MovieCard movie={movie2} />
  <MovieCard movie={movie3} />
  <MovieCard movie={movie4} />
</Grid>
```

### Debounced Search
```typescript
const [searchText, setSearchText] = useState("");
const debouncedSearch = useDebounce(searchText, 500);

useEffect(() => {
  if (debouncedSearch) {
    searchMovies(debouncedSearch);
  }
}, [debouncedSearch]);
```

## Design System Integration

All components are built with:
- **Unistyles** for theme management
- **Design tokens** for consistent spacing, colors, and typography
- **TypeScript** for type safety
- **Theme-aware** styling that adapts to light/dark modes
- **MMKV storage** for persistent data
- **Lucide React Native** for consistent icons
