import type { MemoryItem, VideoMemoryItem } from '../utils/gallery';

/**
 * Curated assets used directly in Hero, Little Things, and Keepsakes
 * (every single uploaded image also appears inside the Memories gallery).
 */
export const FEATURED_ASSETS = {
  holdingHands: '/assets/aistudio/IMG_20260813_233530_005_723972d7.jpg',
  birthdayKiss: '/assets/aistudio/IMG_20260813_233526_051_9282bf6d.jpg',
  egyptIndiaMap: '/assets/aistudio/IMG_20260813_233527_604_201a3b84.jpg',
  nouranPortrait: '/assets/aistudio/IMG_20261230_230157_925_d909fe70.jpg',
  starKeychainGirl: '/assets/aistudio/IMG_20260717_084226_750_53ae0884.jpg',
  starKeychainBoy: '/assets/aistudio/IMG_20260717_084222_451_847c64eb.jpg',
} as const;

export const MEMORY_ITEMS: readonly MemoryItem[] = [
  {
    id: 'holding-hands',
    src: '/assets/aistudio/IMG_20260813_233530_005_723972d7.jpg',
    alt: 'A sweet imagined childhood portrait of us standing side by side holding hands',
    title: 'Hand in Hand, Always',
    caption:
      'If our story had started years ago, we would still have found each other and never let go.',
    category: 'together',
    momentLabel: 'Together · Favorite',
    aspectClass: 'aspect-[4/5]',
    objectPositionClass: 'object-top',
    tiltClass: '-rotate-1',
    featured: true,
  },
  {
    id: 'birthday-cake-kiss',
    src: '/assets/aistudio/IMG_20260813_233526_051_9282bf6d.jpg',
    alt: 'Childhood birthday cake keepsake photo with a candle and a kiss on the cheek',
    title: 'A Little Birthday Wish',
    caption:
      'Every birthday and every New Year feels warmer knowing I get to dream about sharing it with you.',
    category: 'together',
    momentLabel: 'Together · Keepsake',
    aspectClass: 'aspect-[4/5]',
    objectPositionClass: 'object-center',
    tiltClass: 'rotate-1',
    featured: true,
  },
  {
    id: 'nouran-playful',
    src: '/assets/aistudio/IMG_20261230_230157_925_d909fe70.jpg',
    alt: 'Portrait of Nouran wearing a navy hijab with a red star clip and making a playful peace sign',
    title: 'My Favorite Girl',
    caption:
      'That playful look, the little red star clip, and the smile that makes every ordinary day bright.',
    category: 'nouran',
    momentLabel: 'Nouran · Portrait',
    aspectClass: 'aspect-[4/5]',
    objectPositionClass: 'object-[center_18%]',
    tiltClass: '-rotate-1',
  },
  {
    id: 'egypt-india-map',
    src: '/assets/aistudio/IMG_20260813_233527_604_201a3b84.jpg',
    alt: 'Vintage map showing a flight path connecting India and Egypt with a birthday note for my soulmate',
    title: 'India to Egypt',
    caption:
      'Miles on a map never stood a chance against two hearts pointing in the exact same direction.',
    category: 'keepsakes',
    momentLabel: 'Distance · Promise',
    aspectClass: 'aspect-[3/2]',
    objectPositionClass: 'object-center',
    tiltClass: 'rotate-0',
    featured: true,
  },
  {
    id: 'star-keychain-girl',
    src: '/assets/aistudio/IMG_20260717_084226_750_53ae0884.jpg',
    alt: 'Star-shaped acrylic keychain featuring an illustrated girl in a spotted hijab with a pink bow',
    title: 'Your Little Star Charm',
    caption: 'A pocket-sized reminder of you that belongs everywhere I go.',
    category: 'keepsakes',
    momentLabel: 'Keepsakes · Matching Pair',
    aspectClass: 'aspect-[4/5]',
    objectPositionClass: 'object-center',
    tiltClass: 'rotate-1',
  },
  {
    id: 'star-keychain-boy',
    src: '/assets/aistudio/IMG_20260717_084222_451_847c64eb.jpg',
    alt: 'Star-shaped acrylic keychain featuring an illustrated boy with dark hair in a black shirt',
    title: 'My Matching Star Charm',
    caption: 'Two stars from the same sky — waiting for the day our keychains hang side by side.',
    category: 'keepsakes',
    momentLabel: 'Keepsakes · Matching Pair',
    aspectClass: 'aspect-[4/5]',
    objectPositionClass: 'object-center',
    tiltClass: '-rotate-1',
  },
  {
    id: 'nouran-childhood',
    src: '/assets/aistudio/IMG_20261230_230900_739_0c383def.jpg',
    alt: 'Childhood photo of Nouran smiling and holding up a peace sign in a grey and red shirt',
    title: 'Little Nouran',
    caption: 'The same gentle eyes and bright peace sign — already stealing hearts years ago.',
    category: 'nouran',
    momentLabel: 'Nouran · Childhood',
    aspectClass: 'aspect-[4/5]',
    objectPositionClass: 'object-[center_22%]',
    tiltClass: 'rotate-1',
  },
  {
    id: 'nouran-baby',
    src: '/assets/aistudio/IMG_20260712_184813_626_059f7cf5.jpg',
    alt: 'Baby photo of Nouran in a red ruffled dress sitting on a patterned sofa',
    title: 'Tiny Beginnings',
    caption: 'Look at those chubby cheeks and curly hair — effortlessly adorable since day one.',
    category: 'nouran',
    momentLabel: 'Nouran · Baby Photo',
    aspectClass: 'aspect-[4/5]',
    objectPositionClass: 'object-center',
    tiltClass: '-rotate-1',
  },
  {
    id: 'nouran-silly-filter',
    src: '/assets/aistudio/IMG_20261230_230242_383_a291db05.jpg',
    alt: 'Funny selfie of Nouran winking with a playful beard filter',
    title: 'Pure Comedy Gold',
    caption: 'Proof that I fell for both your sweetest side and the one that always makes me laugh.',
    category: 'nouran',
    momentLabel: 'Nouran · Playful',
    aspectClass: 'aspect-[4/5]',
    objectPositionClass: 'object-[center_20%]',
    tiltClass: 'rotate-1',
  },
  {
    id: 'disney-couple-story',
    src: '/assets/aistudio/IMG_20261230_230231_590_37d4244e.jpg',
    alt: 'Cute cartoon couple illustration card asking which Disney couple are you',
    title: 'Our Fairytale Vibe',
    caption: 'No matter the story, my favorite ending is always the one with you.',
    category: 'together',
    momentLabel: 'Together · Story Moment',
    aspectClass: 'aspect-[4/5]',
    objectPositionClass: 'object-[center_48%]',
    tiltClass: '-rotate-1',
  },
  {
    id: 'boy-car-portrait',
    src: '/assets/aistudio/IMG_20260610_104036_470_38b6c54d.jpg',
    alt: 'Selfie inside a car wearing a black button-up shirt',
    title: 'On the Way to You',
    caption: 'Every quiet ride feels a little lighter when I imagine talking to you.',
    category: 'me',
    momentLabel: 'From Me · Portrait',
    aspectClass: 'aspect-[4/5]',
    objectPositionClass: 'object-[center_30%]',
    tiltClass: 'rotate-1',
  },
  {
    id: 'boy-white-shirt',
    src: '/assets/aistudio/IMG_20260610_104054_874_aeac9859.jpg',
    alt: 'Outdoor portrait in a crisp white shirt beneath green trees and netting',
    title: 'Bright Afternoon',
    caption: 'Sunlit skies and simple days — saving the best memories to tell you about.',
    category: 'me',
    momentLabel: 'From Me · Outdoors',
    aspectClass: 'aspect-[4/5]',
    objectPositionClass: 'object-[center_22%]',
    tiltClass: '-rotate-1',
  },
  {
    id: 'te-tengo-story',
    src: '/assets/aistudio/IMG_20260613_124855_513_bcebb554.jpg',
    alt: 'Warm retro story snapshot captioned Te tengo todo pa mi with a cute glasses filter',
    title: 'Te Tengo Todo Pa Mí',
    caption: 'A little moment kept straight from our favorite stories and late-day messages.',
    category: 'me',
    momentLabel: 'From Me · Story',
    aspectClass: 'aspect-[4/5]',
    objectPositionClass: 'object-[center_52%]',
    tiltClass: 'rotate-1',
  },
  {
    id: 'butterfly-selfie',
    src: '/assets/aistudio/IMG_20260322_121210_714_4742c3b4.webp',
    alt: 'Portrait in a dark hoodie with delicate butterfly filter accents',
    title: 'Quiet Evening',
    caption: 'Soft light, calm thoughts, and you still sitting right at the front of my mind.',
    category: 'me',
    momentLabel: 'From Me · Late Night',
    aspectClass: 'aspect-[4/5]',
    objectPositionClass: 'object-center',
    rotationDeg: -90,
    rotatedScale: 1.48,
    tiltClass: '-rotate-1',
  },
] as const;

