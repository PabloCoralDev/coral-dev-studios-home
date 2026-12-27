import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

export default function Altus() {
  return (
    <Layout>
      <div className="container content-page">
        <Link to="/" className="back-link">← Coral Dev Studios</Link>

        <span className="badge">Piano Practice</span>
        <h1>Altus</h1>
        <p>
          Altus is a piano practice tracker. Tap start, put the phone on the music stand,
          and play. It listens on-device to estimate how much of a session was actual
          playing rather than sitting at the bench — then turns that session into a post
          you can share with other pianists.
        </p>

        <h2>How it works</h2>
        <ul>
          <li>
            Sound is classified on your device using Apple's sound classifier. Audio is
            never uploaded.
          </li>
          <li>
            Each session produces a timeline of playing, quiet and unobserved time, so the
            estimate is auditable rather than a single number.
          </li>
          <li>
            Finished sessions can be tagged with repertoire, captioned, and published to a
            feed of other pianists.
          </li>
        </ul>

        <h2>Support</h2>
        <ul>
          <li><Link to="/altus/support">Contact support</Link></li>
        </ul>

        <h2>Legal</h2>
        <ul>
          <li><Link to="/altus/privacy">Privacy Policy</Link></li>
          <li><Link to="/altus/terms">Terms of Use</Link></li>
        </ul>
      </div>
    </Layout>
  )
}
