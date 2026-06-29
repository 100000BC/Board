import { supabase } from '../lib/supabaseClient'

const GAMES = [
  { id: 'tiles', name: 'Word tiles', blurb: 'Build words on a shared board.', ready: true },
  { id: 'chess', name: 'Chess', blurb: 'The classic, two players.', ready: false },
  { id: 'checkers', name: 'Checkers', blurb: 'Jump your way to victory.', ready: false },
  { id: 'solitaire', name: 'Solitaire', blurb: 'Play solo, anytime.', ready: false },
]

export default function Lobby({ user, onSignOut }) {
  const username = user?.user_metadata?.username || 'player'

  return (
    <div className="lobby">
      <header className="lobby-header">
        <div>
          <p className="lobby-greeting">Welcome back,</p>
          <h1 className="lobby-username">{username}</h1>
        </div>
        <button className="lobby-signout" onClick={() => supabase.auth.signOut().then(onSignOut)}>
          Sign out
        </button>
      </header>

      <section className="game-grid">
        {GAMES.map((game) => (
          <div key={game.id} className={`game-card ${game.ready ? '' : 'game-card--soon'}`}>
            <h2>{game.name}</h2>
            <p>{game.blurb}</p>
            <span className="game-card__status">{game.ready ? 'Play now' : 'Coming soon'}</span>
          </div>
        ))}
      </section>
    </div>
  )
}