export const VIDEO_PLACEHOLDERS: readonly VideoMemoryItem[] = [
  {
    id: 'video-01',
    title: 'Our Favorite Moment',
    caption:
      'Replace with your H.264 MP4 clip (AAC audio) at public/assets/videos/our-memory-01.mp4 — or load a video from your device below to preview right now.',
    placeholderPath: './assets/videos/our-memory-01.mp4',
    posterSrc: '/assets/aistudio/IMG_20260813_233526_051_9282bf6d.jpg',
    durationHint: 'H.264 MP4 · playsinline ready',
  },
  {
    id: 'video-02',
    title: 'A Message for 2027',
    caption:
      'Replace with your second clip at public/assets/videos/our-memory-02.mp4 — works smoothly on Android Chrome and iOS Safari with manual play controls.',
    placeholderPath: './assets/videos/our-memory-02.mp4',
    posterSrc: '/assets/aistudio/IMG_20260813_233530_005_723972d7.jpg',
    durationHint: 'H.264 MP4 · manual play only',
  },
] as const;

/** Exact wording requested by the user — preserved faithfully line by line. */
export const LITTLE_THINGS_LINES: readonly string[] = [
  'I love your behaviour, your caring side, your anger, and your smile.',
  'I love your cheeks, your nose, your lips, your eyes, your hands, and your chin.',
  "Actually, I don't think I can choose just a few things because I love everything about you.",
  "It's not just about how you look. It's about the little things that make you who you are.",
  'Every little thing about you is special to me, and I love you so much. ♡',
] as const;

