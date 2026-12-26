import type { Metadata } from 'next';
import { Email, LegalPage, type LegalSection } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Community Guidelines',
  description: 'How to behave on Mafely, how to meet people safely, how to report someone, and our child safety standards.',
  alternates: { canonical: '/guidelines' },
};

const SECTIONS: LegalSection[] = [
  {
    id: 'do',
    title: 'What we expect',
    body: (
      <ul>
        <li>Be yourself: your own photos, your real age, your own words.</li>
        <li>Take no for an answer. No reply is also an answer.</li>
        <li>Describe events honestly, turn up when you said you would, and cancel early if you can’t.</li>
        <li>Ask before you take or post a photo of someone.</li>
        <li>Keep what people share with you, such as phone numbers, to yourself.</li>
      </ul>
    ),
  },
  {
    id: 'not-allowed',
    title: 'What is not allowed',
    body: (
      <ul>
        <li>Harassment, stalking, threats, or contacting someone again after they blocked you.</li>
        <li>Hate or exclusion based on race, ethnicity, religion, disability, sex, gender, sexual orientation or similar.</li>
        <li>Violence, or planning, praising or encouraging it. Weapons at events.</li>
        <li>Nudity, sexual content, unwanted sexual messages, or offering or asking for sex for money.</li>
        <li>Sharing or threatening to share intimate images, including fake ones.</li>
        <li>Anything that sexualizes, exploits or endangers a child.</li>
        <li>Pretending to be someone else, fake accounts, or lending your verified account to anyone.</li>
        <li>Scams, asking members for money, spam, pyramid schemes.</li>
        <li>Selling or arranging drugs, weapons or anything else that is illegal.</li>
        <li>Posting someone’s private information, or recording them, without permission.</li>
        <li>Encouraging suicide, self-harm or dangerous stunts.</li>
      </ul>
    ),
  },
  {
    id: 'meeting',
    title: 'Meeting safely',
    body: (
      <>
        <p>
          <strong>
            MAFELY DOES NOT CONDUCT CRIMINAL BACKGROUND CHECKS ON ITS MEMBERS. A verified badge means someone passed an age and ID check, not that
            they are safe.
          </strong>
        </p>
        <p>
          There is no substitute for acting with caution when communicating with any stranger who wants to meet you.
        </p>
        <ul>
          <li>
            Keep your last name, email, home address, phone number and workplace out of your profile and first messages.
            Stop talking to anyone who pressures you for them.
          </li>
          <li>Meet in a public place the first few times. Don’t host strangers at home.</li>
          <li>Tell a friend where you’re going, who with, and when you’ll be back.</li>
          <li>Get there and home on your own.</li>
          <li>Watch your drink and your belongings, and stay sober enough to leave.</li>
          <li>Never send money, or share bank details, passwords or codes.</li>
          <li>Leave whenever something feels wrong. You don’t owe anyone a reason.</li>
        </ul>
        <p>
          <strong>If you are in danger, call your local emergency number (911 in the US) first, then report it to us.</strong>
        </p>
      </>
    ),
  },
  {
    id: 'report',
    title: 'Blocking and reporting',
    body: (
      <>
        <p>
          Open the person’s profile to block or report them. Blocking takes you off each other’s lists, chats and searches. We don’t tell someone who
          reported them. You can also email <Email />, with screenshots if you have them.
        </p>
        <p>
          A person reads each report. Depending on what happened we may warn someone, remove content, limit an account or
          close it for good, and we may contact the police. If we acted against you and you think it was a mistake, email
          us and we will look again.
        </p>
      </>
    ),
  },
  {
    id: 'child-safety',
    title: 'Child safety standards',
    body: (
      <>
        <p>
          Mafely is for adults only. <strong>Mafely prohibits child sexual abuse and exploitation (CSAE) in any form</strong>,
          including child sexual abuse material, real or generated, grooming, sextortion, trafficking, and any sexual
          comment about a child.
        </p>
        <ul>
          <li>
            Hosting and joining events, poking and chatting are open only to people whose ID shows they are 18 or older.
          </li>
          <li>Members can report someone in the app from their profile. “Lying about their age” is one of the reasons to choose.</li>
          <li>
            When we learn of child sexual abuse material or exploitation, we remove it, close the account, keep the
            evidence as the law requires, and report it to the National Center for Missing &amp; Exploited Children or the
            relevant authority.
          </li>
        </ul>
        <p>
          Child safety contact: <Email />, with “Child safety” in the subject. In the US you can also report to the{' '}
          <a href="https://report.cybertip.org">CyberTipline</a> or call 1-800-843-5678. If a child is in immediate danger,
          call the police.
        </p>
      </>
    ),
  },
];

export default function Guidelines() {
  return (
    <LegalPage
      title="Community Guidelines"
      updated="December 26, 2026"
      intro={
        <p>
          Mafely is for meeting people in real life, so the rules matter. They apply to profiles, messages, photos and
          events, in the app and when you meet. They are part of our <a href="/terms">Terms of Service</a>.
        </p>
      }
      sections={SECTIONS}
    />
  );
}
