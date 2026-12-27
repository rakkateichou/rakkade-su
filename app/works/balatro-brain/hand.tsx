"use client";

import { useState } from "react";
import PixelArt, { type ArtName } from "../../_components/pixel-art";
import Choice from "../_components/choice";

type Move = { play: boolean; cards: Array<number>; text: string };

const suits: Record<string, { art: ArtName; name: string }> = {
  S: { art: "spade", name: "spades" },
  H: { art: "heartSuit", name: "hearts" },
  C: { art: "club", name: "clubs" },
  D: { art: "diamond", name: "diamonds" },
};
const ranks: Record<string, string> = {
  A: "Ace",
  K: "King",
  Q: "Queen",
  J: "Jack",
};

const jokers = [
  { name: "No joker", effect: "Just the cards." },
  { name: "Droll Joker", effect: "+10 Mult if the hand contains a Flush." },
  { name: "Crazy Joker", effect: "+12 Mult if the hand contains a Straight." },
  {
    name: "Square Joker",
    effect: "Gains 4 Chips for every hand of exactly four cards.",
  },
  {
    name: "Half Joker",
    effect: "+20 Mult for a hand of three cards or fewer.",
  },
];

/** The network's real answers, worked out beforehand: one per joker above. */
const hands: Array<{ cards: Array<string>; moves: Array<Move> }> = [
  {
    cards: ["AD", "KD", "JC", "JD", "10C", "9S", "8S", "7S"],
    moves: [
      {
        play: false,
        cards: [2, 5, 6, 7],
        text: "It goes for better cards, though it already holds a Straight. That one would score 296, just four points short.",
      },
      {
        play: false,
        cards: [2, 5, 6, 7],
        text: "It keeps the three diamonds. A Flush would now score far more than the Straight it already holds.",
      },
      {
        play: true,
        cards: [2, 4, 5, 6, 7],
        text: "It plays the Straight at once, for 1,184 points.",
      },
      {
        play: true,
        cards: [0, 1, 2, 3],
        text: "It plays four cards for a mere 68 points, and Square Joker starts to grow.",
      },
      {
        play: true,
        cards: [2, 3],
        text: "It plays only the two jacks, for 660 points.",
      },
    ],
  },
  {
    cards: ["KS", "QS", "QC", "JS", "10D", "8D", "4D", "3S"],
    moves: [
      {
        play: false,
        cards: [2, 5, 6, 7],
        text: "It keeps king, queen, jack and ten. Two times out of three, that turns into a Straight.",
      },
      {
        play: false,
        cards: [2, 4, 5, 6],
        text: "It keeps the four spades instead. Six times out of ten, they turn into a Flush.",
      },
      {
        play: false,
        cards: [2, 5, 6, 7],
        text: "It keeps king, queen, jack and ten. A Straight would now be worth much more.",
      },
      {
        play: true,
        cards: [0, 1, 2, 3],
        text: "It plays four cards for a mere 68 points, and Square Joker starts to grow.",
      },
      {
        play: true,
        cards: [1, 2],
        text: "It plays only the two queens, for 660 points.",
      },
    ],
  },
  {
    cards: ["QS", "QD", "7S", "6S", "6H", "5S", "3C", "2H"],
    moves: [
      {
        play: false,
        cards: [1, 4, 6, 7],
        text: "It breaks up two pairs to keep the four spades. Six times out of ten, they turn into a Flush.",
      },
      {
        play: false,
        cards: [1, 4, 6, 7],
        text: "It keeps the four spades. A Flush would now be worth much more.",
      },
      {
        play: false,
        cards: [1, 4, 6, 7],
        text: "It keeps the four spades. With 7, 6 and 5 among them, a Straight is still possible too.",
      },
      {
        play: true,
        cards: [0, 1, 3, 4],
        text: "It plays both pairs, exactly four cards, for 112 points.",
      },
      {
        play: true,
        cards: [0, 1],
        text: "It plays only the two queens, for 660 points.",
      },
    ],
  },
];

