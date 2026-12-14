
const tracks = [
    { title: 'Enter Sandman', genre: 'Metal' },
    { title: 'Back in Black', genre: 'Rock' },
    { title: 'Bohemian Rhapsody', genre: 'Rock' },
    { title: 'Blinding Lights', genre: 'Pop' },
    { title: 'Old Town Road', genre: 'Country' },
    { title: 'Smells Like Teen Spirit', genre: 'Grunge' },
    { title: 'Bad Guy', genre: 'Pop' },
    { title: 'Thunderstruck', genre: 'Rock' },
    { title: 'Hotel California', genre: 'Rock' },
    { title: 'Stairway to Heaven', genre: 'Rock' }
];

const tracksByGenre = {};

for (let track of tracks) {
    let genre = track.genre;

    if (tracksByGenre[genre] === undefined) {
        tracksByGenre[genre] = [];
    }

    tracksByGenre[genre].push(track);
}

console.log("CANCIONES POR GÉNERO MUSICAL:");

for (let genre in tracksByGenre) {
    console.log("\n" + genre + ":");

    for (let track of tracksByGenre[genre]) {
        console.log("- " + track.title);
    }
}
