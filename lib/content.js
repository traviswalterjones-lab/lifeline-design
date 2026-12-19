// Shared content for the Lifeline site.

export const HARPER_URL =
  "https://www.harpercollins.com/products/lifeline-john-donnelly?variant=44717895581730&utm_source=aps&utm_medium=advt&utm_campaign=aps";

export const RETAILERS = [
  { name: "HarperCollins", url: HARPER_URL },
  { name: "Amazon", url: "https://www.amazon.com/dp/0063483084?tag=hcads-20" },
  { name: "Apple Books", url: "https://books.apple.com/us/book/lifeline/id6756780798" },
  {
    name: "Barnes & Noble",
    url: "https://www.barnesandnoble.com/w/lifeline-john-donnelly/1148956571?ean=9780063483088",
  },
  { name: "Books-A-Million", url: "https://www.booksamillion.com/p/9780063483088" },
  {
    name: "Bookshop.org",
    url: "https://bookshop.org/p/books/lifeline-the-story-of-pepfar-the-greatest-humanitarian-initiative-of-our-time-john-donnelly/684d17bd1c0a743b?ean=9780063483088&affiliate=397",
  },
];

// Book tour. `rsvp` is an external ticket link (renders "RSVP"); `link` is a
// general event-details link (renders a clickable "Details"); when both are
// null the button is a non-clickable "Details soon". `month` groups rows on the
// full /events page; the *Teaser fields feed the shorter homepage row.
export const EVENTS = [
  {
    iso: "2026-10-02",
    day: "02", dow: "Fri", mon: "Oct", month: "October", dateLabel: "Oct 02, 2026",
    city: "Washington, D.C.",
    venue: "Politics & Prose · 5015 Connecticut Ave NW",
    venueTeaser: "Politics & Prose",
    format: "Talk + signing", time: "7:00 PM", timeTeaser: "7:00 PM",
    rsvp: "https://politics-prose.com/john-donnelly10226",
  },
  {
    iso: "2026-10-20",
    day: "20", dow: "Tue", mon: "Oct", month: "October", dateLabel: "Oct 20, 2026",
    city: "Indianapolis, IN",
    venue: "Indiana University Center for Global Health",
    venueTeaser: "IU Center for Global Health · Fireside chat",
    format: "Fireside chat", time: "6:00 – 8:00 PM", timeTeaser: "6:00 PM",
    rsvp: "https://www.eventbrite.com/e/fireside-chat-about-lifeline-the-story-of-pepfar-with-author-john-donnelly-tickets-1997027642437",
  },
  {
    iso: "2026-10-27",
    day: "27", dow: "Tue", mon: "Oct", month: "October", dateLabel: "Oct 27, 2026",
    city: "Washington, D.C.",
    venue: "Center for Strategic and International Studies",
    venueTeaser: "Center for Strategic and International Studies",
    format: "Talk + signing + webcast", time: "4:00 – 6:00 PM", timeTeaser: "4:00 PM",
    rsvp: null,
    link: "https://www.csis.org/events/book-event-lifeline-john-donnelly",
  },
  {
    iso: "2026-11-04",
    day: "04", dow: "Wed", mon: "Nov", month: "November", dateLabel: "Nov 04, 2026",
    city: "Hanover, NH",
    venue: "Dartmouth College",
    venueTeaser: "Dartmouth College",
    format: "Panel", time: "5:00 – 6:00 PM", timeTeaser: "5:00 PM",
    rsvp: null,
    link: "https://www.eventbrite.com/e/the-greatest-story-seldom-told-pepfar-and-how-it-happened-tickets-1994891225356?aff=ebdssbcategorybrowse",
  },
  {
    iso: "2026-11-12",
    day: "12", dow: "Thu", mon: "Nov", month: "November", dateLabel: "Nov 12, 2026",
    city: "Seattle, WA",
    venue: "PATH",
    venueTeaser: "PATH",
    format: "Talk + signing", time: "4:00 – 6:00 PM", timeTeaser: "4:00 PM",
    rsvp: null,
    link: "https://www.path.org/our-impact/media-center/join-us-for-inside-global-health-lifeline-the-story-of-pepfar/",
  },
  {
    iso: "2026-12-01",
    day: "01", dow: "Tue", mon: "Dec", month: "December", dateLabel: "Dec 01, 2026",
    city: "Dallas, TX",
    venue: "George W. Bush Presidential Center",
    venueTeaser: "George W. Bush Presidential Center",
    format: "", time: "", timeTeaser: "",
    rsvp: null,
  },
  {
    iso: "2026-12-02",
    day: "02", dow: "Wed", mon: "Dec", month: "December", dateLabel: "Dec 02, 2026",
    city: "Atlanta, GA",
    venue: "Rollins School of Public Health, Emory University",
    venueTeaser: "Rollins School of Public Health, Emory University",
    format: "", time: "", timeTeaser: "",
    rsvp: null,
  },
  {
    iso: "2026-12-03",
    day: "03", dow: "Thu", mon: "Dec", month: "December", dateLabel: "Dec 03, 2026",
    city: "Washington, D.C.",
    venue: "Business Roundtable · 1000 Maine Ave SW, Suite 500, Washington, DC",
    venueTeaser: "Business Roundtable · 1000 Maine Ave SW, Suite 500, Washington, DC",
    format: "", time: "", timeTeaser: "",
    rsvp: null,
  },
  {
    iso: "2026-12-08",
    day: "08", dow: "Tue", mon: "Dec", month: "December", dateLabel: "Dec 08, 2026",
    city: "Washington, D.C.",
    venue: "Georgetown University",
    venueTeaser: "Georgetown University",
    format: "Conversation", time: "5:30 – 6:30 PM", timeTeaser: "5:30 PM",
    rsvp: "https://forms.gle/Ht7CTuTjQxPdWJSd8",
  },
  {
    iso: "2026-12-15",
    day: "15", dow: "Tue", mon: "Dec", month: "December", dateLabel: "Dec 15, 2026",
    city: "San Francisco, CA",
    venue: "University of California, San Francisco",
    venueTeaser: "University of California, San Francisco",
    format: "Grand Rounds lecture", time: "", timeTeaser: "",
    rsvp: null,
  },
];

