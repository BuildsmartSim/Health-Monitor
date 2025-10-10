# MovieMind Design Tokens

## Color Palette
- **Background (`--bg`)**: `#0B0B0C`
- **Surface (`--surface`)**: `#131316`
- **Border (`--border`)**: `#232327`
- **Text (`--text`)**: `#F2F2F5`
- **Muted (`--muted`)**: `#B6B6BD`
- **Accent (`--accent`)**: `#7AA2FF`
- **Error (`--error`)**: `#FF6B6B`
- **Success (`--success`)**: `#58D6A8`

## Typography
- **Primary typeface**: Inter, system sans-serif fallback
- **Base font size**: 16px
- **Heading weight**: 600 (semi-bold)
- **Body weight**: 400–500 depending on emphasis

## Spacing
- **Base unit**: 8px
- **Key increments**: 8px, 16px, 24px, 32px, 40px

## Radius
- **Panel radius**: 18px
- **Poster radius**: 12px

## Motion
- **Standard transition**: 120ms–180ms ease-out
- **Card replace**: 300ms crossfade/transition (handled via CSS transitions)
- **Reduce motion**: Respect `prefers-reduced-motion` by disabling transitions

## Layout
- **Max width (test flow)**: 720–840px
- **Max width (reveal)**: up to 960px for three-column layout
- **Minimum touch target height**: 48–56px

## Accessibility Notes
- Maintain 4.5:1 contrast between text and background.
- Use visible focus states with accent outline.
- Prompt changes must announce via `aria-live` polite regions.
