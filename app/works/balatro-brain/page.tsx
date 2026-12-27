import type { Metadata } from "next";
import Article, { Figure, Notes } from "../_components/article";
import HandDemo from "./hand";

export const metadata: Metadata = {
  title: "Balatro brain | Ruslan Veselov",
  description:
    "A tiny neural network that taught itself to play Balatro, and a mod that shows its best move in the game.",
};

export default function BalatroBrain() {
  return (
    <Article
      title="Balatro brain"
      lede="Balatro is a card game where you score poker hands and collect jokers that bend the rules. This is a tiny neural network that taught itself the game over millions of runs. A small mod shows its best move while you play."
      made="C++, Python and Lua. 2026."
      links={[
        {
          label: "Model and code on Hugging Face",
          href: "https://huggingface.co/rakkateichou/balatro-brain",
        },
        { label: "Balatro", href: "https://www.playbalatro.com" },
      ]}
      stats={[
        { value: "1 MB", label: "is all the network weighs" },
        { value: "134", label: "of 148 runs won, up to Black Stake" },
        { value: "0", label: "of 24 won with Black Deck on Gold Stake" },
      ]}
    >
      <Figure
        title="What would you do?"
        note="It's the first blind and you need 300 points, with four hands and four discards left. Pick up to five cards and play or discard them, then see what the network does. Change the joker and it may change its mind."
      >
        <HandDemo />
      </Figure>
      <Notes title="How it works">
        <p>
          I rebuilt the rules of the game as a small, fast engine, and the
          network played millions of runs in it. All it learned to answer is one
          question: how much further will this run get?
        </p>
        <p>
          Before each move, it plays the most promising ones out many times with
          freshly shuffled decks and keeps the one that does best. It never
          peeks at the order of the deck, and it doesn&apos;t need a graphics
          card.
        </p>
        <p>
          The 148 runs were played in the real game, not in my engine. They also
          helped me choose between two versions of the network, so the result is
          a little flattering.
        </p>
      </Notes>
      <Notes title="More training made it worse">
        <p>
          A version that trained two and a half hours longer won more often in
          my engine. In the real game it won 118 of the same 148 runs, and the
          older one won 134. Somewhere the two games still differ, so I kept the
          older one.
        </p>
      </Notes>
      <Notes title="Try it">
        <p>
          It works with your own copy of Balatro on Windows, and the steps are
          on Hugging Face. This is an unofficial fan project. It isn&apos;t
          connected to the makers of the game and contains nothing from it.
        </p>
      </Notes>
    </Article>
  );
}
