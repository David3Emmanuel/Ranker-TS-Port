import { Feedback, PlaylistRanker } from './PlaylistRanker'

console.log('=== Playlist Ranker Demo ===\n')

const myPlaylist = [
  'Espresso',
  'Symphony',
  'Birds of a Feather',
  'Good Luck, Babe!',
  "Texas Hold 'Em",
]

const ranker = new PlaylistRanker(myPlaylist)

// 1. Simulate a few initial random swipes
console.log('--- Initial Random Phase ---')
ranker.addSwipe('Espresso', 'Symphony', 'Strong Win A')
ranker.addSwipe('Birds of a Feather', 'Good Luck, Babe!', 'Tie')

// 2. Ask the system what to swipe next
console.log('\n--- Suggesting Next Match ---')
for (let i = 0; i < 3; i++) {
  const pair = ranker.getNextPair()
  if (pair) {
    const [s1, s2] = pair
    console.log(`System suggests: ${s1} vs ${s2}`)

    // Simulate a random user vote to proceed
    const outcomes = ['Strong Win A', 'Weak Win B', 'Tie'] as Feedback[]
    const outcome = outcomes[Math.floor(Math.random() * outcomes.length)]
    ranker.addSwipe(s1, s2, outcome)
  }
}

// 3. Final Rankings
console.log('\n--- Final Rankings ---')
const rankings = ranker.computeRankings()
rankings.forEach((rank, idx) => {
  console.log(`${idx + 1}. ${rank.Song}: ${rank.Score.toFixed(4)}`)
})
