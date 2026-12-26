import type { Metadata } from 'next';
import { Email, LegalPage, type LegalSection } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The agreement between you and Mafely when you use the website or the app.',
  alternates: { canonical: '/terms' },
};

const SECTIONS: LegalSection[] = [
  {
    id: 'who',
    title: 'Who can use Mafely',
    body: (
      <ul>
        <li>You must be at least 18 and able to enter a contract.</li>
        <li>You must not be barred from using Mafely by law, or be someone whose account we have closed for breaking these terms.</li>
        <li>
          You must not be a registered sex offender or have been convicted of a violent or sexual crime.
        </li>
        <li>One account per person, with true information. Keep your sign-in to yourself.</li>
      </ul>
    ),
  },
  {
    id: 'safety',
    title: 'Meeting people is your decision',
    body: (
      <>
        <p>
          <strong>
            MAFELY DOES NOT CONDUCT CRIMINAL BACKGROUND CHECKS ON ITS MEMBERS. An ID check confirms age and that a selfie
            matched an ID. It does not tell you whether someone is safe, honest or who they say they are in other ways.
          </strong>
        </p>
        <p>
          Mafely introduces people. We don’t organize, supervise or insure events that members host, and we don’t control
          what members do online or in person. You decide whom to meet, where to go and what to take part in, and
          activities can involve risk of injury, loss or damage. To the extent the law allows, you accept those risks.
          Please read the <a href="/guidelines#meeting">advice on meeting safely</a>.
        </p>
        <p>
          <strong>In an emergency, call your local emergency number.</strong> Mafely is not an emergency service, and
          reports are not watched around the clock.
        </p>
      </>
    ),
  },
  {
    id: 'events',
    title: 'Events, trips and money between members',
    body: (
      <>
        <p>
          The host of an event is responsible for it: that it is legal, described honestly, reasonably safe, and has any
          permission, license or insurance it needs. Hosts are not our employees, agents or partners.
        </p>
        <p>
          If members share a ride, a trip, a cost or a ticket, that is an arrangement between them. We are not a
          transport company, travel agent, payment service or ticket seller, we don’t check drivers or vehicles, and we
          don’t handle refunds between members.
        </p>
      </>
    ),
  },
  {
    id: 'rules',
    title: 'Rules',
    body: (
      <>
        <p>
          Follow the <a href="/guidelines">Community Guidelines</a>, which are part of these terms.{' '}
          <strong>We have no tolerance for abusive members or objectionable content.</strong> You also agree not to:
        </p>
        <ul>
          <li>break the law or help someone else do so;</li>
          <li>get around ID checks, blocks, message limits or other safety features;</li>
          <li>work out or track where someone is beyond what the app shows you;</li>
          <li>collect other people’s information with bots, scrapers or by hand, or use it outside Mafely without their permission;</li>
          <li>attack, overload, copy or reverse engineer the service, except where the law gives you that right;</li>
          <li>use Mafely to advertise or sell without our written permission.</li>
        </ul>
        <p>
          If you find a security problem, tell us at <Email /> and give us time to fix it before telling others.
        </p>
      </>
    ),
  },
  {
    id: 'content',
    title: 'What you post',
    body: (
      <>
        <p>
          What you post stays yours. You give us permission, worldwide and free of charge, to store, copy, resize and show
          it so that we can run Mafely for you and the people you share it with. That permission ends when the content is
          deleted, apart from copies in backups or copies we must keep by law. We won’t use your photos or messages in
          advertising without asking you.
        </p>
        <p>
          Post only what you have the right to post, and get permission from people in your photos. You are responsible
          for what you post. We may remove content or limit who sees it, but we don’t review everything, and we are not
          responsible for what members post.
        </p>
      </>
    ),
  },
  {
    id: 'copyright',
    title: 'Copyright complaints',
    body: (
      <>
        <p>
          If something on Mafely uses your work without permission, email <Email /> with:
        </p>
        <ul>
          <li>what the work is, and where the copy appears on Mafely;</li>
          <li>your name, address, phone number and email address;</li>
          <li>a statement that you believe in good faith the use is not authorized by the owner, its agent or the law;</li>
          <li>
            a statement, under penalty of perjury, that your notice is accurate and that you are the owner or may act for
            them;
          </li>
          <li>your physical or electronic signature.</li>
        </ul>
        <p>
          We remove material when a notice is valid, tell the person who posted it so they can send a counter-notice, and
          close the accounts of repeat infringers.
        </p>
      </>
    ),
  },
  {
    id: 'ours',
    title: 'What belongs to us',
    body: (
      <p>
        The Mafely name, logo, design and software belong to us or our licensors. We give you a personal, limited
        permission to use the app that you can’t transfer or sell. If you send us an idea, we may use it without paying
        you.
      </p>
    ),
  },
  {
    id: 'price',
    title: 'Testing and price',
    body: (
      <p>
        Mafely is in testing. Features can change, break or disappear, and data can be lost, so don’t rely on it for
        anything important. It costs nothing during early access, and we won’t charge you without showing you the price
        and getting your agreement first. If we add paid plans, their terms, including how to cancel, will be shown
        before you buy.
      </p>
    ),
  },
  {
    id: 'ending',
    title: 'Leaving, and closing accounts',
    body: (
      <>
        <p>
          You can stop at any time and <a href="/privacy#delete">delete your account</a>.
        </p>
        <p>
          We can remove content, or suspend or close an account, if we reasonably believe someone broke these terms, put
          others at risk or exposed us to legal trouble. We’ll tell you why unless that would be unsafe or unlawful. If
          you think we got it wrong, email <Email /> and a person will look again. We can also stop offering Mafely. The
          sections on content already shared, disclaimers, liability and disputes continue after your account ends.
        </p>
      </>
    ),
  },
  {
    id: 'disclaimer',
    title: 'No warranties',
    body: (
      <p>
        MAFELY IS PROVIDED “AS IS” AND “AS AVAILABLE”. TO THE FULLEST EXTENT THE LAW ALLOWS, WE GIVE NO WARRANTIES, EXPRESS
        OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NON-INFRINGEMENT. WE DON’T PROMISE THAT
        THE SERVICE WILL BE UNINTERRUPTED, SECURE OR FREE OF ERRORS, THAT INFORMATION FROM MEMBERS IS TRUE, OR THAT YOU WILL
        MEET ANYONE OR THAT THE PEOPLE YOU MEET WILL BEHAVE WELL.
      </p>
    ),
  },
  {
    id: 'liability',
    title: 'Limits on our liability',
    body: (
      <>
        <p>
          TO THE FULLEST EXTENT THE LAW ALLOWS, MAFELY AND THE PEOPLE WHO RUN IT ARE NOT LIABLE FOR INDIRECT, INCIDENTAL,
          SPECIAL, CONSEQUENTIAL OR PUNITIVE DAMAGES, OR FOR LOST DATA OR PROFITS, OR FOR THE CONDUCT OF MEMBERS OR OTHER
          THIRD PARTIES, ONLINE OR IN PERSON, INCLUDING INJURY, DEATH, DISTRESS OR PROPERTY DAMAGE ARISING FROM MEETING
          SOMEONE OR ATTENDING AN EVENT. OUR TOTAL LIABILITY FOR ALL CLAIMS RELATING TO MAFELY IS LIMITED TO THE GREATER OF
          US $100 AND WHAT YOU PAID US IN THE 12 MONTHS BEFORE THE CLAIM.
        </p>
        <p>
          Some places don’t allow some of these limits, so parts may not apply to you. Nothing in these terms limits
          liability that can’t be limited by law, such as for our own fraud, gross negligence or intentional harm, or
          takes away rights you have as a consumer where you live.
        </p>
      </>
    ),
  },
  {
    id: 'claims',
    title: 'Claims caused by what you do',
    body: (
      <>
        <p>
          If someone brings a claim against us because of what you posted, an event you hosted, or your breaking these
          terms or the law, you agree to cover our reasonable losses and legal costs, to the extent the law allows and
          except where we caused the problem.
        </p>
        <p>
          If you have a dispute with another member, you release us from claims arising from it, to the extent the law
          allows. If you live in California, you give up the protection of Civil Code section 1542, which says: “A general
          release does not extend to claims that the creditor or releasing party does not know or suspect to exist in his
          or her favor at the time of executing the release and that, if known by him or her, would have materially
          affected his or her settlement with the debtor or released party.”
        </p>
      </>
    ),
  },
  {
    id: 'disputes',
    title: 'Disputes and governing law',
    body: (
      <>
        <p>
          Tell us first. Email <Email /> with what happened and what you want, and give us 30 days to settle it before
          either of us goes to court. Deadlines for bringing a claim pause during those 30 days. Either of us can still go
          to small claims court, or ask a court for urgent protection, at any time.
        </p>
        <p>
          The laws of the United States and of the state where Mafely is based govern these terms, and disputes go to the
          courts there. If you live somewhere whose consumer laws give you the protection of local law or courts, you keep
          it.
        </p>
      </>
    ),
  },
  {
    id: 'stores',
    title: 'If you got the app from Apple or Google',
    body: (
      <p>
        These terms are between you and Mafely, not Apple or Google. They are not responsible for the app, its support, or
        claims about it, including product liability, legal compliance and intellectual property. If you use an Apple
        device, your license covers Apple devices you own or control as Apple’s rules allow; if the app fails a warranty,
        you can ask Apple to refund any purchase price, and Apple has no other warranty duty. Apple and its subsidiaries
        may enforce these terms against you. You confirm that you are not in a country under a US embargo or on a US list
        of restricted parties.
      </p>
    ),
  },
  {
    id: 'general',
    title: 'Changes and the rest',
    body: (
      <>
        <p>
          We may change these terms. If a change matters, we will tell you in the app or by email before it takes effect.
          It won’t apply to disputes that began earlier. If you don’t agree, stop using Mafely and delete your account.
        </p>
        <p>
          If part of these terms can’t be enforced, the rest still applies. If we don’t enforce something once, we can
          still do so later. You can’t transfer this agreement; we can, to someone who takes over Mafely. These terms and
          the Community Guidelines are the whole agreement between us about Mafely. The{' '}
          <a href="/privacy">Privacy Policy</a> explains how we handle your data.
        </p>
        <p>
          Contact: <Email />.
        </p>
      </>
    ),
  },
];

export default function Terms() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="December 26, 2026"
      intro={
        <>
          <p>
            These terms are an agreement between you and the people who run Mafely (“Mafely”, “we”, “us”). They cover
            mafely.com and the Mafely app. By creating an account or using the app, you agree to them. If you don’t agree,
            don’t use Mafely.
          </p>
          <p>
            Please read the sections on <a href="#safety">meeting people</a>, <a href="#liability">our liability</a> and{' '}
            <a href="#disputes">disputes</a> with care. They limit what you can claim from us.
          </p>
        </>
      }
      sections={SECTIONS}
    />
  );
}
