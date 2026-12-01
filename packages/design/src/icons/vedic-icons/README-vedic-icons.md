# Vedic Icons

A React wrapper for [@yantrakit/vedic-icons](https://www.npmjs.com/package/@yantrakit/vedic-icons) - a pure CSS, class-based icon library inspired by Indian art, culture, and sacred geometry.

## Installation

The package is already installed as part of `@repo/design`:

```bash
pnpm add @yantrakit/vedic-icons
```

## Usage

### Basic Usage

```tsx
import { VedicIcon, VedicIconSolid, VedicIconOutlined } from "@repo/design/icons";

// Using the generic component
<VedicIcon name="ganesha" style="solid" size="lg" />

// Using solid variant
<VedicIconSolid name="om" size="xl" />

// Using outlined variant
<VedicIconOutlined name="lotus" size="md" />
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | **required** | The icon name (without `vi-` prefix) |
| `style` | `"solid" \| "outlined"` | `"solid"` | Icon style variant |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl" \| "2xl" \| number` | `"md"` | Icon size |
| `className` | `string` | - | Additional CSS classes |
| `aria-label` | `string` | - | Accessibility label |

### Size Mapping

| Size | Value |
|------|-------|
| `xs` | `0.75rem` (12px) |
| `sm` | `1rem` (16px) |
| `md` | `1.25rem` (20px) |
| `lg` | `1.5rem` (24px) |
| `xl` | `2rem` (32px) |
| `2xl` | `3rem` (48px) |
| `number` | Custom pixel value |

### Creating Custom Icon Components

```tsx
import { createVedicIcon } from "@repo/design/icons";

const GaneshaIcon = createVedicIcon("ganesha", "solid");
const OmIcon = createVedicIcon("om", "solid");
const LotusIcon = createVedicIcon("lotus", "outlined");

// Use like any other component
<GaneshaIcon size="xl" className="text-orange-500" />
<OmIcon size="lg" />
<LotusIcon size="md" />
```

### Importing CSS Directly

If you need to use the CSS classes directly (e.g., for non-React usage or custom components):

```tsx
import styles from "@repo/design/icons/vedic.css";

// Or import the CSS module
import vedicStyles from "@repo/design/icons/vedic-icons.module.css";

<i className={`${vedicStyles.vi} ${vedicStyles["vi-solid"]} ${vedicStyles["vi-ganesha"]}`} />
```

## Available Icons

The library includes 300+ icons across categories:

### Deities & Spiritual
- `ganesha`, `shiva`, `vishnu`, `durga`, `lakshmi`, `saraswati`, `krishna`, `rama`, `hanumaan`, `kali`, `bhairava`, `murugan`, `ayyappa`, `buddha`, `mahavira`, `guru`, `sai`, `shirdi-sai`, `shankara`, `ramakrishna`, `vivekananda`

### Sacred Symbols
- `om`, `swastika`, `swastika-lotus`, `swastika-book`, `trishul`, `trishul-02`, `damru`, `shankh`, `chakra`, `chakra-02`, `kalash`, `kalash-swastika`, `rudraksha`, `tilak`, `vibhuti`, `namaste`, `pranam`, `aarti`, `deepak`, `diya`, `havan`, `yagna`, `jap-mala`, `prayer-wheel`

### Temples & Architecture
- `temple`, `mandir`, `gurudwara`, `golden-temple`, `hawa-mahal`, `taj-mahal`, `qutub-minar`, `charminar`, `konark-sun-temple`, `red-fort`, `india-gate`, `rashtrapati-bhavan`, `parliament`, `jaisalmer-fort`, `hawa-mahal`, `meenakshi-temple`, `jagannatha`, `pashupatinath`, `somnath`, `kedarnath`, `badrinath`

### Festivals & Celebrations
- `diwali-lamps`, `diwali-deepak`, `holi`, `rakhi`, `raksha-bandhan`, `pongal`, `onam`, `ganesh-chaturthi`, `navratri`, `dussehra`, `karva-chauth`, `bhai-dooj`, `makar-sankranti`, `lohri`, `baisakhi`, `eid`, `christmas`, `new-year`

### Nature & Animals
- `lotus`, `marigold`, `rose`, `sunflower`, `peacock`, `elephant`, `cow`, `bull`, `lion`, `tiger`, `monkey`, `snake`, `eagle`, `swan`, `parrot`, `peepal`, `banyan`, `tulsi`, `neem`, `mango`, `coconut`

### Musical Instruments
- `sitar`, `tabla`, `tanpura`, `flute`, `bansuri`, `shehnai`, `damru`, `mridangam`, `veena`, `santoor`, `harmonium`, `kartal`, `manjira`, `shankh`

### Food & Cuisine
- `laddu`, `modak`, `barfi`, `jalebi`, `gulab-jamun`, `rasgulla`, `kheer`, `pongal`, `biryani`, `samosa`, `pakora`, `chai`, `lassi`, `thali`, `pani-puri`, `dosa`, `idli`, `vada`

### Daily Life & Culture
- `rangoli`, `mehndi`, `bindi`, `bangles`, `saree`, `dhoti`, `kurta`, `pagdi`, `turban`, `mala`, `kumkum`, `haldi`, `chandan`, `sindoor`, `alta`, `kajal`, `nose-ring`, `earrings`, `necklace`, `anklet`, `payal`

### Zodiac & Astrology
- `aries`, `taurus`, `gemini`, `cancer`, `leo`, `virgo`, `libra`, `scorpio`, `sagittarius`, `capricorn`, `aquarius`, `pisces`, `nakshatra`, `graha`, `yoga`, `karana`, `tithi`, `panchang`

### Sports & Games
- `cricket`, `cricket-bat`, `cricket-ball`, `cricket-stumps`, `cricket-helmet`, `cricket-pads`, `cricket-gloves`, `kabaddi`, `kho-kho`, `chess`, `carrom`, `ludo`, `snakes-ladders`, `kite`, `gilli-danda`

### Modern India
- `rocket`, `satellite`, `isro`, `chandrayaan`, `mangalyaan`, `vande-bharat`, `metro`, `bullet-train`, `digital-india`, `startup-india`, `make-in-india`, `skill-india`, `ayushman-bharat`, `swachh-bharat`, `beti-bachao`, `fit-india`

## Icon Categories (outlined style)

The outlined style has slightly different icons. Some icons are only available in one style. Check the [official demo](https://vedic-icons.yantrakit.com) for the complete list.

## Accessibility

Always provide an `aria-label` for decorative icons that convey meaning:

```tsx
<VedicIconSolid name="ganesha" aria-label="Lord Ganesha" />
<VedicIconSolid name="om" aria-hidden="true" /> // For purely decorative icons
```

## Styling

Icons inherit `currentColor` by default, so they match the text color:

```tsx
<div className="text-orange-500">
  <VedicIconSolid name="om" size="xl" />
</div>

<div className="text-emerald-600">
  <VedicIconSolid name="lotus" size="lg" />
</div>
```

## License

MIT License - see [@yantrakit/vedic-icons](https://github.com/yantrakitinc/package.yantrakit.vedic-icons) for details.