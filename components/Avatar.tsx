import type { Character } from "@/data/scenario";

export default function Avatar({
  character,
  size = 48,
}: {
  character: Character;
  size?: number;
}) {
  const radius = size * 0.36;

  if (character.photo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={character.photo}
        alt={character.name}
        width={size}
        height={size}
        className="shrink-0 object-cover"
        style={{ width: size, height: size, borderRadius: radius }}
      />
    );
  }

  return (
    <div
      className="flex shrink-0 items-center justify-center overflow-hidden"
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background: character.color,
        fontSize: size * 0.55,
        lineHeight: 1,
      }}
    >
      {character.emoji}
    </div>
  );
}
