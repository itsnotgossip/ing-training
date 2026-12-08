export function SiteFooter() {
  return (
    <footer className="site-container py-10 text-center text-sm text-muted print:hidden">
      It&apos;s Not Gossip · Registered Charity No. 1214504 · Questions?{" "}
      <a href="mailto:info@itsnotgossip.org" className="font-bold text-purple hover:text-purple-dark">
        info@itsnotgossip.org
      </a>{" "}
      ·{" "}
      <a href="https://www.itsnotgossip.org" className="font-bold text-purple hover:text-purple-dark">
        itsnotgossip.org
      </a>
    </footer>
  );
}
