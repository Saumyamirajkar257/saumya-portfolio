"use client";
export default function Print() {
  return <button onClick={() => window.print()}>Print summary</button>;
}
