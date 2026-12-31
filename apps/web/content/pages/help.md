---
# The page people reach by scanning a salon sticker: itsnotgossip.org/help/,
# and /help/<area>/ for each area in local_areas (such as /help/wirral/),
# which is the same page with that area already chosen. It is not in the menu and is
# hidden from search engines.
#
# tab_title is what shows in the browser tab and history, kept neutral in
# case someone checks the phone.
#
# People choose where they are from a dropdown. local_areas: the ids of the
# locations below that have their own sticker page. A link can also choose
# without one: /help/?area=liverpool.
# locations: the dropdown choices, in order. nation decides which helpline
# shows. area (an id from support-services.md) adds that area's local
# services; leave it out where we don't list any yet.
# nations: the main helpline for each (an id from support-services.md), and
# optionally its online chat and a directory of local services.
eyebrow: "You're in the right place"
title: "Get help with domestic abuse"
tab_title: "It's Not Gossip"
local_areas: ["wirral"]
locations:
  - id: wirral
    name: "Wirral"
    nation: england
    area: wirral
  - id: liverpool
    name: "Liverpool and Merseyside"
    nation: england
    area: liverpool
  - id: cheshire-west
    name: "Chester and Cheshire West"
    nation: england
    area: cheshire-west
  - id: england
    name: "England"
    label: "Somewhere else in England"
    nation: england
  - id: wales
    name: "Wales"
    nation: wales
  - id: scotland
    name: "Scotland"
    nation: scotland
  - id: northern-ireland
    name: "Northern Ireland"
    nation: northern-ireland
nations:
  - id: england
    name: "England"
    helpline: national-domestic-abuse-helpline
    chat:
      url: "https://www.nationaldahelpline.org.uk/chat-to-us-online/"
      name: "Refuge"
      detail: "Mon to Fri 10am–10pm, weekends 10am–6pm"
    directory:
      url: "https://www.womensaid.org.uk/domestic-abuse-directory/"
      detail: "Search the Women’s Aid directory"
  - id: wales
    name: "Wales"
    helpline: live-fear-free
  - id: scotland
    name: "Scotland"
    helpline: scotland-domestic-abuse-helpline
  - id: northern-ireland
    name: "Northern Ireland"
    helpline: northern-ireland-dsa-helpline
emergency: "**In immediate danger? [Call 999](tel:999).** If you’re calling from a mobile and can’t speak, press 55 when prompted to be put through to the police."
safety: "If you think someone checks your phone or browser history, use a device they can’t access if you can."
someone_else: "Worried about someone else? [Find out how to help them](/get-support/worried-about-someone/)."
---
If you’re worried about how a partner, ex-partner or family member treats you, you can speak to a specialist. You can ask for advice even if you’re unsure whether what’s happening is abuse.
