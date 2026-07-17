import Link from "next/link";
import Avatar from "@/components/Avatar";
import BottomNav from "@/components/BottomNav";
import { rooms, characterMap, type Room } from "@/data/scenario";

function lastLine(room: Room): { text: string; time: string } {
  for (let i = room.messages.length - 1; i >= 0; i--) {
    const m = room.messages[i];
    if (m.dateDivider) continue;
    return {
      text: m.image ? "사진" : m.text ?? "",
      time: m.time ?? "",
    };
  }
  return { text: "", time: "" };
}

export default function ChatListPage() {
  return (
    <>
      <header className="flex h-[52px] shrink-0 items-center px-4 text-[19px] font-bold">
        채팅
      </header>

      <ul className="flex-1 overflow-y-auto no-scrollbar bg-white">
        {rooms.map((room) => {
          const thumb = characterMap[room.participantIds[0]];
          const { text, time } = lastLine(room);
          const count = room.isGroup ? room.participantIds.length + 1 : 0;
          return (
            <li key={room.id}>
              <Link
                href={`/chat/${room.id}`}
                className="flex items-center gap-3 px-4 py-2.5 active:bg-black/5"
              >
                <Avatar character={thumb} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1">
                    <span className="truncate text-[15px] font-medium text-black">
                      {room.name}
                    </span>
                    {count > 0 && (
                      <span className="text-[13px] text-[#9aa7b0]">{count}</span>
                    )}
                  </div>
                  <p className="truncate text-[13px] text-[#8b8b8b]">{text}</p>
                </div>
                <span className="shrink-0 self-start pt-1 text-[11px] text-[#b8b8b8]">
                  {time}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <BottomNav />
    </>
  );
}
