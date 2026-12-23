const uploadedMedia = {
  ...import.meta.glob("../../*.{webp,gif}", {
    eager: true,
    import: "default",
    query: "?url",
  }),
  ...import.meta.glob("../resources/**/*.{jpg,png,webp,mp4}", {
    eager: true,
    import: "default",
    query: "?url",
  }),
};

function media(path, alt, label) {
  const src = uploadedMedia[path];

  if (!src) {
    throw new Error(`Gift media was not found: ${path}`);
  }

  return {
    src,
    alt,
    label,
    type: path.toLowerCase().endsWith(".mp4") ? "video" : "image",
  };
}

export const chapters = [
  {
    id: "welcome",
    title: "For My Bibi ♡",
    subtitle: "A little something made just for you.",
    label: "Welcome",
  },
  {
    id: "memories",
    title: "Our Memories",
    subtitle: "Little moments, countless smiles.",
    label: "Our memories",
  },
  {
    id: "player-two",
    title: "Player 2",
    subtitle: "My favorite teammate.",
    label: "Player 2",
  },
  {
    id: "admiration",
    title: "Things I Love About You",
    subtitle: "It's the little things that make you, you.",
    label: "Things I love",
  },
  {
    id: "beyond-the-screen",
    title: "Beyond the Screen",
    subtitle: "Someday, these moments will be real.",
    label: "Beyond the screen",
  },
  {
    id: "letter",
    title: "My Christmas Letter",
    subtitle: "Something I've been wanting to tell you.",
    label: "Christmas letter",
  },
  {
    id: "final",
    title: "Until Our Next Memory ♡",
    subtitle: "",
    label: "One last thing",
  },
];

export const chapterContent = {
  memories: {
    paragraphs: [
      "We haven't met in person just yet, but somehow, we've already made so many memories together.",
      "From our silly gaming moments to our random conversations, every picture, every laugh, and every little moment has become something I treasure.",
      "Sometimes, I wish I could step right through these pictures and relive those moments with you.",
      "It's funny how someone can feel so close, even from miles away.",
      "And if there's one thing I know, it's that I wouldn't trade these little memories for anything.",
    ],
  },
  playerTwo: {
    paragraphs: [
      "I never thought playing games with someone could become one of my favorite parts of the day. But somehow, you made even the simplest games feel special.",
      "Whether we're winning, losing, laughing at silly things, or just messing around, I always find myself enjoying every moment with you.",
      "It's never really just about the game. It's about having you there, sharing laughs, making memories, and creating little moments I wish would last longer.",
      "If I could choose my teammate every single time, I'd still choose you.",
    ],
    gallery: [
      media(
        "../resources/player-2/1f1dadf5-f76b-469e-93ec-f846e5684090.jpg",
        "A saved game moment",
      ),
      media(
        "../resources/player-2/45b36c3b-e3c6-4cc7-83e1-f527aef2713e.jpg",
        "A saved game moment",
      ),
      media(
        "../resources/player-2/47e3e051-3cb9-4585-9bef-560b50b17ab9.jpg",
        "A saved game moment",
      ),
      media(
        "../resources/player-2/66bd2548-15ec-4e83-9e97-d8c37f7d09de.jpg",
        "A saved game moment",
      ),
      media(
        "../resources/player-2/6cdeec80-f2db-4f2d-8633-00dc1951c998.jpg",
        "A saved game moment",
      ),
      media(
        "../resources/player-2/9E66F850-7D63-4873-9A7D-C3CC6F4BA031.webp",
        "A saved game moment",
      ),
      media(
        "../resources/player-2/ab4f573c-a4dc-4184-bba4-90527990e004.jpg",
        "A saved game moment",
      ),
      media(
        "../resources/player-2/D827D3DF-C84F-4E79-BA17-01ADF1BD3BC8.webp",
        "A saved game moment",
      ),
      media(
        "../resources/player-2/dd05777b-8b5b-453f-80ee-bff336b5986a (1).jpg",
        "A saved game moment",
      ),
      media(
        "../resources/player-2/df60cdd3-dc83-453a-888c-f381bc11ca10 (1).jpg",
        "A saved game moment",
      ),
      media(
        "../resources/player-2/EF75C967-E748-477A-8F45-A9D765A54373.webp",
        "A saved game moment",
      ),
      media(
        "../resources/player-2/Screenshot 2026-07-22 162925.png",
        "A saved game moment",
      ),
    ],
  },
  admiration: {
    paragraphs: [
      "There are so many things I adore about you, and some might seem like the smallest details. But to me, they're the things that make you so special.",
      "I love how beautiful you are, even on the days when you can't see it yourself. I wish you could see yourself through my eyes, because maybe then you'd understand just how lovely you truly are.",
      "I love the way you treat other people, too. The kindness and thoughtfulness you show, even in the little things, say so much about the person you are. It's one of the many things that make me admire your heart.",
      "I love how thoughtful you can be, even when we're not talking or when we're apart. Even after the day we lost contact, you still found ways to show that you cared. Those little gestures meant more to me than you probably realize.",
      "And most of all, I love you for being you. Your personality, your little habits, the way you make me smile, and all the things that make you uniquely yourself.",
      "You don't have to change a thing to become someone worth loving. I wouldn't want you to be anyone else. It's simply the way you are that makes you so special to me.",
    ],
    cardsTitle: "The little things I love about you:",
  },
  beyondTheScreen: {
    paragraphs: [
      "We've spent so much time seeing each other through screens, sharing smiles through video calls, and imagining what it would be like to finally be together.",
      "Sometimes, I catch myself wishing I could turn those video calls into real hugs, those little smiles into moments right beside you, and those imagined pictures into actual memories.",
      "I know we haven't had the chance to meet yet, but I look forward to the day I won't have to say goodbye through a screen.",
      "Until then, I'll keep looking forward to the day we finally get to make all these dreams a reality.",
    ],
    gallery: [
      media(
        "../resources/beyond-the-screen/c45e5267-7c64-467f-86f8-7d8e777c9f06.jpg",
        "A saved moment together",
      ),
      media(
        "../resources/beyond-the-screen/d55f6df5-d16b-48e7-a1d5-d8c8f1f05355.jpg",
        "A saved moment together",
      ),
      media(
        "../resources/beyond-the-screen/25240159-889b-419f-8a8e-3b83107925a0.jpg",
        "A saved video-call moment",
      ),
    ],
  },
};

