import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

export default function AltusTerms() {
  return (
    <Layout>
      <div className="container content-page">
        <Link to="/altus" className="back-link">← Altus</Link>

        <h1>Altus Terms of Use</h1>
        <span className="updated">Last updated December 24, 2026</span>

        <p>
          These terms are an agreement between you and Coral Dev Studios covering your use
          of Altus. By creating an account you accept them.
        </p>

        <h2>Your account</h2>
        <ul>
          <li>You must be at least 13 years old to use Altus.</li>
          <li>You are responsible for activity on your account.</li>
          <li>
            Pick a username that is not impersonating someone else. We may reclaim
            usernames that impersonate, mislead, or exist only to squat a name.
          </li>
        </ul>

        <h2>Your content</h2>
        <p>
          You keep ownership of everything you post. By posting, you grant Coral Dev
          Studios a licence to store and display that content within Altus so the app can
          function — showing your post in the feed, on your profile, and to people who
          follow you. That licence ends when you delete the content or your account.
        </p>

        <h2>Acceptable use</h2>
        <p>There is no tolerance for objectionable content or abusive behaviour. Do not:</p>
        <ul>
          <li>Harass, threaten, bully or impersonate anyone.</li>
          <li>
            Post content that is hateful, violent, sexually explicit, or that targets
            people on the basis of race, ethnicity, religion, disability, sex, gender,
            sexual orientation, age or nationality.
          </li>
          <li>Post content you do not have the rights to.</li>
          <li>Spam, advertise, or run automated accounts.</li>
          <li>Attempt to break, overload or reverse-engineer the service.</li>
          <li>Falsify practice data to mislead other users.</li>
        </ul>

        <h2>Moderation</h2>
        <p>
          Every post can be reported, and any account can be blocked, from inside the app.
          We review reports and aim to act on them <strong>within 24 hours</strong>, which
          may mean removing content, removing a post, or removing an account. Accounts
          that repeatedly violate these terms are removed. Blocking a user hides their
          content from you and yours from them.
        </p>
        <p>
          If you believe we removed something in error, email us and we will look at it
          again.
        </p>

        <h2>The practice estimate</h2>
        <p>
          Altus estimates how much of a session was spent playing. It is an estimate
          produced by a sound classifier, not a measurement, and it will sometimes be
          wrong — a quiet passage, an unusual instrument or a noisy room all affect it. Do
          not rely on it for anything consequential, such as documenting practice hours
          where accuracy is required of you.
        </p>

        <h2>Availability</h2>
        <p>
          Altus is provided as-is. We do not promise it will be available without
          interruption, and we may change or discontinue features. We will give reasonable
          notice before shutting the service down.
        </p>

        <h2>Liability</h2>
        <p>
          To the extent permitted by law, Coral Dev Studios is not liable for indirect or
          consequential losses arising from your use of Altus. Nothing here limits
          liability that cannot be limited by law.
        </p>

        <h2>Termination</h2>
        <p>
          You can delete your account at any time from inside the app. We may suspend or
          terminate an account that breaks these terms.
        </p>

        <h2>Changes</h2>
        <p>
          We may update these terms. Material changes will be noted in the app, and the
          date above will change.
        </p>

        <h2>Contact</h2>
        <p>
          <a href="mailto:pablo@coraldevstudios.com">pablo@coraldevstudios.com</a>
        </p>
      </div>
    </Layout>
  )
}
