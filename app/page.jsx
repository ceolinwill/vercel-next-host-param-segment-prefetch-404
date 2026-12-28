import Link from "next/link";

export default function Page() {
  return (
    <ul>
      <li>
        <Link href="/a/1">[host]</Link>
      </li>
      <li>
        <Link href="/b/1">[address]</Link>
      </li>
      <li>
        <Link href="/c/1">[wildcard]</Link>
      </li>
    </ul>
  );
}
