import { Glance } from '@/components/Glance';
import { HobbyType } from '@/components/HobbyType';
import { HowItWorks } from '@/components/HowItWorks';
import { Phone } from '@/components/Phone';
import { WaitlistForm } from '@/components/WaitlistForm';
import { HOBBIES } from '@/lib/hobbies';
import hobbies from '@/screens/hobbies.webp';
import home from '@/screens/home.webp';

const wrap = 'mx-auto max-w-7xl px-5 sm:px-8';

const RULES = [
  [
    'ID first, then meeting people',
    'Anyone can look around. To join, host, chat or poke, you verify once with a photo ID and a selfie. Stripe does the check. Mafely keeps the result and your date of birth, never the document.',
  ],
  [
    'Nearby shows a rough area, not your exact spot',
    'Your position is rounded to an area about 500 meters across before Nearby saves it. An event you host is different: people who can open it can get its exact location.',
  ],
  ['Strangers get one message', 'If you don’t answer, they can’t send another.'],
  ['Blocking takes you off each other’s lists', 'You both disappear from the other’s nearby list and chats. You can report someone from their profile.'],
  ['Deleting your account deletes your data', 'Your profile, messages and the events you host go with it, and photo files follow within 30 days. There’s a button for it in the app.'],
];

// Typical of each kind of app, checked December 2026. Never name the others, and recheck before changing a claim.
const KINDS = ['Mafely', 'Group event sites', 'Weekly dinners with strangers'];
const COMPARE = [
  ['How it starts', 'Say you’re free tonight, or pick an event near you', 'Join a group, then wait for its next event', 'Take a personality quiz and book a seat'],
  ['When', 'Tonight, or any day someone hosts', 'When the organizer sets a date', 'Once a week, usually on a Wednesday'],
  ['Who’s there', 'People nearby. The ones who share your hobbies come first', 'Whoever in the group signs up', 'Three to five strangers, matched for you'],
  ['What you do', 'Any hobby: ping pong, a hike, a board game', 'Whatever the group is about', 'Mostly dinner, at a restaurant the app picks'],
  ['Who plans it', 'You, a friend or someone nearby', 'The group’s organizer', 'The app'],
  ['What it costs', 'Nothing during early access', 'Often free to join. Organizers usually pay to run a group', 'A ticket or subscription, and dinner is extra'],
];

const QUESTIONS = [
  ['When can I use it?', 'We’re testing the app now. Everyone on the waitlist gets an email when early access opens.'],
  ['What does it cost?', 'Nothing during early access: payments are switched off. A paid plan may come later.'],
  ['Which phones?', 'We’re building it for Android and iPhone.'],
];

