import type { Metadata } from 'next';
import { Email, LegalPage, type LegalSection } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What Mafely collects on this website and in the app, who sees it, how long it stays, and how to delete it.',
  alternates: { canonical: '/privacy' },
};

// Every statement here was checked against the app's database and functions. When the app changes, change this too.
const SECTIONS: LegalSection[] = [
  {
    id: 'website',
    title: 'This website and the waitlist',
    body: (
      <>
        <p>
          When you join the waitlist we store your email address, the date you signed up, and which headline you saw
          first on our home page. We use your email address to tell you when early access opens. To learn which headlines
          work, we also count how many people who saw each one signed up, and how many later opened an app account with
          the same email address and joined an event. We keep all of this until that email has gone out and we no
          longer need the list, or until you ask us to remove you, whichever is first.
        </p>
        <p>
          Cloudflare hosts this site and runs Turnstile, which looks at your browser and IP address to tell people from
          bots when you sign up. We don’t use advertising or analytics cookies here. Cloudflare may set a cookie that is
          needed for security.
        </p>
      </>
    ),
  },
  {
    id: 'collect',
    title: 'What the app collects',
    body: (
      <>
        <h3>When you sign in</h3>
        <p>
          You sign in with Google. Google gives us your name, email address, account ID and the link to your Google profile picture. We never see your Google password. Your first display name is your Google name, and your first username is made from the part of your email address before the @. Other people can see both. You can change them in Profile.
        </p>
        <h3>What you put on your profile</h3>
        <ul>
          <li>Username, display name, bio, profile photo and hobbies.</li>
          <li>
            Optional answers about you: gender, relationship status, children, line of work, personality, country of
            birth, religion, smoking, drinking and travel. Some of these are sensitive. Leave out anything you don’t want
            us to hold.
          </li>
          <li>
            Your contact card, if you fill it in: phone, WhatsApp and Signal numbers, and usernames on other services.
            If you ask for a code to confirm a number, we keep that number, when codes were requested and whether it was confirmed. We keep this until you delete your account, even if you take the number off your card, unless you email us to erase it sooner.
          </li>
        </ul>
        <h3>What you do in the app</h3>
        <ul>
          <li>
            Events you host, including the place, time and description, and events you join, wait for or check in to.
          </li>
          <li>Photos you add to an event. A photo file can include where and when it was taken.</li>
          <li>Friends, follows, matches, people you passed on, pokes and their replies, and people you block.</li>
          <li>Chat messages, reactions, and whether a message was delivered and read.</li>
          <li>Reports you send us and reports about you.</li>
          <li>Whether you are marked as free tonight.</li>
        </ul>
        <h3>Usage and device</h3>
        <ul>
          <li>
            The hours in which you used the app, and whether Nearby had anything to show you. You can turn this off with
            “Share usage counts” in Profile Visibility. Turning it off also deletes what was recorded.
          </li>
          <li>
            Dates on which you made a plan, blocked someone or turned off a type of alert. These are recorded either way,
            but people who turned usage counts off are left out of our statistics.
          </li>
          <li>If you allow phone alerts, the address of your device for sending them, and whether it is Android or iOS.</li>
          <li>Technical logs, such as IP address, time and errors, kept by the companies that run our servers.</li>
        </ul>
        <h3>What stays on your phone</h3>
        <p>
          Your sign-in session, why you joined, the name of your plan and how you heard about us. The hobbies, name and line of work you give during setup are saved to your profile on our servers. If your phone’s app store tells the
          app you are under 18, that answer also stays on the phone.
        </p>
      </>
    ),
  },
  {
    id: 'id-check',
    title: 'ID checks and your face',
    body: (
      <>
        <p>
          You can look around without showing ID. To host or join events, poke or chat, you verify once with a photo ID
          and a selfie. Stripe does this check, on its own page, and compares the selfie with the photo on your ID. That
          comparison uses biometric data, meaning measurements of your face. Stripe asks for your consent before it
          starts, and you can say no and keep using the parts of the app that don’t need it.
        </p>
        <p>
          <strong>Mafely never receives your ID, your selfie or your face measurements, and never stores them.</strong>{' '}
          We send Stripe your Mafely account number so the result can be matched to you. We keep the result, Stripe’s
          reference number, the date, and, if you are 18 or older, your date of birth. Your date of birth is not shown to
          other people.
        </p>
        <p>
          Your face data is used only to check that you match your ID. When Stripe gives us a result, we ask it to delete what you submitted, which can take several days. Stripe says it removes face data within one year at most, and it may keep other information for its own legal and fraud-prevention duties. If you start a check and don’t finish it, email us and we will ask Stripe to delete it. See{' '}
          <a href="https://stripe.com/privacy">Stripe’s privacy policy</a>. We don’t sell, trade or profit from biometric
          data.
        </p>
      </>
    ),
  },
  {
    id: 'location',
    title: 'Your location',
    body: (
      <>
        <p>
          If you allow it, the app reads your phone’s location while you are using it, to find people and events near
          you. The app sends that position to our server, which rounds it to an area about 500 meters across (about one
          kilometer if you haven’t verified your age) before saving. We save only the rounded area, and each update
          replaces the last one, so there is no history of where you have been.
        </p>
        <p>
          Verified members near you can see your rounded area and rough distance if your profile is discoverable and you are
          verified.
        </p>
        <p>
          <strong>Events you host are different.</strong> For an event with an address, we save the address as you entered
          it. For a virtual event, the app saves your phone’s exact position when you create it. In both cases, anyone who
          can open the event can get that spot, and for a public event that can be anyone signed in to Mafely. Don’t create
          an event from home, or use your home address, unless you are happy to share it.
        </p>
        <p>You can turn location off in your phone’s settings at any time. That stops new updates, but the last rounded area stays saved, and people nearby can still see it until you turn off “Discoverable profile”. To erase it, email us or delete your account.</p>
      </>
    ),
  },
  {
    id: 'who-sees',
    title: 'What other people can see',
    body: (
      <ul>
        <li>
          <strong>Your profile.</strong> While it is discoverable, other members can see your name, photo, bio and
          hobbies. If you switch that off, you no longer appear in Nearby or matching, and the app shows your full profile only to friends. People with a link to you, or a connection such as a match, poke, chat or event, may still be able to see your username, name, photo, bio and hobbies.
        </li>
        <li>
          <strong>Free tonight.</strong> Friends are told, and people nearby can see it if your profile is discoverable.
        </li>
        <li>
          <strong>Mutual friends.</strong> Other members may see which friends you have in common.
        </li>
        <li>
          <strong>Answers about you.</strong> Religion, smoking, drinking and travel are hidden unless you choose to show
          them. The others are visible only to you.
        </li>
        <li>
          <strong>Your contact card.</strong> You choose for each entry: public, shown for 24 hours to people you poke or
          whose poke you confirm, or friends only. Friends see the whole card. Phone, WhatsApp and Signal numbers stay
          hidden until you confirm them.
        </li>
        <li>
          <strong>Events.</strong> The host always sees that you are going. You choose whether friends, everyone or
          nobody else does. The starting choice is friends. Friends can be told when you host or join a public event, unless you chose host only. The host sees when you check in.
        </li>
        <li>
          <strong>Event photos.</strong> Anyone who can open the event can see them. The app shows them for 30 days.
        </li>
        <li>
          <strong>Chats.</strong> You and the other person, who also sees when a message was delivered and read. Contact details you send in a chat stay there; they don’t disappear after 24 hours. Phone alerts show the first 120 characters of a message.
          Chats are not end-to-end encrypted. We don’t read them unless we need to look into a report, protect someone’s
          safety, fix a fault or follow the law.
        </li>
      </ul>
    ),
  },
  {
    id: 'why',
    title: 'Why we use it',
    body: (
      <>
        <ul>
          <li>
            <strong>To run the app you signed up for:</strong> your account, matching by hobby, nearby people and events,
            chats, alerts. Where European or UK law applies, the legal basis is our contract with you.
          </li>
          <li>
            <strong>To keep people safe:</strong> ID checks, blocking, reports, limits on messages to strangers, stopping
            abuse and fraud. The basis is our legitimate interest, and yours, in a safe service.
          </li>
          <li>
            <strong>To learn whether the app works:</strong> our own usage counts. The basis is our legitimate interest
            in improving it. You can opt out.
          </li>
          <li>
            <strong>With your consent:</strong> location, phone alerts, the waitlist email, and sensitive answers such as
            religion. You can withdraw consent at any time by changing the setting, clearing the answer or emailing us. Emailing us also gets what was already saved erased.
          </li>
          <li>
            <strong>To follow the law</strong> and to handle legal claims.
          </li>
        </ul>
        <p>
          Nearby and suggested people are ordered by things like shared hobbies and distance. We don’t make automated
          decisions that have legal or similarly serious effects on you.
        </p>
      </>
    ),
  },
  {
    id: 'share',
    title: 'Companies that handle your data',
    body: (
      <>
        <p>
          <strong>
            We don’t sell your personal information, we don’t share it for targeted advertising, and there are no ads in
            Mafely.
          </strong>{' '}
          These companies receive what they need to do their part:
        </p>
        <ul>
          <li>
            <strong>Supabase</strong> stores our database, photos and sign-ins.
          </li>
          <li>
            <strong>Cloudflare</strong> hosts this website and checks for bots.
          </li>
          <li>
            <strong>Google</strong> handles sign-in.
          </li>
          <li>
            <strong>Stripe</strong> runs the ID check.
          </li>
          <li>
            <strong>Twilio</strong> texts the code when you confirm a phone number, and receives that number.
          </li>
          <li>
            <strong>Expo</strong>, then <strong>Google</strong> or <strong>Apple</strong>, deliver phone alerts,
            including the alert’s text.
          </li>
          <li>
            <strong>Mapbox</strong> draws the map. It receives your IP address, device details and the area you are
            looking at, and may collect usage data under{' '}
            <a href="https://www.mapbox.com/legal/privacy">its own privacy policy</a>.
          </li>
          <li>
            <strong>OpenStreetMap</strong> looks up addresses. It receives your IP address and what you type in the
            address box when you create an event.
          </li>
        </ul>
        <p>
          Google, Stripe, Mapbox and Cloudflare also collect some information under their own policies, and could connect it
          with your activity on other sites and apps.
        </p>
        <p>We may also share information:</p>
        <ul>
          <li>when a law, court order or valid legal request requires it;</li>
          <li>when we believe it is needed to prevent serious harm to someone, including reporting child abuse;</li>
          <li>to establish or defend legal claims;</li>
          <li>
            with a new owner if Mafely is sold or merged. This policy would keep applying to your data until you are told
            otherwise.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'keep',
    title: 'How long we keep it',
    body: (
      <ul>
        <li>
          Your account, profile, events, pokes and chats: until you delete your account. Clearing a poke, or deleting a chat
          or a message only for yourself, just takes it off your screen. Email us if you want something erased sooner.
        </li>
        <li>
          A message you delete for everyone: its content is erased right away.
        </li>
        <li>Your location: only the latest rounded area.</li>
        <li>
          Event photos: the app stops showing them after 30 days. The files, and profile photos you have replaced, can remain in our private storage after that, and someone who could open the event might still be able to reach an event photo. Email us to have them deleted.
        </li>
        <li>
          Reports: kept after the person who sent one leaves, without the link to their account, because they help us
          protect others.
        </li>
        <li>Backups and server logs: for the limited time our hosting companies keep them.</li>
        <li>Anything we must keep by law or for a legal claim: until that need ends.</li>
      </ul>
    ),
  },
  {
    id: 'delete',
    title: 'Delete your Mafely account',
    body: (
      <>
        <p>
          <strong>In the app:</strong> open Profile, choose “Delete my account”, type DELETE and confirm. It can’t be
          undone.
        </p>
        <p>
          <strong>Without the app:</strong> email <Email /> from the address you sign in with and write “Delete my
          account”. We may ask a question to make sure it’s you. We finish within 30 days.
        </p>
        <p>
          <strong>What is deleted:</strong> your profile, answers, contact card, location, ID check result and date of
          birth, friends, matches, pokes, messages you sent, the events you host, and your sign-in. Photo files are
          removed separately, within 30 days.
        </p>
        <p>
          <strong>What can remain:</strong> reports you sent, without your account attached; copies in backups until they
          expire; records that Stripe, Twilio or Google must keep themselves; and anything other people saved or
          screenshotted.
        </p>
        <p>
          To delete some of your data and keep the account, change or clear it in the app, or email us and say what you
          want removed.
        </p>
      </>
    ),
  },
  {
    id: 'rights',
    title: 'Your rights',
    body: (
      <>
        <p>
          Wherever you live, you can ask us for a copy of your data, ask us to correct or delete it, or object to how we
          use it. Email <Email />. It’s free, we won’t treat you worse for asking, and we answer within 30 days. We will
          check that the request comes from you. Someone else can ask for you if you give them written permission.
        </p>
        <h3>United States</h3>
        <p>
          Depending on your state, the law may also give you the right to know what we collect and who receives it, to
          take your data elsewhere, to limit the use of sensitive information, and to appeal if we refuse a request. To
          appeal, reply to our answer and say so. If we still refuse, you can contact your state’s attorney general. We
          use sensitive information only to run the app and keep it safe, never to infer things about you for
          advertising. We don’t sell or share personal information, so there is nothing to opt out of, and we treat
          everyone the same whether or not their browser sends a Do Not Track or Global Privacy Control signal.
        </p>
        <h3>Europe and the UK</h3>
        <p>
          You can also ask us to restrict how we use your data or move it to another service, withdraw consent, and
          complain to your local data protection authority.
        </p>
      </>
    ),
  },
  {
    id: 'adults',
    title: 'Mafely is for adults',
    body: (
      <p>
        You must be 18 or older to use Mafely, and we don’t want information from anyone younger. We don’t ask your age when you sign in, so members who haven’t passed the ID check haven’t proved it. If you believe
        someone under 18 has an account, email <Email /> and we will look into it and delete the account and its data.
      </p>
    ),
  },
  {
    id: 'security',
    title: 'Security and where data is kept',
    body: (
      <>
        <p>
          Connections are encrypted, photos sit in private storage, and the database checks who is asking before it
          returns anything. No system is perfectly secure, so we can’t promise that nothing will ever go wrong. If a
          breach affects you, we will tell you as the law requires.
        </p>
        <p>
          We and the companies above may process your data in the United States and other countries, whose laws may differ
          from yours. Where the law requires it, we rely on approved safeguards for those transfers, such as standard
          contractual clauses.
        </p>
      </>
    ),
  },
  {
    id: 'changes',
    title: 'Changes and contact',
    body: (
      <>
        <p>
          If we change this policy we will update the date at the top. If a change matters to how your data is used, we
          will tell you in the app or by email before it takes effect.
        </p>
        <p>
          Questions, requests and complaints: <Email />.
        </p>
      </>
    ),
  },
];

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 26, 2026"
      intro={
        <>
          <p>
            This policy covers mafely.com and the Mafely app, which is in testing. “Mafely”, “we” and “us” mean the
            people who run them.
          </p>
          <p>
            In short: we collect what the app needs to introduce you to people and events nearby. For finding people nearby we save a rough area, not your exact position; events you host are different. We never hold your ID. We don’t sell your data or show ads. You can delete your
            account at any time.
          </p>
        </>
      }
      sections={SECTIONS}
    />
  );
}
