// The About page's Khulna photos and travel guide. Photos are from Wikimedia Commons, resized (640, 1080 and
// 1920 wide) and cropped by the page; the licences require the credit and the link, so keep both.
// Road distances to KUET are from OpenStreetMap routing (OSRM), checked 2 December 2026.

export type Photo = { file: string; w: number; h: number; title: string; text: string; alt: string; /** What the photo shows, for its credit when the title says something else. */ name?: string; by: string; licence: string; licenceUrl: string; source: string };

const BYSA = { licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`;

export const khulnaPhotos: Photo[] = [
  { file: "sundarbans", w: 1080, h: 720, title: "The Sundarbans", text: "The largest mangrove forest in the world begins south of Khulna, and its Bangladesh sanctuaries are a UNESCO World Heritage Site.", alt: "Rivers winding through the Sundarbans mangrove forest, seen from the air", by: "Amdadphoto", ...BYSA, source: commons("Mangrove River Maze.jpg") },
  { file: "sixty-dome", w: 1080, h: 720, title: "Sixty Dome Mosque", text: "Khan Jahan Ali’s brick mosque in Bagerhat, a UNESCO World Heritage Site, is about 43 km from campus by road.", alt: "The red brick Sixty Dome Mosque in Bagerhat under a blue sky", by: "Faisallutpat2", ...BYSA, source: commons("Sixty dome mosque bagerhat Bangladesh.jpg") },
  { file: "durbar-bangla", w: 1080, h: 806, title: "Our 117-acre campus", name: "Durbar Bangla, KUET", text: "A green, well-planned campus at Fulbarigate, home to the finals. The sculpture is Durbar Bangla, its memorial to the Liberation War of 1971.", alt: "The Durbar Bangla sculpture at the end of a brick path on the KUET campus", by: "BunofulRain", ...BYSA, source: commons("Durbar Bangla in KUET campus.jpg") },
  { file: "dakshindihi", w: 1080, h: 901, title: "Dakshindihi", text: "The house of Rabindranath Tagore’s father-in-law, in Phultala, about 15 km from campus.", alt: "The white two-storey Rabindra Complex at Dakshindihi", by: "Md. Rifat Hasan Jihan", ...BYSA, source: commons("Dakkhindihi Rabindra Complex.jpg") },
  { file: "nagar-bhaban", w: 1080, h: 648, title: "Nagar Bhaban", text: "Khulna’s city hall, seen across the water from Hadis Park.", alt: "Nagar Bhaban, Khulna’s white city hall, behind a pond lined with palms", by: "Asm sultan", ...BYSA, source: commons("Nagar Bhaban, Khulna.jpg") },
  { file: "rupsha-bridge", w: 1080, h: 714, title: "Rupsha Bridge after dark", text: "The Khan Jahan Ali Bridge over the Rupsha, at the southern edge of the city.", alt: "The lit Khan Jahan Ali Bridge reflected in the Rupsha river at night", by: "Abdulmominbd", ...BYSA, source: commons("Rupsha 3.jpg") },
];

// The organizers' own photo (supplied 2 December 2026), so it is not in the Commons credits.
export const campusPhoto = { src: "/khulna/kuet-sign.webp", w: 857, h: 482, title: "The KUET campus, Fulbarigate, Khulna", alt: "White KUET letters on a grassy mound on campus, with trees behind" };

// The travel cards' photos.
const W = (file: string, title: string, alt: string, by: string, src: string): Photo => ({ file, w: 1080, h: 810, title, text: "", alt, by, ...BYSA, source: commons(src) });
export const wayPhotos = {
  air: W("jashore-airport", "Jashore Airport", "The glass front of the renovated Jashore Airport terminal", "Dunhill1410", "JashoreAirportRenovated.jpg"),
  train: W("khulna-station", "Khulna Railway Station", "The white terminal building of Khulna Railway Station", "TanvirSdq", "Khulna Railway Station exterior concourse and parking.jpg"),
  road: W("padma-bridge", "Padma Bridge", "The Padma Bridge running into the distance over the river", "A S M Jobaer", "Perspective view of the Padma Multipurpose Bridge over the Padma River 04.jpg"),
  city: W("kuet-bus", "KUET bus", "A KUET bus turning on a tree-lined road in the rain", "Shormishtha0.0", "Shormi Ghosh-2k21 Kuet Bus.jpg"),
};

// Dhaka to Khulna intercity trains: times from trainjatri.com (updated August 2026), usual routes. All three
// are scheduled on Thursday 4 February 2027, the day before the festival.
export const trains = [
  { name: "Sundarban Express", via: "Padma Bridge, Kushtia, Jashore", leaves: "8:00 am", arrives: "3:40 pm", off: "Wednesday" },
  { name: "Chitra Express", via: "Jamuna Bridge, Ishwardi, Jashore", leaves: "7:30 pm", arrives: "4:40 am", off: "Sunday" },
  { name: "Jahanabad Express", via: "Padma Bridge, Narail", leaves: "8:00 pm", arrives: "11:45 pm", off: "Monday" },
];

// Usual coach routes to Khulna. The Dhaka time is from press reports since the Padma Bridge opened; the
// other rows are estimates TO BE CROSS-CHECKED by the organizers before launch.
export const coaches = [
  { from: "Dhaka", via: "Padma Bridge, Bhanga, Gopalganj", time: "4–5 hours" },
  { from: "Chattogram", via: "Dhaka, Padma Bridge", time: "10–12 hours" },
  { from: "Sylhet", via: "Dhaka, Padma Bridge", time: "10–12 hours" },
  { from: "Rajshahi", via: "Kushtia, Jhenaidah, Jashore", time: "6–7 hours" },
  { from: "Rangpur", via: "Bogura, Kushtia, Jashore", time: "9–11 hours" },
  { from: "Barishal", via: "Pirojpur, Bagerhat", time: "3–4 hours" },
];

export const campus = { lat: 22.9009, lon: 89.5025 };
