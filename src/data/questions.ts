export type Difficulty = 'Kolay' | 'Orta' | 'Zor';
export type MediaType = 'video' | 'image' | 'text';

export interface Question {
  id: number;
  type: MediaType;
  mediaSrc?: string; // video url veya image url
  stopTime?: number; // Sadece videolar için (kaçıncı saniyede duracak)
  timerSeconds: number; // Soruya özel süre
  difficulty: Difficulty;
  questionText: string;
  hasOptions: boolean;
  options?: string[];
  answer: string;
}

export const questions: Question[] = [
  {
    id: 1,
    type: "image",
    mediaSrc: "/images/lakap.jpeg",
    timerSeconds: 30,
    difficulty: "Zor",
    questionText: "Fotoğraftaki kişinin lakabı nedir?",
    hasOptions: true,
    options: [
      "A) Ebola Erdal",
      "B) Kobra Erdal",
      "C) Vileda Erdal ",
      "D) Mendil Erdal"
    ],
    answer: "C) Vileda Erdal "
  },
  {
    id: 2,
    type: "video",
    mediaSrc: "/videos/buadam.mp4",
    stopTime: 3,
    timerSeconds: 30,
    difficulty: "Orta",
    questionText: "Kerpeten Ali bu adam hakkında devamında ne söylemiştir? ",
    hasOptions: false,
    answer: "Oyunu icat eden adam"
  },
  {
    id: 3,
    type: "image",
    mediaSrc: "/images/odtu.jpeg",
    timerSeconds: 20,
    difficulty: "Kolay",
    questionText: "Odtü'de neyin ne işi vardır?",
    hasOptions: true,
    options: [
      "A) Öğrenci",
      "B) Çam ağacı",
      "C) Türk Bayrağı",
      "D) TOMA"
    ],
    answer: "D) TOMA"
  },
  {
    id: 4,
    type: "image",
    mediaSrc: "/images/kopekbaligi.jpeg",
    timerSeconds: 25,
    difficulty: "Orta",
    questionText: "Türkiyeden bıkan köpekbalığı hangi kıyıya vurmuştur?",
    hasOptions: true,
    options: [
      "A) İzmir",
      "B) Antalya",
      "C) Ankara",
      "D) Mersin"
    ],
    answer: "B) Antalya"
  },
  {
    id: 5,
    type: "video",
    mediaSrc: "/videos/kuzey.mp4",
    stopTime: 3,
    timerSeconds: 30,
    difficulty: "Orta",
    questionText: "Videoda ben dönücem dedikten sonra ne söylenmiştir? ",
    hasOptions: false,
    answer: "Sarmadı pek burası."
  },
  {
    id: 6,
    type: "video",
    mediaSrc: "/videos/siyahi.mp4",
    stopTime: 11,
    timerSeconds: 30,
    difficulty: "Kolay",
    questionText: "Videonun geri kalanında adam ne söylemektedir?",
    hasOptions: false,
    answer: "Bunlar ne biçim sorular. Ben saat mi satıyorum?"
  },
  {
    id: 7,
    type: "video",
    mediaSrc: "/videos/kubat.mp4",
    stopTime: 7,
    timerSeconds: 30,
    difficulty: "Orta",
    questionText: "Kubat'ın şaşırdığı şey nedir? ",
    hasOptions: false,
    answer: "10 kadından 5 i dayak yiyorsa 5 i de yemiyor demektir"
  },
  {
    id: 8,
    type: "video",
    mediaSrc: "/videos/polis.mp4",
    stopTime: 6,
    timerSeconds: 25,
    difficulty: "Orta",
    questionText: "Videonun devamında adam ne diye bağırmıştır? ",
    hasOptions: false,
    answer: "POLİSSSSS!"
  },
  {
    id: 9,
    type: "image",
    mediaSrc: "/images/tip.jpeg",
    timerSeconds: 30,
    difficulty: "Zor",
    questionText: "Kyk yurtlarında hangi iki bölüm beraber kalmamalıdır?",
    hasOptions: true,
    options: [
      "A) Endüstri - Yazılım",
      "B) Tıp - Tıbbi Sekreterlik",
      "C) Güzel Sanatlar - Diş",
      "D) Yazılım - Elektrik"
    ],
    answer: "C) Güzel Sanatlar - Diş"
  },
  {
    id: 10,
    type: "video",
    mediaSrc: "/videos/sansar.mp4",
    stopTime: 0.5,
    timerSeconds: 30,
    difficulty: "Orta",
    questionText: "Sansar Salvonun bu videoda sitem ettiği kişi kimlerdir?",
    hasOptions: false,
    answer: "Ailesi"
  },
  {
    id: 11,
    type: "video",
    mediaSrc: "/videos/televole.mp4",
    stopTime: 1,
    timerSeconds: 35,
    difficulty: "Orta",
    questionText: "Videoda geçen en az bir repliği yazınız ",
    hasOptions: false,
    answer: "  "
  },
  {
    id: 12,
    type: "image",
    mediaSrc: "/images/eklervecay.jpeg",
    timerSeconds: 25,
    difficulty: "Orta",
    questionText: "Resimdekilerin ismi nedir?",
    hasOptions: true,
    options: [
      "A) Ekler ve Çay",
      "B) Galetta ve çay",
      "C) Adana kebap ve ayran",
      "D) Galetta ve Ekler"
    ],
    answer: "B) Galetta ve çay"
  },
  {
    id: 13,
    type: "image",
    mediaSrc: "/images/file.jpeg",
    timerSeconds: 30,
    difficulty: "Zor",
    questionText: "Bu kişi ne giymiştir?",
    hasOptions: true,
    options: [
      "A) File Çorap",
      "B) Mini Etek",
      "C) Pembe Tayt",
      "D) Kot Pantolon"
    ],
    answer: "C) Pembe Tayt"
  },
  {
    id: 14,
    type: "video",
    mediaSrc: "/videos/bilalhanzi.mp4",
    stopTime: 0.01,
    timerSeconds: 35,
    difficulty: "Kolay",
    questionText: "Bilah Hancının söylediği bu şarkıda ilk kelimeleri yazınız",
    hasOptions: false,
    answer: "Oh tatlum tatlum bak ne ettin"
  },
  {
    id: 15,
    type: "image",
    mediaSrc: "/images/kedi.jpeg",
    timerSeconds: 25,
    difficulty: "Orta",
    questionText: "Bu kedi nerelidir?",
    hasOptions: true,
    options: [
      "A) Trabzonlu",
      "B) Rizeli",
      "C) Giresunlu ",
      "D) Samsunlu"
    ],
    answer: "C) Giresunlu "
  },
  {
    id: 16,
    type: "video",
    mediaSrc: "/videos/helva.mp4",
    stopTime: 2.2,
    timerSeconds: 30,
    difficulty: "Kolay",
    questionText: "Şarkının devamında söylenen en az bir repliği yazınız?",
    hasOptions: false,
    answer: " "
  },
  {
    id: 17,
    type: "video",
    mediaSrc: "/videos/oynamakistemiyorum.mp4",
    stopTime: 6,
    timerSeconds: 30,
    difficulty: "Orta",
    questionText: "Videonun devamındaki ne söylemiştir? ",
    hasOptions: false,
    answer: "Oynamak istemiyorum"
  },
  {
    id: 18,
    type: "image",
    mediaSrc: "/images/plaka.jpeg",
    timerSeconds: 30,
    difficulty: "Zor",
    questionText: "İnsanları dakikalarca bekleten adama sinirlenip tivit atan hanımefendinin bir sonraki mentte yaptığı şey nedir?",
    hasOptions: true,
    options: [
      "A) Arabadan inip camı kırmıştır",
      "B) Adamla kavga etmiştir",
      "C) Plakayı atmıştır",
      "D) Belediyeyi arayıp şikayet etmiştir"
    ],
    answer: "C) Plakayı atmıştır"
  },
  {
    id: 19,
    type: "image",
    mediaSrc: "/images/selpak.jpeg",
    timerSeconds: 30,
    difficulty: "Zor",
    questionText: "Faili meçhul peçetesini arabada unutan adama karısının taktığı lakap nedir?",
    hasOptions: true,
    options: [
      "A) Selpak",
      "B) Maylo",
      "C) Peçete",
      "D) Tuvalet Kağıdı"
    ],
    answer: "B) Maylo"
  },
  {
    id: 20,
    type: "video",
    mediaSrc: "/videos/idris.mp4",
    stopTime: 10,
    timerSeconds: 35,
    difficulty: "Orta",
    questionText: "Videonun devamında kimin öldüğünü söylemiştir? ",
    hasOptions: false,
    answer: "İdris Koçovalı"
  },
  {
    id: 21,
    type: "image",
    mediaSrc: "/images/ozgeeren.jpeg",
    timerSeconds: 20,
    difficulty: "Kolay",
    questionText: "Bu çiftin ismi nedir?",
    hasOptions: true,
    options: [
      "A) Özge-Eren",
      "B) Özlem-Emre",
      "C) Berkay-Batu",
      "D) İrem-Alperen"
    ],
    answer: "A) Özge-Eren"
  },
  {
    id: 22,
    type: "image",
    mediaSrc: "/images/ocapo.jpeg",
    timerSeconds: 20,
    difficulty: "Kolay",
    questionText: "Kafesteki kişi kimdir?",
    hasOptions: false,
    answer: "Apo"
  },
  {
    id: 23,
    type: "image",
    mediaSrc: "/images/ri2.jpeg",
    timerSeconds: 20,
    difficulty: "Kolay",
    questionText: "Bu sahnede dede Recep'e ilk ne demiştir ?",
    hasOptions: false,
    answer: "Sen seçildin Recep"
  },
  {
    id: 24,
    type: "video",
    mediaSrc: "/videos/nedenbenlen.mp4",
    stopTime: 3.2,
    timerSeconds: 20,
    difficulty: "Kolay",
    questionText: "Videoda Recep İvedik ne söylemiştir? ",
    hasOptions: false,
    answer: "Neden benle geliyon koçum sen"
  },
  {
    id: 25,
    type: "video",
    mediaSrc: "/videos/amabenacim.mp4",
    stopTime: 0.01,
    timerSeconds: 40,
    difficulty: "Zor",
    questionText: "Videonun devamındaki en 3 repliği yazınız ",
    hasOptions: false,
    answer: " "
  },
  {
    id: 26,
    type: "video",
    mediaSrc: "/videos/aho.mp4",
    stopTime: 1.5,
    timerSeconds: 35,
    difficulty: "Orta",
    questionText: "Videonun devamında ne diye bağırmıştır? ",
    hasOptions: false,
    answer: "AHOOOOOOOOOOOOOOOOOOOOOO"
  },
  {
    id: 27,
    type: "video",
    mediaSrc: "/videos/kolonya.mp4",
    stopTime: 1.4,
    timerSeconds: 30,
    difficulty: "Orta",
    questionText: "Videonun devamındaki ilk cümle nedir? ",
    hasOptions: false,
    answer: "Buraya Kolonya Getirebilir misiniz lütfen ?"
  },
  {
    id: 28,
    type: "image",
    mediaSrc: "/images/tarla.jpeg",
    timerSeconds: 20,
    difficulty: "Kolay",
    questionText: "Adamın babası neden Stanley termos almıştır",
    hasOptions: true,
    options: [
      "A) Sanayiye götürmek için",
      "B) Tarlaya götürmek için",
      "C) İnşaata götürmek için ",
      "D) Kütphanede ders çalışmak için"
    ],
    answer: "B) Tarlaya götürmek için"
  },
  {
    id: 29,
    type: "image",
    mediaSrc: "/images/sonersef.jpeg",
    timerSeconds: 25,
    difficulty: "Orta",
    questionText: "Bu ayak kime aittir?",
    hasOptions: true,
    options: [
      "A) Danone Şef",
      "B) Kayıp Lahmacun Memo",
      "C) Somer Şef",
      "D) Mehmet Şef"
    ],
    answer: "C) Somer Şef"
  },
  {
    id: 30,
    type: "video",
    mediaSrc: "/videos/arog.mp4",
    stopTime: 3.5,
    timerSeconds: 20,
    difficulty: "Kolay",
    questionText: "Videoda devamında nasıl penaltı olduğunu söylemiştir? ",
    hasOptions: false,
    answer: "Tersten"
  },
  {
    id: 31,
    type: "video",
    mediaSrc: "/videos/ezel.mp4",
    stopTime: 1.2,
    timerSeconds: 30,
    difficulty: "Kolay",
    questionText: "Devamında dayının söylediği en az 3 repliği yazınız?",
    hasOptions: false,
    answer: " "
  },
  {
    id: 32,
    type: "image",
    mediaSrc: "/images/pipet.jpeg",
    timerSeconds: 30,
    difficulty: "Zor",
    questionText: "Bu kadının istediği şey nedir?",
    hasOptions: true,
    options: [
      "A) Pipet",
      "B) Hatay Usulü Tavuk Döner",
      "C) Kahve",
      "D) Sigara"
    ],
    answer: "A) Pipet"
  },
  {
    id: 33,
    type: "video",
    mediaSrc: "/videos/muzaffer.mp4",
    stopTime: 0.1,
    timerSeconds: 30,
    difficulty: "Orta",
    questionText: "Bu videoda geçen en az 2 repliği söyleyiniz? ",
    hasOptions: false,
    answer: " "
  },
  {
    id: 34,
    type: "video",
    mediaSrc: "/videos/bendegil.mp4",
    stopTime: 5,
    timerSeconds: 30,
    difficulty: "Kolay",
    questionText: "Videonun geri kalanında çocuk nasıl savunma yapmıştır",
    hasOptions: false,
    answer: "Amca ben değil diyorum sana ben yalan söylemem sana"
  },
  {
    id: 35,
    type: "video",
    mediaSrc: "/videos/aykut.mp4",
    stopTime: 5,
    timerSeconds: 30,
    difficulty: "Kolay",
    questionText: "Videonun geri kalanında ne olmaktadır?",
    hasOptions: false,
    answer: "Aykut Elmas kolayı açmaya çalışırken patlamıştır"
  }
];