// A tour date counts as "past" only once its whole day is over (compared at
// local midnight), so an event still reads as upcoming on the day it happens.
export function isPastEvent(e, now = new Date()) {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  return new Date(`${e.iso}T00:00:00`) < today;
}

// The next `n` events that haven't happened yet. Falls back to the final `n`
// once the whole tour is over, so the homepage section is never empty.
export function upcomingEvents(list = EVENTS, n = 3, now = new Date()) {
  const future = list.filter((e) => !isPastEvent(e, now));
  return (future.length ? future : list.slice(-n)).slice(0, n);
}

// Podcasts / interviews for the homepage Media section.
// Newest first — add new items at the top.
// Optional `image`: put a picture (4:3, e.g. 1200×900) in public/assets/media/
// and add `image: "/assets/media/your-file.jpg"` to the item. Without it the
// card shows a soft placeholder. The image is cropped to fill the card; to
// steer the crop use `imagePosition` (e.g. "center top"), or to show the whole
// image use `imageFit: "contain"` with `imageBg` as the colour around it.
export const MEDIA = [
  {
    kind: "Editorial",
    title: "The Dallas Morning News",
    desc: "PEPFAR was one of America’s great victories. We need it back",
    cta: "Read",
    url: "https://www.dallasnews.com/opinion/editorials/article/pepfar-aids-usaid-trump-bush-22564653.php",
    image: "/assets/media/dallas-news-pepfar.jpg",
  },
  {
    kind: "Video",
    title: "George W. Bush Institute",
    desc: "President Bush and author John Donnelly reflect on PEPFAR’s impact",
    cta: "Watch",
    url: "https://www.youtube.com/watch?v=JHZfIZxnBzE",
    image: "/assets/media/bush-institute-conversation.jpg",
  },
  {
    kind: "Podcast",
    title: "Lawfare Daily",
    desc: "The Story of PEPFAR, with John Donnelly",
    cta: "Listen",
    url: "https://www.lawfaremedia.org/article/lawfare-daily--the-story-of-pepfar--with-john-donnelly--november-19",
    image: "/assets/media/lawfare-daily.jpg",
    imagePosition: "center top",
  },
  {
    kind: "Podcast",
    title: "New Books Network",
    desc: "Lifeline: The Story of PEPFAR, the Greatest Humanitarian Initiative of Our Time",
    cta: "Listen",
    url: "https://newbooksnetwork.com/lifeline",
    image: "/assets/media/new-books-network.jpg",
    imageFit: "contain",
    imageBg: "#000",
  },
  {
    kind: "Podcast",
    title: "The CommonHealth by CSIS",
    desc: "Lifeline: The Story of PEPFAR",
    cta: "Listen",
    url: "https://www.csis.org/podcasts/commonhealth/book-event-lifeline-john-donnelly",
    image: "/assets/media/csis-commonhealth.jpg",
  },
  {
    kind: "Podcast",
    title: "Optimistic Voices",
    desc: "A Secret White House Plan: The inside story of PEPFAR and the fight against HIV/AIDS",
    cta: "Listen",
    url: "https://optimisticvoices.buzzsprout.com/1997407/episodes/20086771-a-secret-white-house-plan-the-inside-story-of-pepfar-and-the-fight-against-hiv-aids",
    image: "/assets/media/optimistic-voices.jpg",
    imageFit: "contain",
    imageBg: "#2e4c66",
  },
  {
    kind: "Interview",
    title: "Mr. Editor",
    desc: "The sentence that saved 25 million people",
    cta: "Read",
    url: "https://mreditor.substack.com/p/the-sentence-that-saved-25-million?utm_source=post-email-title&publication_id=10215876&post_id=222781131&utm_campaign=email-post-title&isFreemail=true&r=2sd3i&triedRedirect=true&utm_medium=email",
    image: "/assets/media/mr-editor.jpg",
    imageFit: "contain",
    imageBg: "#301b68",
  },
  {
    kind: "Podcast",
    title: "Debby Waldman: What to Believe",
    desc: "A Conversation with John Donnelly, author of Lifeline",
    cta: "Listen",
    url: "https://debbywaldman.substack.com/p/a-conversation-with-john-donnelly",
    image: "/assets/media/debby-waldman.jpg",
  },
  {
    kind: "Podcast",
    title: "Soft Power/Ful Stories",
    desc: "Episode No. 61: John Donnelly",
    cta: "Listen",
    url: "https://www.softpowerfulstories.org/john-donnelly/",
    image: "/assets/media/soft-power-ful-61.jpg",
    imagePosition: "center top",
  },
  {
    kind: "Substack",
    title: "Soft Power/Ful Stories",
    desc: "When PEPFAR Became Personal for a US President",
    cta: "Read",
    url: "https://christopherwurst.substack.com/p/when-pepfar-became-personal-for-a?utm_source=email&redirect=app-store-no-desktop&inbox=true&utm_campaign=email-read-in-app&triedRedirect=true",
    image: "/assets/media/soft-power-ful-substack.jpg",
  },
  {
    kind: "Podcast",
    title: "Devex Theory of Change",
    desc: "The Lessons and Warnings of PEPFAR",
    cta: "Watch",
    url: "https://www.youtube.com/watch?v=9MICzjS7mmE",
    image: "/assets/media/devex-theory-of-change.jpg",
  },
  {
    kind: "Podcast",
    title: "Diplomatic Immunity · Georgetown University",
    desc: "Fighting AIDS: Lifeline, the story of PEPFAR. Interview with journalist John Donnelly",
    cta: "Listen",
    url: "https://diplomaticimmunity.libsyn.com/fighting-aids-lifeline-the-story-of-pepfar-interview-with-journalist-john-donnelly",
    image: "/assets/media/diplomatic-immunity.jpg",
    imageFit: "contain",
    imageBg: "#2b2828",
  },
  {
    kind: "Podcast",
    title: "The Unpopular View with Michael Brown",
    desc: "Did PEPFAR save 26 million lives at the cost of local healthcare?",
    cta: "Listen",
    url: "https://listentheunpopularview.transistor.fm/episodes/did-pepfar-save-26-million-lives-at-the-cost-of-local-healthcare",
    image: "/assets/media/unpopular-view.jpg",
  },
];