export default function HandDemo() {
  const [hand, setHand] = useState(0);
  const [joker, setJoker] = useState(0);
  const [picked, setPicked] = useState<Array<number>>([]);
  /** What the visitor did, or "look" if they only asked. */
  const [asked, setAsked] = useState<"play" | "discard" | "look">();

  const { cards, moves } = hands[hand];
  const move = moves[joker];
  const same =
    asked === (move.play ? "play" : "discard") &&
    picked.length === move.cards.length &&
    move.cards.every((card) => picked.includes(card));

  const toggle = (card: number) => {
    setAsked(undefined);
    setPicked((all) =>
      all.includes(card)
        ? all.filter((other) => other !== card)
        : all.length < 5
          ? [...all, card]
          : all,
    );
  };

  const next = () => {
    setHand((hand + 1) % hands.length);
    setPicked([]);
    setAsked(undefined);
  };

  const button =
    "cursor-pointer bg-white/10 px-3 py-1.5 text-sm transition-colors hover:bg-white/20 disabled:cursor-default disabled:opacity-40 disabled:hover:bg-white/10";

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Choice
          label="Joker"
          options={jokers.map(({ name }) => name)}
          value={joker}
          onChange={setJoker}
        />
        <p className="mt-2 text-sm text-white/75">{jokers[joker].effect}</p>
      </div>
      <div
        role="group"
        aria-label="Your hand"
        className="grid grid-cols-4 gap-2 pt-3 sm:grid-cols-8"
      >
        {cards.map((card, i) => {
          const suit = suits[card.slice(-1)];
          const rank = card.slice(0, -1);
          const chosen = asked !== undefined && move.cards.includes(i);
          const up = asked ? chosen : picked.includes(i);
          return (
            <button
              key={card}
              type="button"
              aria-pressed={picked.includes(i)}
              aria-label={`${ranks[rank] ?? rank} of ${suit.name}`}
              onClick={() => toggle(i)}
              className={`text-ink focus-visible:outline-sakura-2 flex cursor-pointer flex-col items-center gap-1.5 bg-white pt-1 pb-3 outline-4 transition-[translate,outline-color] focus-visible:outline-solid ${chosen ? "outline-sakura-3 outline-solid" : "outline-transparent"} ${up ? "-translate-y-3" : "hover:-translate-y-1"}`}
            >
              <span
                className={`font-pixel text-4xl leading-none sm:text-5xl sm:leading-none ${"HD".includes(card.slice(-1)) ? "text-sakura-4" : ""}`}
              >
                {rank}
              </span>
              <PixelArt name={suit.art} className="h-6 sm:h-7" />
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-1">
        <button
          type="button"
          className={button}
          disabled={picked.length === 0}
          onClick={() => setAsked("play")}
        >
          Play
        </button>
        <button
          type="button"
          className={button}
          disabled={picked.length === 0}
          onClick={() => setAsked("discard")}
        >
          Discard
        </button>
        <button
          type="button"
          className={button}
          onClick={() => setAsked("look")}
        >
          Just show me
        </button>
        <button type="button" className={button} onClick={next}>
          Next hand
        </button>
      </div>
      <div
        aria-live="polite"
        className="min-h-32 border-2 border-white/10 bg-[#2b2137] p-4 sm:min-h-28"
      >
        {asked ? (
          <div key={`${hand} ${joker}`} className="fade-in">
            <p className="font-pixel text-sakura-2 text-2xl leading-none sm:text-3xl sm:leading-none">
              {same ? "Same as you: " : "The network "}
              {move.play ? "plays" : "discards"} {move.cards.length} cards
            </p>
            <p className="mt-2 leading-snug">{move.text}</p>
          </div>
        ) : (
          <p className="text-white/75">Your move.</p>
        )}
      </div>
    </div>
  );
}
