// import { useState } from 'react'
import PlayerCard from './components/PlayerCard'
import './App.css'
import { useState, useEffect } from 'react'

const initialPlayers = [
  {
    id: 1,
    name: "Rohit Sharma",
    role: "Batsmen",
    pic: "https://randomuser.me/api/portraits/men/35.jpg"
  },
  {
    id: 2,
    name: "Virat Kohli",
    role: "Batsmen",
    pic: "https://randomuser.me/api/portraits/men/60.jpg"
  },
  {
    id: 3,
    name: "Jasprit Bumrah",
    role: "Bowler",
    pic: "https://randomuser.me/api/portraits/men/22.jpg"
  },
  {
    id: 4,
    name: "Mohamed Siraj",
    role: "Bowler",
    pic: "https://randomuser.me/api/portraits/men/41.jpg"
  },
  {
    id: 5,
    name: "Hardik Pandya",
    role: "All rounder",
    pic: "https://randomuser.me/api/portraits/men/45.jpg"
  },
  { id: 6, name: "Steve Smith", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/21.jpg" },
  { id: 7, name: "Joe Root", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/23.jpg" },
  { id: 8, name: "Kane Williamson", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/31.jpg" },
  { id: 9, name: "David Warner", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/30.jpg" },
  { id: 10, name: "Shubman Gill", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/26.jpg" },
  { id: 11, name: "Ben Stokes", role: "All rounder", pic: "https://randomuser.me/api/portraits/men/28.jpg" },
  { id: 12, name: "Pat Cummins", role: "Bowler", pic: "https://randomuser.me/api/portraits/men/32.jpg" },
  { id: 13, name: "Josh Hazlewood", role: "Bowler", pic: "https://randomuser.me/api/portraits/men/33.jpg" },
  { id: 14, name: "Trent Boult", role: "Bowler", pic: "https://randomuser.me/api/portraits/men/34.jpg" },
  { id: 15, name: "Mitchell Starc", role: "Bowler", pic: "https://randomuser.me/api/portraits/men/36.jpg" },
  { id: 16, name: "Quinton de Kock", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/37.jpg" },
  { id: 17, name: "Rassie van der Dussen", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/38.jpg" },
  { id: 18, name: "Lungi Ngidi", role: "Bowler", pic: "https://randomuser.me/api/portraits/men/39.jpg" },
  { id: 19, name: "Aiden Markram", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/40.jpg" },
  { id: 20, name: "Kagiso Rabada", role: "Bowler", pic: "https://randomuser.me/api/portraits/men/42.jpg" },
  { id: 21, name: "Shakib Al Hasan", role: "All rounder", pic: "https://randomuser.me/api/portraits/men/43.jpg" },
  { id: 22, name: "Tamim Iqbal", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/44.jpg" },
  { id: 23, name: "Mushfiqur Rahim", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/46.jpg" },
  { id: 24, name: "Angelo Mathews", role: "All rounder", pic: "https://randomuser.me/api/portraits/men/47.jpg" },
  { id: 25, name: "Kusal Perera", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/48.jpg" },
  { id: 26, name: "Wanindu Hasaranga", role: "All rounder", pic: "https://randomuser.me/api/portraits/men/49.jpg" },
  { id: 27, name: "Trent Boult", role: "Bowler", pic: "https://randomuser.me/api/portraits/men/50.jpg" },
  { id: 28, name: "Tom Latham", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/51.jpg" },
  { id: 29, name: "Ross Taylor", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/52.jpg" },
  { id: 30, name: "Tim Southee", role: "Bowler", pic: "https://randomuser.me/api/portraits/men/53.jpg" },
  { id: 31, name: "Martin Guptill", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/54.jpg" },
  { id: 32, name: "AB de Villiers", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/55.jpg" },
  { id: 33, name: "Faf du Plessis", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/56.jpg" },
  { id: 34, name: "Hashim Amla", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/57.jpg" },
  { id: 35, name: "Dale Steyn", role: "Bowler", pic: "https://randomuser.me/api/portraits/men/58.jpg" },
  { id: 36, name: "Kumar Sangakkara", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/59.jpg" },
  { id: 37, name: "Mahela Jayawardene", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/61.jpg" },
  { id: 38, name: "Ricky Ponting", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/62.jpg" },
  { id: 39, name: "Michael Clarke", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/63.jpg" },
  { id: 40, name: "Glenn Maxwell", role: "All rounder", pic: "https://randomuser.me/api/portraits/men/64.jpg" },
  { id: 41, name: "Suryakumar Yadav", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/65.jpg" },
  { id: 42, name: "Ravindra Jadeja", role: "All rounder", pic: "https://randomuser.me/api/portraits/men/66.jpg" },
  { id: 43, name: "KL Rahul", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/67.jpg" },
  { id: 44, name: "Rishabh Pant", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/68.jpg" },
  { id: 45, name: "Rahul Dravid", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/69.jpg" },
  { id: 46, name: "MS Dhoni", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/70.jpg" },
  { id: 47, name: "Virender Sehwag", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/71.jpg" },
  { id: 48, name: "Chris Gayle", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/72.jpg" },
  { id: 49, name: "Andre Russell", role: "All rounder", pic: "https://randomuser.me/api/portraits/men/73.jpg" },
  { id: 50, name: "Jason Holder", role: "All rounder", pic: "https://randomuser.me/api/portraits/men/74.jpg" },
  { id: 51, name: "Sunil Narine", role: "Bowler", pic: "https://randomuser.me/api/portraits/men/75.jpg" },
  { id: 52, name: "Paul Stirling", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/76.jpg" },
  { id: 53, name: "Mohammad Nabi", role: "All rounder", pic: "https://randomuser.me/api/portraits/men/77.jpg" },
  { id: 54, name: "Rashid Khan", role: "Bowler", pic: "https://randomuser.me/api/portraits/men/78.jpg" },
  { id: 55, name: "Tamim Iqbal", role: "Batsmen", pic: "https://randomuser.me/api/portraits/men/79.jpg" }
];
// Sample player data

function App() {
  const [availablePlayers, setAvailablePlayers] = useState(initialPlayers);
  const [chosenPlayers, setChosenPlayers] = useState([]);
  const [noOfBatsmen, setNoOfBatsmen] = useState(0);
  const [noOfBowler, setNoOfBowler] = useState(0);
  const [noOfAllRounder, setNoOfAllRounder] = useState(0);

  const roleLimits = {
    'Batsmen': 4,
    'Bowler': 4,
    'All rounder': 3
  };

  useEffect(() => {
    const batsmenCount = chosenPlayers.filter(p => p.role === 'Batsmen').length;
    const bowlerCount = chosenPlayers.filter(p => p.role === 'Bowler').length;
    const allRounderCount = chosenPlayers.filter(p => p.role === 'All rounder').length;
    
    setNoOfBatsmen(batsmenCount);
    setNoOfBowler(bowlerCount);
    setNoOfAllRounder(allRounderCount);
  }, [chosenPlayers]); 

  const handleAddPlayer = (player) => {
    console.log('Add player:', player);

    const currentCount = chosenPlayers.filter(p => p.role === player.role).length;
    const limit = roleLimits[player.role];
    
    if (currentCount >= limit) {
      alert(`More than ${limit} ${player.role.toLowerCase()}s cannot be selected`);
      return;
    }
    setAvailablePlayers((prevPlayers) => prevPlayers.filter((p) => p.id !== player.id));
    setChosenPlayers((prevPlayers) => [...prevPlayers, player]);
  };

  // TODO: Practice React - implement this function  
  const handleRemovePlayer = (player) => {
    console.log('Remove player:', player);
    setChosenPlayers((prevPlayers) => prevPlayers.filter((p) => p.id !== player.id));
    setAvailablePlayers((prevPlayers) => [...prevPlayers, player]);
  };
  return (
    <>
      <h2>Player Picker</h2>
      <div className="main-sections">
        <div className="section">
          <h3>Available Players</h3>
          <div className="card-list">
            {availablePlayers.map(player => (
              <PlayerCard key={player.id} player={player} handleAddPlayer={handleAddPlayer}></PlayerCard>
            ))}
          </div>
        </div>

        <div className="section">
          <h3>Chosen Players</h3>
          <div className="card-list">
            {chosenPlayers.map(player => (
              // <div key={player.id} className="player-card">
              //   <img 
              //     src={player.pic} 
              //     alt={player.name}
              //     className="profile-pic"
              //   />
              //   <div className="player-info">
              //     <div className="player-name">{player.name}</div>
              //     <div className="player-role">{player.role}</div>
              //   </div>
              //   <button 
              //     className="remove-btn"
              //     onClick={() => handleRemovePlayer(player)}
              //   >
              //     ×
              //   </button>
              // </div>
              <PlayerCard key={player.id} player={player} handleRemovePlayer={handleRemovePlayer}></PlayerCard>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default App