// Published reviews (with a link to the full piece). Shown one at a time as a
// pull-quote; dots page between them.
export const REVIEWS = [
  {
    quote:
      "What makes the book compelling is that Donnelly resists presenting PEPFAR as an uncomplicated triumph of presidential vision. He shows how many opportunities there were for the initiative to founder, and how much its success depended on the judgment, perseverance, and ingenuity of those charged with carrying it out. It is a study not simply of presidential power but of what it takes to put that power to good use.",
    name: "Jay Lefkowitz",
    pub: "Commentary",
    url: "https://www.commentary.org/articles/jay-lefkowitz/aids-crisis-george-w-bush-pepfar/",
  },
  {
    quote:
      "John Donnelly has done more than document the creation of PEPFAR. He has given Americans a story they should know and can be proud of. PEPFAR showed what the United States could accomplish when political leadership, public servants, scientists, advocates, and partners around the world came together around an ambitious goal. It is a remarkable chapter in our country’s history.",
    name: "Jirair Ratevosian",
    pub: "“Lights, Camera, Equity!”",
    url: "https://ratevosian.substack.com/p/how-america-took-on-aids-a-book-review",
  },
];

export const PRAISE_HERO = {
  quote:
    "John Donnelly has told one of the great untold stories of the century. Admirers of George W. Bush will be pleased. Detractors of George W. Bush will be astonished—and will never think of him the same way again.",
  name: "David Shribman",
  title: "Pulitzer-winning editor · Pittsburgh Post-Gazette",
};

