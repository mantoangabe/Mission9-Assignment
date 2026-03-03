import './App.css';
import teamData from './CollegeBasketballTeams.json';

// Map Data
type TeamType = {
  tid: number;
  cid: number;
  did: number;
  school: string;
  name: string;
  abbrev: string;
  pop: number;
  city: string;
  state: string;
  latitude: number;
  longitude: number;
};
// Create a welcome component
function Welcome() {
  return (
    <>
      <h1>Welcome to March Madness!!!!</h1>
      <h2>
        This page lists out all the Schools participating in the Tournament
      </h2>
    </>
  );
}

// Create a component for each team
function Team({ school, name, city, state }: TeamType) {
  return (
    <>
      <img />
      <h2>School: {school}</h2>
      <h3>Name: {name}</h3>
      <h3>
        Location: {city}, {state}
      </h3>
    </>
  );
}
// Map through the data and create a component for each team
function BasketballTeamList() {
  return (
    <>
      {teamData.teams.map((singleTeam) => (
        <Team key={singleTeam.tid} {...singleTeam} />
      ))}
    </>
  );
}
// Create a component that renders the list of teams
function App() {
  return (
    <>
      <Welcome />
      <BasketballTeamList />
    </>
  );
}

export default App;
