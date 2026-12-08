// Site-wide settings: contact details, navigation, stats and FAQs.
// Edit the values here and they change everywhere on the site.

export const site = {
  name: "It's Not Gossip",
  url: "https://www.itsnotgossip.org",
  description:
    "A Cheshire & Merseyside charity helping hair and beauty professionals recognise the signs of domestic abuse and respond with compassion.",
  charityNumber: "1214504",
  phone: "07748 722 910",
  email: "info@itsnotgossip.org",
  // The Training Hub itself is a separate website. The page explaining it is
  // /training/ on this site; "Start free training" buttons go straight to
  // signing up, and the person icon in the header to logging in.
  trainingPage: "/training/",
  trainingUrl: "https://training.itsnotgossip.org/register",
  trainingLoginUrl: "https://training.itsnotgossip.org/login",
  donateUrl:
    "https://www.gofundme.com/f/its-not-gossip-support-salons-against-domestic-violence",
  social: {
    facebook: "https://www.facebook.com/itsnotgossip/",
    instagram: "https://www.instagram.com/its_not_gossip",
  },
  // Where the Quick exit button sends people. Pick a site that looks ordinary.
  quickExitUrl: "https://www.bbc.co.uk/weather",
  helpline: { name: "National Domestic Abuse Helpline", number: "0808 2000 247", tel: "08082000247" },
};

// The main menu. An item with children opens a small drop-down on desktop
// and a fold-out list on phones. icon is one of: myself, someone, salon,
// heart, wall, donate.
export type NavChild = { label: string; href: string; description: string; icon: string; external?: boolean };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const nav: NavItem[] = [
  { label: "Training", href: site.trainingPage },
  {
    label: "Get Support",
    href: "/get-support/",
    children: [
      { label: "I'm worried about myself", href: "/get-support/im-worried-about-myself/", description: "Support services and where to start", icon: "myself" },
      { label: "I'm worried about someone", href: "/get-support/worried-about-someone/", description: "How to help a friend or family member", icon: "someone" },
      { label: "I work in a salon", href: "/get-support/salon-professionals/", description: "What to do if a client opens up", icon: "salon" },
    ],
  },
  {
    label: "Get Involved",
    href: "/get-involved/",
    children: [
      { label: "Ways to get involved", href: "/get-involved/", description: "Surveys, focus groups and fundraising", icon: "heart" },
      { label: "Wall of Solidarity", href: "/wall-of-solidarity/", description: "Salons and supporters standing with us", icon: "wall" },
      { label: "Donate", href: site.donateUrl, description: "Help us train more salons", icon: "donate", external: true },
    ],
  },
  { label: "About Us", href: "/about/" },
  { label: "News", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
];

export const stats = [
  { value: "10.4m", label: "adults experience domestic abuse each year" },
  { value: "1.8", label: "women a week are killed by a current or former partner" },
  { value: "25%", label: "of 13 to 18 year olds report physical abuse in their relationship" },
  { value: "93%", label: "of salon staff would like domestic abuse awareness training" },
];

// Answers may contain simple Markdown links: [text](url)
export const faqs = [
  {
    q: "Who is the training for?",
    a: "Everyone in the hair and beauty industry: hairdressers, barbers, beauty therapists, nail technicians and anyone in a salon who builds trusting relationships with clients.",
  },
  {
    q: "Will it teach me how to intervene?",
    a: "No. It focuses on recognising the signs, listening with empathy and knowing how to signpost clients to specialist support when it's safe to do so.",
  },
  {
    q: "How long does it take?",
    a: "Around 20 minutes. Your progress saves to your account, so you can stop and pick up again on any device. You get a certificate for yourself and one for your salon.",
  },
  {
    q: "How can I bring It's Not Gossip to my salon?",
    a: "Our free online training is live now: [start your free training here](https://training.itsnotgossip.org/register). If you'd like face-to-face training for your salon, please [get in touch](/contact/).",
  },
  {
    q: "Does It's Not Gossip offer crisis support?",
    a: "No, we're an awareness and training charity. If you need help, call the National Domestic Abuse Helpline free on 0808 2000 247, or 999 in an emergency.",
  },
];

export const goals = [
  {
    title: "Develop practical training and resources",
    text: "Create and refine accessible, evidence-based training that equips salon professionals with the knowledge and confidence to recognise the signs of domestic abuse and respond safely.",
  },
  {
    title: "Build trusted partnerships",
    text: "Work alongside domestic abuse services, educators and the hair and beauty industry to share expertise and strengthen coordinated support for those affected.",
  },
  {
    title: "Raise awareness and encourage understanding",
    text: "Use education, campaigning and open conversation to increase awareness of domestic abuse and reduce stigma, helping more people feel safe seeking help.",
  },
  {
    title: "Grow our research and future impact",
    text: "Through our professional research expertise, we aim to better understand how awareness and early conversations can prevent harm. The insights we gather today will guide how we grow and where we can create the most change.",
  },
];