/** Exact complete letter requested by the user — preserved word for word. */
export const LETTER_PARAGRAPHS: readonly string[] = [
  'Dear Nouran,',
  'I hope this year brings us growth, happiness, and success.',
  'Just like we sometimes fight but somehow find our way back to each other, I hope our relationship continues to grow stronger. I want us to keep understanding each other, supporting each other, and choosing patience even when things get difficult.',
  'I have dreams for my future. I want to become a successful person, build a good life, and one day visit Egypt. I also hope to learn more about Islam and, if my beliefs genuinely lead me there, embrace the Muslim faith.',
  'One day, I hope to stand before your father and respectfully ask for your hand in marriage.',
  "I know these dreams aren't easy. There may be many challenges ahead, but I don't want us to lose hope.",
  "Every love story has its own journey, and ours has one too. I hope that when we look back at these days someday, we'll feel proud of how far we've come.",
  "Until that day, let's keep growing, keep dreaming, and keep working towards a beautiful future.",
  'Happy New Year, Nouran. ♡',
  'With love.',
] as const;

export interface DreamItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  promise: string;
  accentImage?: string;
  accentAlt?: string;
  accentPosition?: string;
}

export const DREAM_ITEMS: readonly DreamItem[] = [
  {
    id: 'married',
    number: '01',
    title: 'Getting Married 💍',
    subtitle: 'Standing respectfully before your father and beginning our forever.',
    promise:
      'Every patient day and honest prayer brings us one step closer to the moment we finally say yes to a lifetime side by side.',
    accentImage: '/assets/aistudio/IMG_20260813_233530_005_723972d7.jpg',
    accentAlt: 'Holding hands keepsake portrait',
    accentPosition: 'object-top',
  },
  {
    id: 'millionaires',
    number: '02',
    title: 'Becoming Millionaires 💰',
    subtitle: 'Working hard, building something real, and creating comfort together.',
    promise:
      'We dream big and stay grounded — supporting each other through late nights until our hard work becomes peace, freedom, and security.',
    accentImage: '/assets/aistudio/IMG_20260717_084222_451_847c64eb.jpg',
    accentAlt: 'Matching star keychain keepsake',
    accentPosition: 'object-center',
  },
  {
    id: 'travel',
    number: '03',
    title: 'Travelling the World ✈️',
    subtitle: 'Starting with that first flight to Egypt and never stopping from there.',
    promise:
      'Turning that red line on the map between India and Egypt into real boarding passes, laughter in new cities, and sunsets across the world.',
    accentImage: '/assets/aistudio/IMG_20260813_233527_604_201a3b84.jpg',
    accentAlt: 'Vintage map connecting India and Egypt with a flight path',
    accentPosition: 'object-center',
  },
  {
    id: 'dream-life',
    number: '04',
    title: 'Building Our Dream Life 🏡',
    subtitle: 'A peaceful home filled with faith, kindness, laughter, and warmth.',
    promise:
      'No distance left between us — just ordinary mornings, shared dinners, soft music, and a life we are deeply proud to call ours.',
    accentImage: '/assets/aistudio/IMG_20260813_233526_051_9282bf6d.jpg',
    accentAlt: 'Childhood birthday cake kiss keepsake',
    accentPosition: 'object-[center_28%]',
  },
] as const;
