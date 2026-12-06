export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-4 px-6">
      <h1 className="text-3xl font-bold text-[#7e639c]">It&apos;s Not Gossip</h1>
      <p>The new website is being built here.</p>
      <p>
        <a className="text-[#d479b2] underline" href="https://www.itsnotgossip.org">
          Visit the current website
        </a>{" "}
        or{" "}
        <a className="text-[#d479b2] underline" href="https://training.itsnotgossip.org">
          go to the training
        </a>
        .
      </p>
    </main>
  );
}
