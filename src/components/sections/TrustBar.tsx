import { Marquee } from "../primitives/Marquee";

const STACK = [
  "OpenAI",
  "Anthropic",
  "Pinecone",
  "Weaviate",
  "n8n",
  "LangChain",
  "Redis",
  "pgvector",
  "Bedrock",
  "Cohere",
  "Qdrant",
  "Mistral",
];

export function TrustBar() {
  return (
    <section className="relative mt-24 sm:mt-28">
      <div className="container-x">
        <p className="mb-7 text-center label-mono">
          Plugs into the stack you already run
        </p>
      </div>
      <Marquee>
        {STACK.map((name) => (
          <div
            key={name}
            className="mx-5 flex shrink-0 items-center gap-3 sm:mx-8"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-lime/60" />
            <span className="font-display text-2xl font-medium text-bone-300/70 transition-colors hover:text-bone-100 sm:text-3xl">
              {name}
            </span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
