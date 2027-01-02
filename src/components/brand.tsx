import Image from "next/image";

export function Brand() {
  return (
    <header className="brand-row">
      <Image src="/icons/icon-192.png" alt="" width={44} height={44} priority />
      <div>
        <p className="brand">THR</p>
        <p className="subtitle">Teduh Harian Rutin, Seperikop Sehari</p>
      </div>
    </header>
  );
}
