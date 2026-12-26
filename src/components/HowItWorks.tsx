'use client';

import { useEffect, useRef, useState } from 'react';
import chat from '@/screens/chat.webp';
import event from '@/screens/event.webp';
import free from '@/screens/free.webp';
import people from '@/screens/people.webp';
import { Phone } from './Phone';

const STEPS = [
  {
    title: 'Say you’re free',
    text: 'Tap “I’m free tonight” and your friends and people nearby can see it. It switches itself off at 4 am.',
    screen: free,
    alt: 'The Home screen with “You’re free tonight” switched on, above tonight’s ping pong and the friends who are free.',
  },
  {
    title: 'See who’s around',
    text: 'The map shows roughly who’s nearby. Right below it are the people who share your hobbies, and how far away they are.',
    screen: people,
    alt: 'The Nearby screen: a map with colored dots for people, and below it Theo, Omar and Sara, who share your hobbies and are all within 1.2 miles.',
  },
  {
    title: 'Say hello',
    text: 'Chat, or send a poke: a quick nudge with an idea attached, like coffee, a walk or an event.',
    screen: chat,
    alt: 'A chat with Sara, who shares the ping pong event. The last message reads “I’m in. see you there”.',
  },
  {
    title: 'Go do the thing',
    text: 'Every event shows who’s hosting, who’s going and how many spots are left. If nobody has planned yours yet, host it.',
    screen: event,
    alt: 'The ping pong event: 7 pm at Eastside Rec Center, hosted by Sara, 5 of 8 going, with a Join event button.',
  },
];

export function HowItWorks() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  // The phone shows whichever step is crossing the middle of the window.
  useEffect(() => {
    const steps = [...list.current!.children];
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(steps.indexOf(e.target))),
      { rootMargin: '-50% 0px -50% 0px' },
    );
    steps.forEach((step) => seen.observe(step));
    return () => seen.disconnect();
  }, []);

  return (
    <div className="grid lg:grid-cols-2 lg:gap-20">
      <ol ref={list} className="space-y-20 lg:space-y-0">
        {STEPS.map((step, i) => (
          <li key={step.title} className="flex flex-col justify-center lg:min-h-[80vh] lg:last:min-h-[calc(100vh-4rem)]">
            <h3 className="text-4xl sm:text-5xl">
              <span className="text-gold">{i + 1}.</span> {step.title}
            </h3>
            <p className="mt-4 max-w-md text-lg">{step.text}</p>
            <Phone src={step.screen} alt={step.alt} className="mt-8 max-w-xs lg:hidden" />
          </li>
        ))}
      </ol>
      <div className="hidden lg:block">
        <div className="sticky top-16 flex h-[calc(100vh-4rem)] items-center justify-center">
          <div className="grid aspect-[400/856] h-[min(90%,46rem)]">
            {STEPS.map((step, i) => (
              <Phone
                key={step.title}
                src={step.screen}
                alt={i === active ? step.alt : ''}
                className={`col-start-1 row-start-1 h-fit motion-safe:transition-opacity motion-safe:duration-300 ${i === active ? '' : 'opacity-0'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