export const compliments = [
  "Your personality and all the little things that make you uniquely you.",
  "How beautiful you are, even when you don't see it yourself.",
  "The kindness and care you show through the way you treat others.",
  "The way you make me smile just by being yourself.",
];

export const christmasLetter = [
  "My Bibi,",
  "I know our story didn't exactly have the easiest beginning. We've had our ups and downs, moments when things weren't easy, and times when we had to understand each other a little more. But through everything, I'm still grateful that our paths crossed and that I got to know someone like you.",
  "I want you to know how much you mean to me. You have become such a beautiful part of my days, and even the simplest moments with you have found a special place in my heart.",
  "I know I haven't held your hand, hugged you, or stood beside you in person yet. But that doesn't change how much I appreciate you and how beautiful you are in my eyes. I look forward to the day I can finally see you without a screen between us.",
  "I'm not here just for the happy moments. I want to understand you, grow with you, and be there through the difficult days too. I know love isn't always easy, and I don't expect everything to be perfect. What I want is to keep learning, communicating, and making things work together.",
  "I want to continue pursuing you, not just through sweet words, but through my actions. I want to show you that my intentions are genuine. I want to cherish you, make you feel appreciated, and remind you that you're someone worth choosing every day.",
  "And when I think about my future, I can't help but hope that you'll be part of it. I have dreams I want to accomplish, places I want to visit, and countless memories I still want to make. And if life allows us, I would love to experience those things with you.",
  "I don't know exactly what every chapter of our story will look like, but I know I want to give this a genuine chance. I want to make this work, and I'm willing to put in the effort to build something beautiful with you.",
  "Thank you for being part of my life, for every laugh, every game, every conversation, and every little moment we've shared.",
  "And as we welcome another year, I hope this isn't just a beautiful chapter we leave behind in December. I hope it's the beginning of many more years of memories, laughter, little adventures, and moments we get to share together. I want to celebrate more Christmases with you, welcome more New Years with you, and look back someday knowing that we kept choosing each other through every season.",
  "I know I can't promise that every year will be easy, but I hope I can keep showing you that you're someone I want beside me through it all. Here's to another year of getting to know each other, growing together, and hopefully getting a little closer to all the things we've dreamed of.",
  "Merry Christmas and Happy New Year, my Bibi.",
  "You mean more to me than words can ever fully explain.",
  "Thank you for being one of the most beautiful unexpected parts of my year. And if I could wish for one thing as another year begins, it would be to have more years with you.",
  "With all my love,",
  "Ken ♡",
];

export const finalMessage = [
  "This little website may end here, but I hope our story has so much more left to unfold.",
  "More laughter, more games, more pictures, more conversations, and hopefully, more moments together beyond the screen.",
  "Until the day I finally get to hold you close, here's a little reminder that someone is always happy to have you in his life.",
  "Merry Christmas, My Bibi. 🌹",
];
