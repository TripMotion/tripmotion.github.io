const commons = (file, w) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${w}`

export const photos = {
  // Agra
  taj: (w) => commons('Taj Mahal, Agra, India edit3.jpg', w),
  tajGarden: (w) => commons('Taj Mahal (Edited).jpeg', w),
  agraFort: (w) => commons('Agra 03-2016 10 Agra Fort.jpg', w),
  agraFortDetail: (w) => commons('Agra 03-2016 13 Agra Fort.jpg', w),

  // Fatehpur Sikri
  fatehpur: (w) => commons('Fatehpur Sikri near Agra 2016-03 img09.jpg', w),
  fatehpurArch: (w) => commons('Fatehpur Sikri near Agra 2016-03 img05.jpg', w),

  // Mathura / Vrindavan (Braj)
  mathura: (w) => commons('Vishram Ghat.jpg', w),
  vrindavan: (w) => commons('Prem Mandir Vrindavan, Mathura, Uttar Pradesh, India (2014).jpg', w),
  temple: (w) => commons('PremMandirSideViewFromCanteen.jpg', w),
  mathuraTemple: (w) => commons('Mathura Temple-Mathura-India0002.JPG', w),
}

export const img = (key, w = 1200) => (photos[key] ?? photos.taj)(w)

export const ogImage = photos.taj(1200)