export default function Home() {
  return (
    <>
      <section className="overflow-hidden bg-gold">
        <div className={`${wrap} grid gap-x-12 lg:grid-cols-[1.35fr_1fr]`}>
          <div className="py-14 sm:py-20 lg:py-28">
            <h1 className="text-[2.75rem] leading-[1.02] sm:text-6xl xl:text-7xl">
              Find something to do tonight, and someone to do it with.
            </h1>
            <p className="mt-6 max-w-xl text-lg sm:text-xl">
              Mafely is an app that shows you the people and events near you that match your hobbies. Ping pong after
              work, a hike on Saturday, a board game that needs a fourth.
            </p>
            <div className="mt-9">
              <WaitlistForm />
            </div>
          </div>
          <div className="relative h-[30rem] lg:h-auto">
            <Phone
              src={home}
              preload
              alt="Mafely’s Home screen: ping pong at the rec center starts in an hour and 15 minutes, Sara and 4 others are going, and three friends are free right now."
              className="absolute inset-x-0 top-0 mx-auto w-full max-w-[23rem] lg:top-14"
            />
          </div>
        </div>
      </section>

      <section id="how" className="bg-plum py-20 text-paper lg:pt-28 lg:pb-0">
        <div className={wrap}>
          <h2 className="mb-14 max-w-3xl text-5xl leading-[1.05] sm:text-6xl lg:mb-0">How a free evening turns into a plan</h2>
          <HowItWorks />
          <p className="mt-12 pb-0 text-sm text-mauve lg:pb-10">Real screens from the app, with made-up people and a hand-drawn map.</p>
        </div>
      </section>

      <section className="bg-periwinkle py-20 lg:py-28">
        <div className={wrap}>
          <HobbyType />
        </div>
      </section>

      <section id="hobbies" className="bg-plum py-20 text-paper lg:py-28">
        <div className={`${wrap} grid gap-14 lg:grid-cols-[1fr_1.9fr] lg:gap-20`}>
          <div>
            <h2 className="text-5xl leading-[1.05] sm:text-6xl">All {Object.values(HOBBIES).flat().length} hobbies in the app</h2>
            <p className="mt-5 max-w-lg text-lg">Pick up to five when you set up, and add as many as you like later.</p>
            <Phone
              src={hobbies}
              alt="The hobby picker: Table Tennis, Board Games and Hiking are picked, with the rest listed by category."
              className="mt-10 max-w-xs lg:sticky lg:top-20"
            />
          </div>
          <dl className="gap-x-12 sm:columns-2">
            {Object.entries(HOBBIES).map(([category, list]) => (
              <div key={category} className="break-inside-avoid pb-8">
                <dt className="font-display text-2xl text-gold">{category}</dt>
                <dd className="mt-2">
                  <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
                    {list.map((hobby) => (
                      <li key={hobby}>{hobby}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="screens" className="bg-gold py-20 lg:py-28">
        <div className={wrap}>
          <h2 className="max-w-3xl text-5xl leading-[1.05] sm:text-6xl">The rest of the app, at a glance</h2>
          <Glance />
        </div>
      </section>

      <section id="compare" className="bg-paper py-20 lg:py-28">
        <div className={wrap}>
          <h2 className="max-w-3xl text-5xl leading-[1.05] sm:text-6xl">You don’t need a group, or a Wednesday</h2>
          {/* On phones each row becomes a block. The roles keep it a table for screen readers, which CSS display would undo. */}
          <table role="table" aria-label="How Mafely compares" className="mt-12 block w-full text-left md:table md:table-fixed">
            <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
              <tr role="row">
                <td role="cell" className="md:w-[16%]" />
                {KINDS.map((kind, i) => (
                  <th key={kind} role="columnheader" scope="col" className={`px-5 py-4 text-lg font-semibold ${i ? '' : 'rounded-t-2xl bg-gold'}`}>
                    {kind}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup" className="block space-y-10 md:table-row-group">
              {COMPARE.map(([topic, ...cells], row) => (
                <tr key={topic} role="row" className="block md:table-row md:border-t-2 md:border-ink/20">
                  <th role="rowheader" scope="row" className="block pb-3 text-xl font-semibold md:table-cell md:py-5 md:pr-4 md:align-top md:text-base">
                    {topic}
                  </th>
                  {cells.map((cell, i) => (
                    <td
                      key={KINDS[i]}
                      role="cell"
                      className={`block px-5 py-3 md:table-cell md:py-5 md:align-top ${i ? '' : 'rounded-2xl bg-gold font-medium md:rounded-none'} ${!i && row === COMPARE.length - 1 ? 'md:rounded-b-2xl' : ''}`}
                    >
                      <span aria-hidden="true" className="block text-sm font-semibold md:hidden">
                        {KINDS[i]}
                      </span>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-8 text-sm">What’s typical in December 2026. Details vary by app and city.</p>
        </div>
      </section>

      <section id="safety" className="bg-mint py-20 lg:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20`}>
          <h2 className="text-5xl leading-[1.05] sm:text-6xl">Meeting new people should come with rules</h2>
          <dl className="divide-y-2 divide-ink/20">
            {RULES.map(([rule, detail]) => (
              <div key={rule} className="py-6 first:pt-0 last:pb-0">
                <dt className="text-xl font-semibold">{rule}</dt>
                <dd className="mt-2 max-w-xl">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="waitlist" className="bg-coral py-20 lg:py-28">
        <div className={`${wrap} grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20`}>
          <div>
            <h2 className="mb-8 text-5xl leading-[1.05] sm:text-6xl">Get it when it opens</h2>
            <WaitlistForm />
          </div>
          <dl className="space-y-6">
            {QUESTIONS.map(([question, answer]) => (
              <div key={question}>
                <dt className="text-lg font-semibold">{question}</dt>
                <dd className="mt-1">{answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
