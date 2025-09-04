import '../App.css'

function PlayerCard(props) {
  console.log("props", props)
  return (
    <div className="player-card">
      <img
        src={props.player.pic}
        alt={props.player.name}
        className="profile-pic"
      />
      <div className="player-info">
        <div className="player-name">{props.player.name}</div>
        <div className="player-role">{props.player.role}</div>
      </div>
      {
        props.handleAddPlayer ? (
          <button
            className="plus-btn"
            onClick={() => props.handleAddPlayer(props.player)}
          >
            +
          </button>
        ) : null
      }
      {
        props.handleRemovePlayer ? (
          <button
            className="remove-btn"
            onClick={() => props.handleRemovePlayer(props.player)}
          >
            ×
          </button>
        ) : null
      }

      {/* <button
        className="plus-btn"
        onClick={() => props.handleAddPlayer(props.player)}
      >
        +
      </button> */}
    </div>
  )
}
export default PlayerCard