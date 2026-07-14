/**
 * songs.js
 * Hardcoded mock data for songs based on moods.
 * This simulates a database before we integrate a real one.
 */

const songs = {
  Happy: [
    { id: 1, title: "Happy", artist: "Pharrell Williams", genre: "Pop" },
    { id: 2, title: "Can't Stop The Feeling", artist: "Justin Timberlake", genre: "Pop" },
    { id: 3, title: "Walking On Sunshine", artist: "Katrina & The Waves", genre: "Pop" },
    { id: 4, title: "Good Vibrations", artist: "The Beach Boys", genre: "Pop" },
    { id: 5, title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars", genre: "Funk" }
  ],
  Sad: [
    { id: 6, title: "Someone Like You", artist: "Adele", genre: "Pop" },
    { id: 7, title: "Fix You", artist: "Coldplay", genre: "Alternative" },
    { id: 8, title: "Hurt", artist: "Johnny Cash", genre: "Country" },
    { id: 9, title: "Let It Be", artist: "The Beatles", genre: "Rock" },
    { id: 10, title: "Tears in Heaven", artist: "Eric Clapton", genre: "Rock" }
  ],
  Relaxed: [
    { id: 11, title: "Weightless", artist: "Marconi Union", genre: "Ambient" },
    { id: 12, title: "Come Away With Me", artist: "Norah Jones", genre: "Jazz" },
    { id: 13, title: "Breathe", artist: "Télépopmusik", genre: "Electronic" },
    { id: 14, title: "Teardrop", artist: "Massive Attack", genre: "Trip Hop" },
    { id: 15, title: "Sunset Lover", artist: "Petit Biscuit", genre: "Electronic" }
  ],
  Energetic: [
    { id: 16, title: "Eye of the Tiger", artist: "Survivor", genre: "Rock" },
    { id: 17, title: "Stronger", artist: "Kanye West", genre: "Hip Hop" },
    { id: 18, title: "Lose Yourself", artist: "Eminem", genre: "Hip Hop" },
    { id: 19, title: "Titanium", artist: "David Guetta ft. Sia", genre: "Dance" },
    { id: 20, title: "Don't Stop Me Now", artist: "Queen", genre: "Rock" }
  ],
  Romantic: [
    { id: 21, title: "Perfect", artist: "Ed Sheeran", genre: "Pop" },
    { id: 22, title: "All of Me", artist: "John Legend", genre: "R&B" },
    { id: 23, title: "Make You Feel My Love", artist: "Adele", genre: "Pop" },
    { id: 24, title: "Just the Way You Are", artist: "Bruno Mars", genre: "Pop" },
    { id: 25, title: "Thinking Out Loud", artist: "Ed Sheeran", genre: "Pop" }
  ],
  Focus: [
    { id: 26, title: "River Flows in You", artist: "Yiruma", genre: "Classical" },
    { id: 27, title: "Clair de Lune", artist: "Claude Debussy", genre: "Classical" },
    { id: 28, title: "Cornfield Chase", artist: "Hans Zimmer", genre: "Soundtrack" },
    { id: 29, title: "Time", artist: "Hans Zimmer", genre: "Soundtrack" },
    { id: 30, title: "Nuvole Bianche", artist: "Ludovico Einaudi", genre: "Classical" }
  ],
  Calm: [
    { id: 31, title: "Spiegel im Spiegel", artist: "Arvo Pärt", genre: "Classical" },
    { id: 32, title: "Gymnopédie No.1", artist: "Erik Satie", genre: "Classical" },
    { id: 33, title: "Watermark", artist: "Enya", genre: "New Age" },
    { id: 34, title: "The Sound of Silence", artist: "Simon & Garfunkel", genre: "Folk" },
    { id: 35, title: "Holocene", artist: "Bon Iver", genre: "Indie Folk" }
  ]
};

// Also export the list of available moods
const availableMoods = Object.keys(songs);

module.exports = {
  songs,
  availableMoods
};
