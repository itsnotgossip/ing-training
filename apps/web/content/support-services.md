---
# Support services listed on the Get Support guides.
#
# Each service needs a name, an area and a description. Everything else is
# optional: url (its website), website (the address to show), phones (each
# with a number and an optional label), email, hours, tags (short labels
# such as "24/7" or "Women only") and note (a caution shown in small print).
#
# areas sets the order and wording of the area filter on "I'm worried about
# myself". A service's area must be one of the ids below.

areas:
  - id: national
    name: "National and specialist support"
  - id: wirral
    name: "Wirral"
  - id: liverpool
    name: "Liverpool & Merseyside"
  - id: cheshire-west
    name: "Cheshire West"

services:
  # National
  - id: national-domestic-abuse-helpline
    name: "National Domestic Abuse Helpline"
    area: national
    url: "https://www.nationaldahelpline.org.uk/"
    website: "nationaldahelpline.org.uk"
    phones:
      - number: "0808 2000 247"
    hours: "Free, 24 hours a day, 7 days a week"
    tags: ["England", "24/7", "Free", "Live chat"]
    description: "Run by Refuge. Confidential support for anyone in England experiencing domestic abuse. Live chat is also available Monday to Friday 10am–10pm and weekends 10am–6pm."

  - id: live-fear-free
    name: "Live Fear Free"
    area: national
    url: "https://www.gov.wales/live-fear-free"
    website: "gov.wales/live-fear-free"
    phones:
      - number: "0808 80 10 800"
      - number: "07860 077333"
        label: "Text"
        text: true
    hours: "Free, 24 hours a day, 7 days a week"
    tags: ["Wales", "24/7", "Free", "Live chat"]
    description: "The helpline for anyone in Wales experiencing domestic abuse or sexual violence. You can call, text, email or chat online, in Welsh or English."

  - id: scotland-domestic-abuse-helpline
    name: "Scotland’s Domestic Abuse and Forced Marriage Helpline"
    area: national
    url: "https://sdafmh.org.uk/"
    website: "sdafmh.org.uk"
    phones:
      - number: "0800 027 1234"
      - number: "07401 288595"
        label: "Text or WhatsApp"
        text: true
    hours: "24 hours a day, 7 days a week"
    tags: ["Scotland", "24/7", "Live chat"]
    description: "Confidential support for anyone in Scotland affected by domestic abuse or forced marriage. You can call, text, email or chat online."

  - id: northern-ireland-dsa-helpline
    name: "Domestic and Sexual Abuse Helpline"
    area: national
    url: "https://www.dsahelpline.org/"
    website: "dsahelpline.org"
    phones:
      - number: "0808 802 1414"
    email: "help@dsahelpline.org"
    hours: "Free, 24 hours a day, 7 days a week"
    tags: ["Northern Ireland", "24/7", "Free"]
    description: "Free, confidential support for anyone in Northern Ireland aged 18 or over affected by domestic or sexual abuse."

  - id: womens-aid
    name: "Women’s Aid"
    area: national
    url: "https://www.womensaid.org.uk/domestic-abuse-directory/"
    website: "womensaid.org.uk"
    tags: ["Live chat", "Online support"]
    description: "Online support, live chat, a local service finder and information about all forms of abuse. A brilliant first port of call if you’re not sure where to start."

  - id: mens-advice-line
    name: "Men’s Advice Line"
    area: national
    url: "https://mensadviceline.org.uk/"
    website: "mensadviceline.org.uk"
    phones:
      - number: "0808 801 0327"
    hours: "Monday to Friday, 9am–5pm"
    tags: ["For men", "Free"]
    description: "Free, confidential helpline for men experiencing domestic abuse in any kind of relationship. Calls will not appear on an itemised phone bill."

  - id: galop
    name: "Galop"
    area: national
    url: "https://www.galop.org.uk/"
    website: "galop.org.uk"
    phones:
      - number: "0800 999 5428"
        label: "LGBT+ Domestic Abuse Helpline"
    tags: ["LGBT+"]
    description: "Specialist support for LGBT+ people experiencing domestic abuse, sexual violence or hate crime."

  - id: karma-nirvana
    name: "Karma Nirvana"
    area: national
    url: "https://karmanirvana.org.uk/"
    website: "karmanirvana.org.uk"
    phones:
      - number: "0800 5999 247"
    hours: "Monday to Friday, 9am–5pm"
    tags: ["Honour-based abuse", "Forced marriage"]
    description: "Support for victims of forced marriage and honour-based abuse across the UK."

  # Wirral
  - id: wirral-24hr-helpline
    name: "Wirral 24hr Helpline"
    area: wirral
    phones:
      - number: "0151 643 9766"
    hours: "Free, any time, day or night"
    tags: ["24/7", "Free"]
    description: "Run by Wirral Women and Children’s Aid. Always available, day or night."

  - id: lighthouse-centre
    name: "The Lighthouse Centre"
    area: wirral
    url: "https://lighthousecentrewirral.co.uk/"
    website: "lighthousecentrewirral.co.uk"
    phones:
      - number: "0151 644 4839"
    hours: "Drop-in Monday to Thursday, 9:30am–3pm"
    tags: ["Women & children", "Drop-in"]
    description: "Person-centred support for women and children experiencing domestic abuse. Emotional support, safety planning and independent advocacy."

  - id: wirral-domestic-abuse-hub
    name: "Wirral Domestic Abuse Hub"
    area: wirral
    url: "https://itsneverokwirral.org/"
    website: "itsneverokwirral.org"
    description: "A single point of contact for victim/survivors, children and those who cause harm. They can connect you with the right service for your situation."

  - id: tomorrows-women-wirral
    name: "Tomorrow’s Women Wirral"
    area: wirral
    url: "https://www.tomorrowswomen.org.uk/"
    website: "tomorrowswomen.org.uk"
    phones:
      - number: "0151 647 7907"
    tags: ["Women only", "Stalking support"]
    description: "A women-only safe space offering free support, courses and activities, including specialist stalking and harassment support. Tomorrow’s Young Women supports those aged 14–17."

  - id: wirral-womens-childrens-aid
    name: "Wirral Women and Children’s Aid"
    area: wirral
    url: "http://wwaca.org"
    website: "wwaca.org"
    phones:
      - number: "0151 643 9766"
    hours: "Day and night"
    tags: ["Refuge", "Women & children"]
    description: "Safe refuge accommodation, outreach support, trauma therapy and practical advice."

  - id: paul-lavelle-foundation
    name: "Paul Lavelle Foundation"
    area: wirral
    url: "http://paullavellefoundation.co.uk"
    website: "paullavellefoundation.co.uk"
    phones:
      - number: "0151 651 3777"
    tags: ["For men"]
    description: "Therapeutic support for men experiencing domestic abuse. One-to-one appointments with therapeutic advisors, plus legal support."
    note: "This support line is not a crisis line. In an emergency, always call 999."

  # Liverpool & Merseyside
  - id: ldas
    name: "Liverpool Domestic Abuse Service (LDAS)"
    area: liverpool
    url: "https://liverpooldomesticabuseservice.org.uk/"
    website: "liverpooldomesticabuseservice.org.uk"
    phones:
      - number: "0151 263 7474"
      - number: "0800 084 2744"
        label: "Freephone"
      - number: "0756 201 3316"
        label: "Text, for people who are hard of hearing"
        text: true
    hours: "Monday to Thursday 9am–5pm, Friday 9am–3pm"
    tags: ["Women only"]
    description: "A woman-led, women-only charity supporting women and girls in Liverpool since 2006."

  - id: mdvs
    name: "Merseyside Domestic Violence Service (MDVS)"
    area: liverpool
    url: "http://mdvs.org"
    website: "mdvs.org"
    phones:
      - number: "0151 709 8770"
    tags: ["Women & families"]
    description: "Supports women, girls and families affected by domestic violence and abuse across Merseyside, with advice, support and educational programmes."

  - id: sldas
    name: "South Liverpool Domestic Abuse Services (SLDAS)"
    area: liverpool
    url: "http://sldas.org.uk"
    website: "sldas.org.uk"
    phones:
      - number: "0151 494 1777"
      - number: "0800 083 7114"
        label: "Freephone"
    tags: ["Women", "Free"]
    description: "Free, accessible support for women who have experienced domestic abuse in Liverpool. Face-to-face and telephone support, therapeutic programmes and the Freedom Programme."

  - id: the-first-step
    name: "The First Step"
    area: liverpool
    url: "https://thefirststep.org.uk/"
    website: "thefirststep.org.uk"
    phones:
      - number: "0151 548 3333"
    description: "Emotional and practical support for those affected by domestic abuse across Merseyside."

  # Cheshire West
  - id: tomorrows-women-chester
    name: "Tomorrow’s Women Chester"
    area: cheshire-west
    url: "https://www.tomorrowswomen.org.uk/tomorrows-women-chester"
    website: "tomorrowswomen.org.uk"
    phones:
      - number: "01244 906 494"
    tags: ["Women only", "Stalking support"]
    description: "A women-only safe space offering free support, courses and activities, including specialist stalking and harassment support. Tomorrow’s Young Women supports those aged 14–17."

  - id: daips
    name: "Domestic Abuse Intervention and Prevention Service (DAIPS)"
    area: cheshire-west
    url: "https://www.cheshirewestandchester.gov.uk/residents/crime-prevention/domestic-abuse/domestic-abuse-intervention-and-prevention-service"
    website: "cheshirewestandchester.gov.uk"
    phones:
      - number: "0300 123 7047"
        label: "Option 2"
    hours: "Office hours"
    tags: ["Ages 16+", "Safety planning"]
    description: "Cheshire West and Chester Council’s confidential specialist service for anyone aged 16 and over experiencing domestic abuse. Independent domestic violence advocates will assess your situation and make a safety plan with you."

  - id: cwa
    name: "Cheshire Without Abuse (CWA)"
    area: cheshire-west
    url: "http://mycwa.org.uk"
    website: "mycwa.org.uk"
    phones:
      - number: "03333 449505"
    tags: ["Refuge", "Crisis support"]
    description: "A helpline and specialist service for those affected by domestic abuse across Cheshire, with refuge accommodation, crisis support and recovery programmes."

  - id: whag
    name: "Women’s Housing Action Group (WHAG)"
    area: cheshire-west
    url: "https://whag.info/"
    website: "whag.info"
    email: "chesterreferrals@whag.info"
    tags: ["Refuge", "Women & children"]
    description: "Safe refuge accommodation and community support for women and children in Cheshire West. Referrals are made through DAIPS."

  - id: cheshire-west-out-of-hours
    name: "Emergency Out of Hours, Cheshire West"
    area: cheshire-west
    phones:
      - number: "01244 977277"
    hours: "Outside office hours and on bank holidays"
    tags: ["Out of hours"]
    description: "For urgent concerns outside office hours or on bank holidays in the Cheshire West area."
---
