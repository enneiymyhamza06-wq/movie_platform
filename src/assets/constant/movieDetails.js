
export const movieDetail = {
  id: 1,
  title: "Avengers: Infinity War",
  rating: 9.0,
  year: 2018,
  duration: "2h 23min",
  ageRating: "16+",
  posterImage: "/images/avengers-infinity-war-poster.jpg",
  backdropImage: "/images/avengers-infinity-war-backdrop.jpg",
  
  tabs: [
    { id: "overview", label: "OVERVIEW", active: true },
    { id: "trailers", label: "TRAILERS & MORE", active: false },
    { id: "similar", label: "MORE LIKE THIS", active: false },
    { id: "details", label: "DETAILS", active: false }
  ],
  
  overview: {
    description: "The Avengers and their Super Hero allies must be willing to sacrifice all in an attempt to defeat the powerful Thanos before he blitz of devastation and ruin puts an end to the universe.",
    
    starring: [
      "Scarlett Johansson",
      "Tessa Thompson",
      "Robert Downey Jr"
    ],
    
    createdBy: [
      "Anthony Russo",
      "Joe Russo"
    ],
    
    genre: [
      "Action",
      "Adventure",
      "Fantasy"
    ]
  },
  
  relatedMovies: [
    {
      id: 2,
      title: "Captain America: Civil War",
      image: "/images/civil-war.jpg"
    },
    {
      id: 3,
      title: "Avengers: Age of Ultron",
      image: "/images/age-of-ultron.jpg"
    },
    {
      id: 4,
      title: "The Avengers",
      image: "/images/avengers.jpg"
    }
  ],
  
  trailerUrl: "https://www.youtube.com/watch?v=..."
};
