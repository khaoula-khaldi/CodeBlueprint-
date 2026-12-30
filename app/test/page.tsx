import Link from "next/link";

export default function TestPage() {
  return (
    <>
      <h1>Go to Khaoula</h1>

      <Link href="/test/Singleton">Singleton</Link>
      <p></p>

      <Link href="/test/Adapter">Adapter</Link>
      <p></p>

      <Link href="/test/FactoryMethod">Factory Method</Link>
    </>
  );
}