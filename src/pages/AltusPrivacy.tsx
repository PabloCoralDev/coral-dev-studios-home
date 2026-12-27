import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

export default function AltusPrivacy() {
  return (
    <Layout>
      <div className="container content-page">
        <Link to="/altus" className="back-link">← Altus</Link>

        <h1>Altus Privacy Policy</h1>
        <span className="updated">Last updated December 24, 2026</span>

        <p>
          Altus is published by Coral Dev Studios. This policy explains what the app
          collects, what it does not, and what you can do about it. It is written to
          describe the app's actual behaviour rather than to reserve rights we do not use.
        </p>

        <h2>Audio</h2>
        <p>
          <strong>Audio never leaves your device.</strong> While a session is running,
          Altus listens through the microphone and classifies what it hears on-device, so
          it can estimate how much of the session was playing. Recordings are not uploaded,
          not sent to any server, and not shared with anyone.
        </p>
        <p>
          There is one case where audio is written to disk. iOS does not permit the sound
          classifier to run while your phone is locked, so during that time Altus saves the
          audio in its private storage on your iPhone and analyses it when you return to
          the app. That audio is deleted once analysed, is protected by iOS file
          encryption, is excluded from backups, and is never transmitted.
        </p>
        <p>
          What leaves your device is the <em>result</em> of the analysis: durations and a
          timeline of playing, quiet and unobserved time.
        </p>

        <h2>What we store</h2>
        <table>
          <thead>
            <tr><th>Data</th><th>Why</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>Email address</td>
              <td>
                To sign you in. Never shown to other users. If you use Sign in with Apple
                and choose to hide your address, we only ever receive the relay address.
              </td>
            </tr>
            <tr>
              <td>Username</td>
              <td>Shown publicly on your posts and profile.</td>
            </tr>
            <tr>
              <td>Session durations and timeline</td>
              <td>The practice record itself. Published with your posts.</td>
            </tr>
            <tr>
              <td>Repertoire, titles and captions you write</td>
              <td>Published with your posts.</td>
            </tr>
            <tr>
              <td>Photos you attach</td>
              <td>
                Published with your posts. Photos are re-encoded before upload, which
                removes EXIF metadata including location and camera details.
              </td>
            </tr>
            <tr>
              <td>Profile picture</td>
              <td>Shown publicly, if you set one.</td>
            </tr>
            <tr>
              <td>Likes, comments, follows and blocks</td>
              <td>To make the social features work.</td>
            </tr>
          </tbody>
        </table>

        <h2>What stays on your device</h2>
        <ul>
          <li>
            <strong>Private notes.</strong> Notes attached to a session are stored only on
            your iPhone and are never uploaded.
          </li>
          <li>Pending audio awaiting analysis, as described above.</li>
          <li>Cached profile pictures and posts, so the app opens quickly.</li>
        </ul>

        <h2>What we do not do</h2>
        <ul>
          <li>No third-party analytics or tracking SDKs.</li>
          <li>No advertising identifiers, and no tracking you across other apps or sites.</li>
          <li>We do not sell your data, and we do not share it with data brokers.</li>
          <li>No location collection.</li>
        </ul>

        <h2>Who can see your posts</h2>
        <p>
          Accounts are public. Anything you publish — your username, session durations,
          repertoire, captions and photos — is visible to other people using Altus. Private
          notes are not part of a post. Think of a post as public before you write it.
        </p>

        <h2>Service providers</h2>
        <p>
          Altus uses <strong>Supabase</strong> for its database, authentication and image
          storage. Your account data is stored there on our behalf and is not used for any
          other purpose. Sign-in may also involve <strong>Apple</strong> if you use Sign in
          with Apple.
        </p>

        <h2>Deleting your account</h2>
        <p>
          You can delete your account from inside the app, under Account. Deleting removes
          your profile, posts, photos, comments and likes. This is immediate and cannot be
          undone.
        </p>

        <h2>Children</h2>
        <p>
          Altus is not directed at children under 13, and we do not knowingly collect
          personal information from them. If you believe a child has created an account,
          contact us and we will remove it.
        </p>

        <h2>Your rights</h2>
        <p>
          Depending on where you live, you may have the right to access, correct, export or
          delete your personal data. Account deletion is available in the app; for anything
          else, email us and we will respond.
        </p>

        <h2>Changes</h2>
        <p>
          If this policy changes in a way that materially affects you, we will update the
          date above and note the change in the app.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about privacy: <a href="mailto:pablo@coraldevstudios.com">
          pablo@coraldevstudios.com</a>.
        </p>
      </div>
    </Layout>
  )
}
