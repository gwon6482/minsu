import Link from "next/link";
import { notFound } from "next/navigation";
import Avatar from "@/components/Avatar";
import { roomMap, characterMap, type Message } from "@/data/scenario";

export function generateStaticParams() {
  return Object.keys(roomMap).map((roomId) => ({ roomId }));
}

export default async function ChatRoomPage({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { roomId } = await params;
  const room = roomMap[roomId];
  if (!room) notFound();

  return (
    <div className="flex h-full flex-col bg-[var(--chat-bg)]">
      {/* Header */}
      <header className="flex h-[52px] shrink-0 items-center gap-1 bg-[var(--chat-bg)] px-2">
        <Link
          href="/"
          aria-label="뒤로"
          className="flex h-9 w-9 items-center justify-center active:opacity-60"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 5l-7 7 7 7"
              stroke="#000"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
        <h1 className="truncate text-[17px] font-semibold text-black">
          {room.name}
          {room.isGroup && (
            <span className="ml-1 text-[15px] font-normal text-black/40">
              {room.participantIds.length + 1}
            </span>
          )}
        </h1>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-3 py-2">
        {room.messages.map((m, i) => {
          if (m.dateDivider) {
            return <DateDivider key={m.id} label={m.dateDivider} />;
          }
          const prev = findPrevMessage(room.messages, i);
          const firstOfRun = !prev || prev.senderId !== m.senderId;
          return (
            <MessageRow
              key={m.id}
              message={m}
              firstOfRun={firstOfRun}
              showName={room.isGroup}
            />
          );
        })}
      </div>
    </div>
  );
}

function findPrevMessage(messages: Message[], i: number): Message | null {
  for (let j = i - 1; j >= 0; j--) {
    if (!messages[j].dateDivider) return messages[j];
  }
  return null;
}

function DateDivider({ label }: { label: string }) {
  return (
    <div className="my-3 flex justify-center">
      <span className="rounded-full bg-black/15 px-3 py-1 text-[11px] text-white">
        {label}
      </span>
    </div>
  );
}

function MessageRow({
  message,
  firstOfRun,
  showName,
}: {
  message: Message;
  firstOfRun: boolean;
  showName: boolean;
}) {
  const isMe = message.senderId === "me";
  const sender = characterMap[message.senderId ?? "me"];

  if (isMe) {
    return (
      <div
        className={`flex items-end justify-end gap-1.5 pr-0.5 ${
          firstOfRun ? "mt-3.5" : "mt-1.5"
        }`}
      >
        <Meta time={message.time} />
        <Bubble message={message} mine />
      </div>
    );
  }

  return (
    <div className={`flex gap-2 pl-0.5 ${firstOfRun ? "mt-3.5" : "mt-1.5"}`}>
      <div className="w-10 shrink-0">
        {firstOfRun && <Avatar character={sender} size={40} />}
      </div>
      <div className="min-w-0">
        {firstOfRun && showName && (
          <p className="mb-1 text-[12px] text-black/70">{sender.name}</p>
        )}
        <div className="flex items-end gap-1.5">
          <Bubble message={message} />
          <Meta time={message.time} />
        </div>
      </div>
    </div>
  );
}

/** 메시지 시간 표시 (이미 읽은 대화라 안읽음 "1"은 표시하지 않음) */
function Meta({ time }: { time?: string }) {
  return (
    <span className="mb-0.5 shrink-0 self-end text-[10px] leading-none text-black/45">
      {time}
    </span>
  );
}

function Bubble({ message, mine }: { message: Message; mine?: boolean }) {
  if (message.image) {
    return (
      <div className="flex h-32 w-32 items-center justify-center rounded-lg bg-white text-5xl shadow-sm">
        {message.image}
      </div>
    );
  }
  return (
    <div
      className="max-w-[220px] whitespace-pre-wrap break-words rounded-lg px-3 py-2 text-[14px] leading-snug text-black shadow-sm"
      style={{ background: mine ? "var(--kakao-bubble)" : "#ffffff" }}
    >
      {message.text}
    </div>
  );
}
