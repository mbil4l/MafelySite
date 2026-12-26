import badges from '@/screens/badges.webp';
import card from '@/screens/card.webp';
import code from '@/screens/code.webp';
import contacts from '@/screens/contacts.webp';
import map from '@/screens/map.webp';
import plan from '@/screens/plan.webp';
import poke from '@/screens/poke.webp';
import setup from '@/screens/setup.webp';
import { Phone } from './Phone';

const SCREENS = [
  { title: 'A setup that’s fun', text: 'Say why you’re here, pick your hobbies, name your plan. Then: confetti.', screen: setup, alt: 'Confetti falling over the words “Your plan is ready”.' },
  { title: 'Your hobby card', text: 'Your picks turn into a type, a perfect Saturday and an icebreaker. You can share it.', screen: card, alt: 'June’s hobby card: Triple Threat, a mix of outdoors, sports, making and food.' },
  { title: 'Friend code', text: 'Show your QR code or read out six characters, and you’re friends. A code lasts five minutes.', screen: code, alt: 'My friend code: a QR code above the code K7PMQ4, with a countdown until it expires.' },
  { title: 'The big map', text: 'Tap a dot to see who it is, then chat or poke from there.', screen: map, alt: 'The full-screen map with colored dots for people. Theo’s is tapped, and his card has Chat and Poke buttons.' },
  { title: 'Pokes', text: 'For when “hey” feels like too much. Add an idea, a message or an event, or just poke.', screen: poke, alt: 'Poking Sara, with an optional idea and an optional message, or an event invite instead.' },
  { title: 'Contact card', text: 'Keep your number and socials in one place. Friends see all of it, and you choose what others see.', screen: contacts, alt: 'June’s contact card with a phone number, Instagram, WhatsApp and Discord, each showing who can see it.' },
  { title: 'Badges and quests', text: 'Small quests that start over every Monday, and badges for getting out more.', screen: badges, alt: 'This week’s quests, such as sending two pokes, above a list of badges with progress bars.' },
  { title: 'Your first four weeks', text: 'A short plan that starts easy, for when you’re not sure what to do first.', screen: plan, alt: 'June’s plan with 10 of 16 tasks done. Weeks 1 and 2 are finished, and week 3, Make plans, is open.' },
];

export function Glance() {
  return (
    // Phones and tablets swipe through it, so the row itself has to take keyboard focus.
    <ul
      tabIndex={0}
      aria-label="Mafely’s screens"
      className="-mx-5 mt-12 flex snap-x scroll-px-5 gap-6 overflow-x-auto px-5 pb-6 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-x-8 lg:gap-y-16 lg:overflow-visible lg:p-0"
    >
      {SCREENS.map(({ title, text, screen, alt }) => (
        <li key={title} className="w-64 shrink-0 snap-start lg:w-auto">
          <Phone src={screen} alt={alt} />
          <h3 className="mt-5 text-2xl">{title}</h3>
          <p className="mt-1.5">{text}</p>
        </li>
      ))}
    </ul>
  );
}
