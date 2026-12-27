import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

export default function AltusSupport() {
  return (
    <Layout>
      <div className="container content-page">
        <Link to="/altus" className="back-link">← Altus</Link>

        <h1>Support</h1>
        <p>
          Have a question, found a bug, or have an idea for Altus? Reach out any time at:
        </p>

        <a href="mailto:pablo@coraldevstudios.com" className="email-display">
          pablo@coraldevstudios.com
        </a>

        <p>
          For the swiftest response, please use one of the subject lines below. Click on a
          subject to open a pre-filled email!
        </p>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Subject line</th>
                <th>Urgency</th>
                <th>Use it for</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <a href="mailto:pablo@coraldevstudios.com?subject=Altus%20Critical">
                    Altus Critical
                  </a>
                </td>
                <td><span className="urgency-pill urgency-high">High</span></td>
                <td>Crashes, lost practice sessions, can't sign in.</td>
              </tr>
              <tr>
                <td>
                  <a href="mailto:pablo@coraldevstudios.com?subject=Altus%20Report">
                    Altus Report
                  </a>
                </td>
                <td><span className="urgency-pill urgency-high">High</span></td>
                <td>
                  Reporting a post, a user, or abusive behaviour. Reviewed within 24 hours.
                </td>
              </tr>
              <tr>
                <td>
                  <a href="mailto:pablo@coraldevstudios.com?subject=Altus%20Detection">
                    Altus Detection
                  </a>
                </td>
                <td><span className="urgency-pill urgency-medium">Medium</span></td>
                <td>
                  The practice estimate looks wrong. Tell us the piano, the room, and
                  roughly how long you played.
                </td>
              </tr>
              <tr>
                <td>
                  <a href="mailto:pablo@coraldevstudios.com?subject=Altus%20Idea">
                    Altus Idea
                  </a>
                </td>
                <td><span className="urgency-pill urgency-low">Low</span></td>
                <td>Feature requests and feedback.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Deleting your account</h2>
        <p>
          You can delete your account and everything in it from inside the app: open the
          <strong> You</strong> tab, then Account, then Delete account. It takes effect
          immediately and cannot be undone.
        </p>
      </div>
    </Layout>
  )
}
