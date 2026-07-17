import Avatar from "@/components/Avatar";
import BottomNav from "@/components/BottomNav";
import { me, characters } from "@/data/scenario";

export default function FriendsPage() {
  return (
    <>
      <header className="flex h-[52px] shrink-0 items-center px-4 text-[19px] font-bold">
        친구
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar bg-white">
        {/* 내 프로필 */}
        <div className="flex items-center gap-3 px-4 py-3">
          <Avatar character={me} size={56} />
          <div className="min-w-0">
            <p className="text-[16px] font-semibold text-black">{me.name}</p>
            {me.statusMessage && (
              <p className="truncate text-[13px] text-[#8b8b8b]">
                {me.statusMessage}
              </p>
            )}
          </div>
        </div>

        <div className="h-px bg-black/5" />

        <p className="px-4 py-2 text-[12px] text-[#b0b0b0]">
          친구 {characters.length}
        </p>

        <ul>
          {characters.map((c) => (
            <li
              key={c.id}
              className="flex items-center gap-3 px-4 py-2 active:bg-black/5"
            >
              <Avatar character={c} />
              <div className="min-w-0">
                <p className="truncate text-[15px] font-medium text-black">
                  {c.name}
                </p>
                {c.statusMessage && (
                  <p className="truncate text-[13px] text-[#8b8b8b]">
                    {c.statusMessage}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <BottomNav />
    </>
  );
}
