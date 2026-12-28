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
        { value: "5.5 MB", label: "is all the two networks weigh" },
        { value: "134", label: "of 148 runs won, up to Black Stake" },
        { value: "77", label: "of 216 won on Gold Stake, the hardest, with Red Deck" },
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
          The runs counted here were played in the real game, not in my engine.
          They also helped me choose between versions of the networks, so the
          results are a little flattering.
        </p>
      </Notes>
      <Notes title="Winning on Gold Stake">
        <p>
          On the hardest difficulty the first network won 50 of 216 runs with
          the Red Deck. So Gold Stake got a network of its own, which started as
          a copy of the first and then practised nothing else. From the same 216
          starts it won 77. With the Black Deck, which has one hand less, it
          went from 21 to 33 of 240.
        </p>
        <p>
          What helped was letting it think about its hands while it practised,
          and learning in small steps.
        </p>
      </Notes>
      <Notes title="More training made it worse">
        <p>
          Longer isn&apos;t always better. A version of the first network that
          trained two and a half hours longer won more often in my engine. In
          the real game it won 118 of the same 148 runs, and the older one won
          134. Somewhere the two games still differ, so I kept the older one.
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
