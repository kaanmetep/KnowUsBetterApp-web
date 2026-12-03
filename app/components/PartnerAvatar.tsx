/* The partner's avatar as the app draws it (PlayerAvatar.tsx): square art at
   1.3× the circle, centred and nudged up 2%, on the boy avatar's tint. */
export default function PartnerAvatar({ className = "" }: { className?: string }) {
  return (
    <span className={`relative block aspect-square shrink-0 overflow-hidden rounded-full bg-white p-[2px] ${className}`}>
      <span className="relative block h-full w-full overflow-hidden rounded-full bg-[#F6E3E7]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/avatars/boy_avatar_1.webp"
          alt=""
          className="absolute max-w-none"
          style={{ left: "-15%", top: "-2%", width: "130%", height: "130%" }}
        />
      </span>
    </span>
  );
}