export const PRAISE_MORE = [
  {
    quote:
      "A roadmap and a reminder of what is possible when evidence, empathy, and sustained global commitment align.",
    name: "Dr. Sanjay Gupta",
    title: "New York Times bestselling author",
  },
  {
    quote:
      "A masterful yet uplifting chronicle. It should be required reading for politicians and diplomats.",
    name: "Max Essex",
    title: "Lasker Professor Emeritus, Harvard University",
  },
  {
    quote:
      "Donnelly has brilliantly captured the heroic efforts to establish PEPFAR—and how the US can save millions of lives.",
    name: "Michael Merson",
    title: "Former Director, WHO Global Program on AIDS",
  },
  {
    quote:
      "There was a time, not long ago, when a group of imperfect leaders faced a global tragedy and chose to do the right thing. <em>Lifeline</em> tends the embers of that spirit.",
    name: "Helen Epstein",
    title: "Author of <em>The Invisible Cure</em>",
  },
  {
    quote:
      "A gripping saga, teeming with colorful characters, of a high-octane race to control the AIDS pandemic—a handbook for how to handle the next major global emergency.",
    name: "Sally H. Jacobs",
    title: "Author of <em>Althea</em>",
  },
  {
    quote:
      "A powerful account of how Kenya and many African countries confronted the HIV crisis through partnerships, innovation and lots of courage.",
    name: "Dr. Doris Macharia",
    title: "President, Elizabeth Glaser Pediatric AIDS Foundation",
  },
  {
    quote:
      "Donnelly tells this medical, political, and above all human story with verve and pace. Everyone in the public health field should read this book.",
    name: "J. R. McNeill",
    title: "Georgetown University · author of <em>Something New Under the Sun</em>",
  },
];

// Wall Street Journal review — featured on the homepage landing layer.
export const WSJ_REVIEW = {
  logo: "/assets/landing/wsj-logo.png",
  headline: "WSJ review of LIFELINE. Its conclusion:",
  clipping: "/assets/landing/wsj-review.png",
  clippingAlt:
    "Wall Street Journal, ‘Lifeline’ Review: The Global War on AIDS — “It deserves to be discussed and remembered alongside other important U.S. efforts like the Marshall Plan. Unfortunately, Pepfar is rarely discussed and barely remembered today, something that Mr. Bush lamented during an interview with Mr. Donnelly. ‘Lifeline’ is an attempt to set the record straight on a program that truly made a difference.”",
  url: "https://www.wsj.com/arts-culture/books/lifeline-review-the-global-war-on-aids-c05ff300?st=Sv2zyu&reflink=desktopwebshare_permalink",
};

// Full-screen YouTube video shown right after the purple promo on the homepage.
export const FEATURE_VIDEO = {
  id: "ENVHvCeNojw",
  title: "Interview with President George W. Bush about PEPFAR",
};
