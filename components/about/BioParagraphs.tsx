import type { BioChunk } from "@/lib/site";

function renderChunks(chunks: readonly BioChunk[]) {
  return chunks.map((chunk, i) =>
    typeof chunk === "string" ? (
      <span key={i}>{chunk}</span>
    ) : (
      <strong key={i} className="font-semibold text-neutral-950">
        {chunk.bold}
      </strong>
    ),
  );
}

type BioParagraphsProps = {
  paragraphs: readonly (readonly BioChunk[])[];
};

export function BioParagraphs({ paragraphs }: BioParagraphsProps) {
  return (
    <div className="mt-8 max-w-prose space-y-6 text-base leading-relaxed text-neutral-600 md:text-[17px] md:leading-[1.75]">
      {paragraphs.map((chunks, pi) => (
        <p key={pi}>{renderChunks(chunks)}</p>
      ))}
    </div>
  );
}
