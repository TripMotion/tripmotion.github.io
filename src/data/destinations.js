import { img } from './images'

export const destinations = [
  {
    slug: 'agra',
    name: 'Agra',
    state: 'Uttar Pradesh',
    tagline: 'The city of marble',
    summary:
      'Sunrise over the Taj Mahal, the red sandstone walls of Agra Fort and quiet evenings across the Yamuna.',
    highlights: ['Taj Mahal', 'Agra Fort', 'Mehtab Bagh', 'Itmad-ud-Daulah', 'Marble inlay workshops'],
    bestTime: 'Oct – Mar',
    drive: 'Start here · 0 km',
    image: img('taj', 1400),
  },
  {
    slug: 'fatehpur-sikri',
    name: 'Fatehpur Sikri',
    state: 'Uttar Pradesh',
    tagline: "Akbar's lost capital",
    summary:
      'A guided walk through a red sandstone city frozen in time — grand gateways, quiet courtyards and Sufi legends.',
    highlights: ['Buland Darwaza', 'Jama Masjid', 'Diwan-i-Khas', 'Panch Mahal', 'Tomb of Salim Chishti'],
    bestTime: 'Oct – Mar',
    drive: '40 km from Agra',
    image: img('fatehpur', 1400),
  },
  {
    slug: 'mathura-vrindavan',
    name: 'Mathura & Vrindavan',
    state: 'Uttar Pradesh',
    tagline: "Krishna's own backyard",
    summary:
      'Ghats at dawn, temple bells, painted lanes and the warmest hospitality on the Braj circuit.',
    highlights: ['Krishna Janmabhoomi', 'Vishram Ghat', 'Banke Bihari Temple', 'ISKCON Temple', 'Prem Mandir'],
    bestTime: 'Oct – Mar',
    drive: '65 km from Fatehpur Sikri',
    image: img('vrindavan', 1400),
  },
]

export const getDestination = (slug) => destinations.find((d) => d.slug === slug)
