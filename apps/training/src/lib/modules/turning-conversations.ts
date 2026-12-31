import type { TrainingModule } from "./types";

// The steps must stay in this order, and none can be added or removed
// without warning: each learner's saved progress is stored by step position.
// Changing the words inside a step is safe.
export const turningConversations: TrainingModule = {
  slug: "turning-conversations-into-lifelines",
  title: "Recognising domestic abuse and responding with compassion",
  description:
    "Learn to recognise the signs of domestic abuse, understand how clients disclose, and respond with compassion. Designed for salon and beauty professionals.",
  minutes: 20,
  surveyQuestions: [
    {
      id: "knowledge",
      label: "How would you rate your knowledge of domestic abuse?",
    },
    {
      id: "spotting",
      label:
        "How confident are you that you would spot the signs of domestic abuse?",
    },
    {
      id: "responding",
      label:
        "How confident would you feel responding if a client opened up to you?",
    },
  ],
  steps: [
    {
      type: "hero",
      navTitle: "Welcome",
      kicker: "Salon Training",
      title: "Recognising domestic abuse and responding with compassion",
      subtitle: "Turning everyday salon conversations into lifelines",
      blocks: [
        {
          kind: "card",
          body: "This training takes around **20 minutes**. Your progress is saved to your account, so you can stop and pick up where you left off, on any device.",
        },
        {
          kind: "card",
          body: "A gentle warning before we begin. This training talks openly about domestic abuse, including emotional, financial, physical and sexual abuse, forced marriage, and people being drugged by a partner. For some of us this is personal. It may be your own story, or the story of someone you love.\n\nYou are welcome here. You can **pause at any time** and your place is saved. If it becomes too much, stop, or use the **Quick exit** button in the bottom corner to leave straight away.",
        },
        {
          kind: "note",
          body: "**About the Quick exit button:** it sits in the bottom right of every page. Clicking it takes you straight to an ordinary website, for anyone who needs to close this page quickly.",
        },
        {
          kind: "note",
          body: "**If this brings things up for you, you don't have to deal with it alone.** The National Domestic Abuse Helpline is free, confidential and open 24/7 on **0808 2000 247**. There are more numbers near the end.",
        },
        {
          kind: "note",
          body: "**Who this is for:** this training talks about women, because domestic abuse happens to women most often. It happens to men too, and in LGBTQ+ relationships, and they deserve the same care. There are numbers for everyone near the end.",
        },
      ],
    },
    {
      type: "survey",
      navTitle: "Quick questions",
      phase: "pre",
      kicker: "Before we start",
      title: "A Quick Question for You",
      intro:
        "Before we start, please rate yourself on the questions below. There are no right or wrong answers. You'll answer the same questions at the end, which helps us measure the impact of this training.",
    },
    {
      type: "content",
      navTitle: "The scale of it",
      kicker: "The scale of the problem",
      title: "This Is Bigger Than You Think",
      blocks: [
        {
          kind: "lead",
          body: "Before we go any further, take a moment to think about how common this is.",
        },
        {
          kind: "stats",
          items: [
            {
              n: "1 in 4",
              d: "adults have experienced domestic abuse since the age of 16",
            },
            {
              n: "2.8m",
              d: "women experienced domestic abuse in the last year",
            },
            {
              n: "75",
              d: "women were killed by a partner, ex-partner or family member in a single year",
            },
          ],
          source:
            "England and Wales. Sources: ONS, Domestic abuse in England and Wales overview, November 2026 (year ending March 2026); ONS, Homicide in England and Wales (year ending March 2025).",
        },
        {
          kind: "note",
          body: "Now think of your appointment book this week. The regulars you know by name. **This is almost certainly already in your salon.** You just may not know who.",
        },
      ],
    },
    {
      type: "content",
      navTitle: "Why you? Why now?",
      kicker: "Why you? Why now?",
      title: "You Already Do This.",
      blocks: [
        {
          kind: "tiles",
          items: [
            {
              body: "People tell you things they don't tell anyone else: not their partner, their GP or their family.",
            },
            {
              body: "You see your clients regularly, in a relaxed, private space. You notice when something changes.",
            },
            {
              body: "You already listen without judging. We're here to help you know what to do next.",
            },
          ],
        },
        {
          kind: "note",
          body: "This isn't about replacing professionals. **It's about being a bridge to them.**",
        },
      ],
    },
    {
      type: "content",
      navTitle: "What is domestic abuse?",
      kicker: "Section 01 · What is domestic abuse?",
      title: "More Than You Might Think",
      blocks: [
        {
          kind: "card",
          variant: "purple",
          body: "Domestic abuse is when a **partner, ex-partner or family member** hurts, frightens or controls someone. It is usually a **pattern** that builds over time. It is **never the fault** of the person it is happening to, and much of it is **against the law**.",
        },
        {
          kind: "card",
          align: "center",
          body: "*A common myth is that it's only abuse if it's physical.*\n*In fact, many people experience domestic abuse without ever being hit.*",
        },
      ],
    },
    {
      type: "content",
      navTitle: "The different forms",
      kicker: "Section 01 · What is domestic abuse?",
      title: "The Different Forms",
      blocks: [
        {
          kind: "lead",
          body: "Most people experience several of these at once, and none is less serious than another. You don't need to work out which one it is. Tap each to find out more.",
        },
        {
          kind: "tiles",
          items: [
            {
              title: "Emotional abuse & gaslighting",
              body: "Constant put-downs, or being made to doubt your own mind.",
              more: "Being criticised until you stop trusting yourself. Being told you're too sensitive, crazy, or remembering things wrong. It leaves no bruises, so it's easy to miss. In the chair you might hear “I'm probably overreacting” or “he says I'm mad.”",
            },
            {
              title: "Coercive control",
              body: "Slowly taking control of someone's everyday life.",
              more: "Rules that build up one at a time, until her world has shrunk to what he allows. Checking where she's been. Deciding who she sees. Friends slowly falling away. It has been a crime since 2015. You might hear “he doesn't like me coming here” or “I'm not really allowed.”",
            },
            {
              title: "Physical abuse",
              body: "Any physical harm, or the threat of it.",
              more: "Hitting, pushing, or the threat of it. It often starts after other kinds of abuse. Injuries may be hidden or explained away. Watch for explanations that don't fit, flinching, or long sleeves in summer. **Strangulation** (squeezing the neck) is a serious warning sign, and a crime in itself. You never need to be certain.",
            },
            {
              title: "Tech abuse",
              body: "Being watched, tracked or harassed through phones and devices.",
              more: "Messages that must be answered straight away. Her location tracked “for safety”. Passwords demanded, her phone checked, private photos used as threats. If her phone lights up again and again while she's with you, and you see her face change, that may be tech abuse happening in front of you.",
            },
            {
              title: "Economic abuse",
              body: "Control over money, work and the things you need to live.",
              more: "An allowance she has to account for. Debts run up in her name. Being stopped from working, or having no bank card of her own. Without money, leaving can feel impossible. You might hear “I'd have to ask him” about something small.",
            },
            {
              title: "Sexual abuse",
              body: "Any sexual act without consent, including in a relationship or marriage.",
              more: "Being together or married does not mean consent. **Nobody can consent on someone else's behalf**: not a husband, a partner or anyone else. And someone who is asleep, unconscious, drugged or very drunk cannot consent. You will rarely hear about this directly, and you don't need to. The same calm, believing response is right.",
            },
            {
              title: "Drugging (chemical control)",
              body: "Being secretly given drugs or medication by a partner.",
              more: "Some abusers secretly drug a partner to control or sexually abuse her. Gisèle Pelicot, whose husband drugged her for years, had memory gaps, lost whole days and her hair fell out. She feared she was seriously ill. You might hear about blackouts, waking up feeling drugged, or losing time, alongside a controlling partner. Hair loss has many causes, so you're not diagnosing anything. Just listen, and know where to point her.",
            },
            {
              title: "Forced marriage & honour-based abuse",
              body: "Being forced to marry, or punished for “bringing shame” on the family.",
              more: "This can involve parents, brothers, sisters and the wider family, not just a partner. It can mean threats, being watched, being taken abroad and, at its worst, murder. Bridal hair, make-up and henna appointments can be a moment to notice someone who seems frightened, or not in control of her own wedding. Never contact the family. Karma Nirvana can help on **0800 5999 247**.",
            },
          ],
        },
        {
          kind: "note",
          body: "You don't have to memorise these. You just have to be someone people feel safe telling. That is the whole job.",
        },
      ],
    },
    {
      type: "quiz",
      navTitle: "Knowledge check",
      kicker: "Knowledge check · Section 01",
      title: "Quick Check",
      questions: [
        {
          q: "True or false: it's only domestic abuse if it's physical.",
          opts: ["True", "False"],
          a: 1,
          fb: "False, that's a common myth. Many people experience domestic abuse without ever being hit: emotional, coercive, economic, tech and sexual abuse are all domestic abuse.",
        },
        {
          q: "Which of these is a form of domestic abuse?",
          opts: [
            "Running up debts in someone's name",
            "Using GPS to track someone",
            "Making someone doubt their own memory",
            "All of these",
          ],
          a: 3,
          fb: "All of these. Economic abuse, tech abuse and gaslighting are all forms of domestic abuse, and coercive control has been a crime since 2015.",
        },
        {
          q: "Domestic abuse is best described as…",
          opts: [
            "A one-off argument that gets out of hand",
            "A pattern of behaviour used to control or gain power over a partner, ex-partner or family member",
            "Something that only happens in certain communities",
          ],
          a: 1,
          fb: "Exactly. It's a pattern of controlling behaviour, and it is never the fault of the person it's happening to.",
        },
      ],
    },
    {
      type: "content",
      navTitle: "Let's clear things up",
      kicker: "Myths and stigma",
      title: "Let's Clear a Few Things Up",
      blocks: [
        {
          kind: "lead",
          body: "We've all picked up these ideas without meaning to. None of them is true, and every one of them keeps women silent. Tap each to find out why.",
        },
        {
          kind: "tiles",
          items: [
            {
              title: "“Why doesn't she just leave?”",
              body: "The most common question, and the one that misses the most.",
              more: "Because leaving is the most dangerous time: the risk of serious harm rises when an abuser feels he's losing control. Because he may control the money, the home or the car. Because of the children, the pets, or having nowhere to go. And because she may still love him and hope he'll change. Leaving is rarely one decision. It's many, often over years.",
            },
            {
              title: "“If there are no bruises, it isn't really abuse.”",
              body: "Some of the deepest harm never shows on the skin.",
              more: "Coercive control, emotional abuse and financial abuse can be harder to escape than physical violence. Survivors often say the mind games hurt the longest. You don't need to see an injury to take someone seriously.",
            },
            {
              title: "“But he's such a lovely bloke.”",
              body: "The charm is often part of how it works.",
              more: "Abusers are often warm, funny and well liked in public. That's exactly why she may fear no one will believe her, and why she may doubt herself. What happens behind closed doors is what counts.",
            },
            {
              title: "“It's not really my business.”",
              body: "Abuse depends on silence.",
              more: "Abuse survives on secrecy. A kind word from someone outside the relationship can be the moment a woman first realises that what's happening isn't normal, and isn't her fault. You're not interfering. You may be the one safe person who noticed.",
            },
            {
              title: "“It only happens to certain kinds of women.”",
              body: "There is no type. It happens everywhere.",
              more: "Domestic abuse happens across every age, background, job and postcode. It happens to confident, successful women you'd never guess. Thinking it only happens to “other” women stops many from seeing it in themselves, or in the friend in the next chair.",
            },
            {
              title: "“She must do something to provoke it.”",
              body: "Nothing anyone does makes them deserve abuse.",
              more: "Abuse is a choice the abuser makes, every time. Notice that he can control himself perfectly well at work and in public. It isn't a temper he can't help. It's never her fault.",
            },
          ],
        },
        {
          kind: "note",
          body: "Every one of these you let go of makes you a safer person to talk to.",
        },
      ],
    },
    {
      type: "content",
      navTitle: "The most dangerous time",
      kicker: "Please remember this one",
      title: "Leaving Is the Most Dangerous Time",
      blocks: [
        {
          kind: "card",
          variant: "purple",
          body: "Leaving doesn't switch the danger off. The weeks and months after a woman leaves are the **highest-risk time for serious harm, or murder**, because an abuser who has lost control may try to take it back.",
        },
        {
          kind: "lead",
          body: "Abuse doesn't end when the relationship does.",
        },
        {
          kind: "tiles",
          items: [
            {
              title: "Abuse can continue in person",
              body: "Stalking, turning up, waiting outside, following her.",
            },
            {
              title: "Abuse can continue online",
              body: "Floods of messages, threats, tracking, using her accounts.",
            },
            {
              title: "Abuse can continue through others",
              body: "Using the children, money or the courts to keep a hold on her.",
            },
          ],
        },
        {
          kind: "note",
          body: "This is called **post-separation abuse**. So if a client tells you she's left, or that an ex won't leave her alone, she may still need support. Keeping her safe is not your job: specialist services can help her plan to leave, or stay, as safely as possible. **Your part is to keep being the same warm person, and make sure she knows where to get help.**",
        },
      ],
    },
    {
      type: "content",
      navTitle: "Recognising the signs",
      kicker: "Section 02 · Recognising the signs",
      title: "What Might You Notice?",
      blocks: [
        {
          kind: "lead",
          body: "No single sign proves anything, and you're not collecting evidence. It's the pattern, and your gut feeling, that matter. You're noticing, not diagnosing.",
        },
        {
          kind: "tiles",
          items: [
            {
              title: "Injuries that don't add up",
              body: "Marks or bruises, or an explanation that doesn't quite fit.",
              more: "You see your clients up close. A bruise somewhere it wouldn't happen by accident. An injury explained a little too quickly. The same “clumsiness” again and again. Long sleeves or a scarf in warm weather. You never have to be sure what happened.",
            },
            {
              title: "A change in how she is",
              body: "Withdrawn, anxious or jumpy, especially when her partner is near.",
              more: "The chatty regular who has gone quiet. Someone who watches the door, or relaxes when her partner leaves and tenses when he comes back. You know her well enough to feel the difference, and that feeling counts.",
            },
            {
              title: "A partner who is always there",
              body: "Calling constantly, waiting outside, checking her phone.",
              more: "Control can look like devotion. He drops her off and picks her up. He rings to see how long she'll be. He needs to know who she's with. She may be managing his mood the whole time she's in your chair.",
            },
            {
              title: "Not being “allowed”",
              body: "Talk of not being allowed to spend money, go out, or see people.",
              more: "Listen for the word “allowed”, and plans that always need his say-so. “I'd have to check.” “He doesn't like me seeing them.” A grown woman asking permission for ordinary things is one of the clearest signs there is.",
            },
            {
              title: "Appointments that keep falling through",
              body: "Cancelling often, with excuses that change or don't add up.",
              more: "A client who suddenly can't keep appointments, whose reasons keep changing, or who disappears for months. She may not be allowed to come, or may be hiding the cost. A pattern like this is worth keeping in mind.",
            },
            {
              title: "The throwaway comment",
              body: "“He'd go mad if he knew I was here.” Said lightly, meaning something heavier.",
              more: "Big things are often said as small jokes, to test whether it's safe to say more. It's easy to laugh along and move on. But a light comment about a partner's temper is often a first step, and how you respond decides whether she says more.",
            },
          ],
        },
        {
          kind: "note",
          body: "You won't always be right, and you don't need to be. You're just the person who notices, and stays kind.",
        },
      ],
    },
    {
      type: "content",
      navTitle: "How people tell you",
      kicker: "Section 02 · Understanding disclosure",
      title: "How People Tell You",
      blocks: [
        {
          kind: "quote",
          text: "In all my years I've never had a client tell me they were experiencing domestic abuse. Though plenty have told me their partners were difficult.",
          cite: "Beauty professional, 15 years' experience",
        },
        {
          kind: "note",
          body: "**Most people won't say “domestic abuse”.** They'll say their partner is difficult, moody or jealous. Those are the words to listen for.",
        },
        {
          kind: "tiles",
          items: [
            {
              title: "It comes out in pieces",
              body: "Almost no one tells you everything the first time.",
              more: "Telling someone is rarely one big moment. It's a small comment to see how you react, then a little more next time. So the half-said thing you almost missed may be the start of something she has never told anyone.",
            },
            {
              title: "A joke is often a test",
              body: "“He's been such an idiot lately.” Said with a laugh, watching your face.",
              more: "Making a joke lets someone raise something frightening while keeping a way out. If you laugh it off, she can back away. If you soften and say “that sounds hard, are you okay?”, she learns it's safe to say more.",
            },
            {
              title: "She may be waiting to be asked",
              body: "Many women want to be asked, but will never bring it up first.",
              more: "The shame can be too big to go first. So a quiet “you don't seem yourself, how are you?” isn't nosy. For someone who has waited years for anyone to notice, it can be the most important question she's asked.",
            },
          ],
        },
      ],
    },
    {
      type: "content",
      navTitle: "Responding in the moment",
      kicker: "Section 02 · Responding in the moment",
      title: "You Don't Need to Know if It's Abuse",
      blocks: [
        {
          kind: "lead",
          body: "Your job isn't to diagnose, label or investigate. It's simply to leave the door open.",
        },
        {
          kind: "hearRespond",
          pairs: [
            {
              hear: "He's been such an idiot lately.",
              respond: "That doesn't sound great. Are you okay?",
              why: "Simple. Not intrusive. Opens the door.",
            },
            {
              hear: "Things have been really hard at home.",
              respond:
                "It sounds like things have been tough. Do you want to talk about it?",
              why: "Warm and inviting, without pressure.",
            },
            {
              hear: "He doesn't really like me coming here.",
              respond:
                "I'm always here if you ever need to chat about anything.",
              why: "Plants a seed. No pressure to answer now.",
            },
          ],
        },
        {
          kind: "note",
          body: "If it's nothing, she'll say so. If it's something, **you may have just changed everything.**",
        },
      ],
    },
    {
      type: "content",
      navTitle: "A real story",
      kicker: "A real story",
      title: "Mel's Story",
      blocks: [
        {
          kind: "quote",
          variant: "purple",
          text: "Because she didn't rush in, didn't judge, didn't panic, I told her. Not my parents. Not my siblings. My lash tech.",
          cite: "Mel, survivor",
        },
        {
          kind: "lead",
          body: "**Her lash technician listened. You could be that person.**",
        },
        {
          kind: "details",
          summary: "Read Mel's full story, in her own words",
          paragraphs: [
            "The most important part of my story isn't the relationship itself. It's the moment I told someone. After one of the worst moments of my life, when I'd had to call the police after an attack, I went to my lash appointment like normal. I was lying on the lash bed, chatting about everyday life, the way we always did. Then she asked me how my partner was. And I froze. Completely.",
            "She noticed instantly. She saw the bruises. She saw the shift in my face. And without pushing, without making it uncomfortable, without demanding answers, she simply changed her tone and made space. That space is what mattered.",
            "As a victim of domestic abuse, you're conditioned to feel shame. You're conditioned to believe it's your fault. You're conditioned not to speak about it. Keeping the secret becomes part of your survival. So even forming the words felt enormous. Everything in me wanted to laugh it off, change the subject, say I was fine. But because she didn't rush in, didn't judge, didn't panic, I told her. Not my parents. Not my siblings. My lash tech.",
            "Tilly became my unpaid therapist without ever signing up for the role. She listened while I tried to process what had happened. She reassured me when I questioned myself. Most importantly, she believed me. She didn't gossip. She didn't dramatise it. She didn't try to rescue me. She simply showed up, appointment after appointment, creating a safe space where I could speak freely. That's what disclosure needs. Safety. Calm. Belief.",
            "In most careers, especially in the beauty industry, you're trained in treatments and techniques. You're not taught what to do when someone quietly discloses abuse halfway through an appointment. Thankfully, Tilly instinctively knew how to hold that moment. But instinct isn't something everyone can rely on.",
            "Because the person someone tells first matters. How you respond in that first moment matters. Whether you create safety or shut it down matters. You're not there to fix someone's life. You're not expected to have all the answers. But you might be the first person who makes it safe enough for someone to say, “This is happening to me.” And that moment, that disclosure, can be the beginning of everything changing.",
            "Because sometimes the bravest thing a victim does isn't leaving. It's telling. And that's not gossip. That's the start of someone getting their power back.",
          ],
        },
        {
          kind: "note",
          body: "Tilly's listening meant everything to Mel. But **you don't have to become anyone's therapist.** Listening, believing and pointing to specialist help is the caring thing to do, for her and for you.",
        },
      ],
    },
    {
      type: "quiz",
      navTitle: "Knowledge check",
      kicker: "Knowledge check · Section 02",
      title: "Quick Check",
      questions: [
        {
          q: "A client laughs and says “he's been such an idiot lately.” What might this be?",
          opts: [
            "Just a joke, best ignored",
            "A possible test: a way of raising the subject while keeping a way out",
            "A sign you should ask detailed questions about her relationship",
          ],
          a: 1,
          fb: "Jokes and playing things down are common ways of testing the water. A warm, low-pressure response (“that doesn't sound great, are you okay?”) leaves the door open without forcing anything.",
        },
        {
          q: "Research shows survivors often…",
          opts: [
            "Tell everything the first time they mention it",
            "Want to be asked, but won't bring it up themselves",
            "Prefer never to be asked",
          ],
          a: 1,
          fb: "They test reactions bit by bit, and many are waiting to be asked. How calmly you react to a small comment decides whether it feels safe to say more.",
        },
        {
          q: "Which of these could be a sign something is wrong?",
          opts: [
            "A pattern of cancelled appointments with changing excuses",
            "A partner calling repeatedly or waiting outside",
            "Talk of not being “allowed” to spend money or see people",
            "All of these",
          ],
          a: 3,
          fb: "All of these are signs you might notice. No single sign is proof. Your job isn't to diagnose, just to notice and leave the door open.",
        },
      ],
    },
    {
      type: "content",
      navTitle: "Responding to a disclosure",
      kicker: "Section 03 · How to respond",
      title: "If a Client Opens Up to You",
      blocks: [
        {
          kind: "numbered",
          items: [
            {
              title: "Listen",
              body: "Stay calm. Give them your full attention. Don't rush, interrupt or look shocked.",
            },
            {
              title: "Believe",
              body: "Tell them you believe them. Don't play down or question what they've told you.",
            },
            {
              title: "Support",
              body: "Ask how you can help. Let them lead. Don't pressure them to act or leave.",
            },
            {
              title: "Signpost",
              body: "Know your local services, and share them safely. You don't need all the answers.",
            },
          ],
        },
      ],
    },
    {
      type: "content",
      navTitle: "What NOT to do",
      kicker: "Section 03 · How to respond",
      title: "What NOT To Do",
      blocks: [
        {
          kind: "lead",
          body: "These aren't rules to catch you out. Each one is here because getting it wrong, even with the best intentions, can make a woman less safe. Tap any to see why.",
        },
        {
          kind: "tiles",
          items: [
            {
              title: "Don't investigate",
              body: "You're not the police. Resist the urge to get the full story.",
              more: "Lots of questions can feel like an interrogation, and can make her shut down. She doesn't need you to work out what happened. She needs to feel it was safe to say the little she did.",
            },
            {
              title: "Don't confront the abuser",
              body: "Never contact or challenge him, however tempting.",
              more: "It feels like standing up for her, but it can be the most dangerous thing you could do. An abuser who feels challenged often takes it out on her when they're alone. Keep your anger well away from him, for her sake.",
            },
            {
              title: "Don't push her to leave",
              body: "Leaving is the most dangerous time. Let her lead.",
              more: "She knows her own risk better than anyone. Your job isn't to get her out. It's to make sure she knows where help is, whenever she's ready. Specialist services can help her plan to leave safely.",
            },
            {
              title: "Don't promise total secrecy",
              body: "Be warm, but honest about your limits.",
              more: "It's tempting to promise you'll never tell anyone. But if a child is at risk, you may need to pass that on. It's better to say something kind and true: “I'm here, and I'll always be honest with you if I'm worried about someone's safety.”",
            },
            {
              title: "Don't leave a trail",
              body: "Share nothing where he might see or hear it.",
              more: "Abusers often check phones, bank statements, browser history and messages. A helpline number in her phone, a leaflet in her bag or a text from you could put her in danger. Only pass things on in a way she can keep private, and follow her lead on what's safe.",
            },
            {
              title: "Don't forget your own safety",
              body: "You matter too. Never put yourself at risk.",
              more: "You're a link to help, not a rescuer. Don't step between anyone, don't take risks, and don't carry it all alone afterwards. Looking after yourself is part of doing this well.",
            },
          ],
        },
      ],
    },
    {
      type: "quiz",
      navTitle: "Case study: Emma",
      kicker: "Let's think about this together",
      title: "Case Study: Emma",
      intro: [
        {
          kind: "card",
          body: "Emma has been coming to the salon for three years. She's always been chatty and warm. Today she seems quiet. She's wearing long sleeves even though it's warm. When you ask how she's doing, she says “fine”, then pauses and says *“actually, things have been really hard at home lately.”* Her partner is waiting outside.",
        },
      ],
      questions: [
        {
          q: "1 · What do you notice in this moment?",
          opts: [
            "She said “fine”, so probably nothing",
            "Several possible signs: the change in mood, long sleeves in warm weather, “hard at home”, and the partner waiting outside",
            "Definite proof of abuse",
          ],
          a: 1,
          fb: "You've noticed several possible signs. None of them is proof, and they don't need to be. Your job is never to diagnose. It's to leave the door open.",
        },
        {
          q: "2 · What would you do first?",
          opts: [
            "Ask her directly if her partner is hurting her",
            "Respond gently and leave the door open: “It sounds like things have been tough. Do you want to talk about it?”",
            "Tell her she should think about leaving him",
            "Go outside and have a word with her partner",
          ],
          a: 1,
          fb: "Warm and inviting, without pressure. She's testing whether it's safe to say more, and your calm response makes it safe. Confronting the partner or pushing for details could put her in danger.",
        },
        {
          q: "3 · Her partner is waiting outside. What matters most right now?",
          opts: [
            "Getting her to tell you everything before she leaves",
            "Keeping things looking calm and normal, and never sharing anything where he might see or hear it",
            "Writing the helpline number on her appointment card in big letters",
          ],
          a: 1,
          fb: "Her safety comes first. Keep the appointment looking ordinary, and only pass on information in a way that's safe. She may not be able to take anything home with her today.",
        },
      ],
    },
    {
      type: "quiz",
      navTitle: "Knowledge check",
      kicker: "Knowledge check · Section 03",
      title: "Quick Check",
      questions: [
        {
          q: "A client opens up to you. What comes first?",
          opts: [
            "Give advice on what she should do",
            "Listen: stay calm, give full attention, don't look shocked",
            "Ask questions to work out if it's really abuse",
          ],
          a: 1,
          fb: "Listen, Believe, Support, Signpost, in that order. Staying calm and not looking shocked keeps the space safe.",
        },
        {
          q: "Which of these should you NOT do?",
          opts: [
            "Tell her you believe her",
            "Let her lead the conversation",
            "Pressure her to leave her partner",
            "Gently share the helpline number when it's safe",
          ],
          a: 2,
          fb: "Never pressure someone to leave. Leaving is the most dangerous time. Let her lead.",
        },
        {
          q: "A client asks you to promise to keep it secret no matter what. You should…",
          opts: [
            "Promise, she trusted you",
            "Be honest about your limits, for example if a child were at risk",
            "Refuse to talk about it any more",
          ],
          a: 1,
          fb: "Don't promise secrecy you can't keep. Be warm but honest about your limits, especially where children may be at risk.",
        },
      ],
    },
    {
      type: "content",
      navTitle: "Looking after yourself",
      kicker: "Section 04 · Looking after yourself",
      title: "Protecting Your Own Wellbeing",
      blocks: [
        {
          kind: "lead",
          body: "Hearing about someone else's pain can take its toll, and you matter too. Looking after yourself isn't selfish. It's what lets you keep showing up.",
        },
        {
          kind: "tiles",
          items: [
            {
              title: "You don't have to have all the answers",
              body: "Listen and point the way. That is already enough.",
              more: "The pressure to fix things is what wears you out. You were never meant to be her therapist, her lawyer or her rescuer. You're the kind person who noticed and pointed to help, and that's an important job on its own.",
            },
            {
              title: "Don't carry it alone",
              body: "If a conversation stays with you, tell someone you trust.",
              more: "Some things a client says will follow you home. That's being human. Talk to a manager or a colleague you trust, without sharing her private details, or call a helpline yourself. They support the people around survivors too.",
            },
            {
              title: "A note can help, kept carefully",
              body: "You might write down what was said and when.",
              more: "If you're comfortable, a short private note of what was said, in her words, and the date, can help later if things ever reach the police or a court. Keep it somewhere secure that no one else can see, never on a shared salon system, and only if it doesn't put you or her at risk.",
            },
            {
              title: "If this is happening to you",
              body: "You deserve the same support you'd offer a client.",
              more: "Some people doing this training will recognise their own relationship in it. If that's you, it's not your fault, and you're not alone. The National Domestic Abuse Helpline is there for you too, free and 24/7, on **0808 2000 247**.",
            },
          ],
        },
      ],
    },
    {
      type: "content",
      navTitle: "Keeping everyone safe",
      kicker: "Section 04 · Practical safety",
      title: "Keeping Everyone Safe in the Salon",
      blocks: [
        {
          kind: "lead",
          body: "A few simple habits protect your clients, your team and you. Tap each to find out more.",
        },
        {
          kind: "tiles",
          items: [
            {
              title: "Never share appointment details",
              body: "Not with a partner, ex, family member or “friend”, however nice they seem.",
              more: "Abusers sometimes use salons to find a woman, especially after she's left. Don't confirm when she's booked, when she was last in, or even that she's a client. “Sorry, we can't share client information” is enough. Make sure everyone on the team, including reception, knows this.",
            },
            {
              title: "Think before you post",
              body: "Ask before sharing a client's photo, and never tag her or the location.",
              more: "A photo, tag or check-in can show someone exactly where she is. Always ask first, don't tag her account or your location, and take extra care with clients you're worried about. If she says no, that's the end of it.",
            },
            {
              title: "If an abuser comes in",
              body: "Stay calm. Don't challenge him. Keep yourself and others safe.",
              more: "Don't argue or take sides, and don't confirm anything about her. Keep things polite and ordinary if you can. If anyone is threatened or in danger, call 999. It helps to agree a plan with your team in advance: who calls for help, and where people can go.",
            },
            {
              title: "Offer a safe space",
              body: "If it's safe, a quiet room or the salon phone can make a real difference.",
              more: "She may not be able to call for help from home or from her own phone. A private room, the salon phone, or a few quiet minutes can give her the chance to make that call. Only write a number down if she says it's safe to take with her.",
            },
            {
              title: "Trust your instincts",
              body: "If anything feels unsafe for you, act on it.",
              more: "Your safety is never the price of helping someone else. If a partner's behaviour towards you rings alarm bells, step back, tell your manager and get advice. The National Domestic Abuse Helpline can advise you too.",
            },
          ],
        },
        {
          kind: "card",
          body: "**What about the law?** You have **no legal duty to report** abuse of an adult, and you're not expected to gather evidence or judge.\n\nThe exception is children. If you're worried a child may be at risk, share your concern with your local children's services, or call the NSPCC on **0808 800 5000**. You don't have to be sure. Concern is enough. If a child is in immediate danger, call 999.",
        },
      ],
    },
    {
      type: "content",
      navTitle: "Where to direct someone",
      kicker: "Section 04 · Signposting: national",
      title: "Where to Direct Someone for Help",
      blocks: [
        {
          kind: "tiles",
          items: [
            {
              title: "National Domestic Abuse Helpline",
              body: "**0808 2000 247** · free, 24/7. Run by Refuge, for anyone in England. The first number to share.",
            },
            {
              title: "999 / Silent Solution",
              body: "In an emergency, call **999**. From a mobile, if you can't speak, cough or tap if you can, then press **55** when asked. This puts you through to the police. It doesn't share your location.",
            },
            {
              title: "Women's Aid",
              body: "womensaid.org.uk. Live chat, online support and a directory of local services.",
            },
            {
              title: "Men's Advice Line",
              body: "**0808 801 0327**. Confidential support for men experiencing domestic abuse.",
            },
            {
              title: "Galop",
              body: "**0800 999 5428**. Support for LGBT+ people experiencing domestic abuse.",
            },
            {
              title: "Karma Nirvana",
              body: "**0800 5999 247**. Forced marriage and honour-based abuse. Monday to Friday, 9am to 5pm.",
            },
            {
              title: "Rape Crisis",
              body: "**0808 500 2222** · free, 24/7. For anyone affected by sexual violence, including being drugged.",
            },
            {
              title: "NSPCC",
              body: "**0808 800 5000**. For adults who are worried about a child. Monday to Friday, 10am to 4pm. If a child is in danger, call 999.",
            },
          ],
        },
      ],
    },
    {
      type: "content",
      navTitle: "Local support",
      kicker: "Section 04 · Signposting: local",
      title: "Know Your Local Services",
      blocks: [
        {
          kind: "lead",
          body: "One of the most useful things you can do is know what your local services offer, so you can mention the right one naturally. Choose your area and read through what each one does.",
        },
        {
          kind: "areas",
          areas: [
            {
              name: "Wirral",
              services: [
                {
                  name: "Wirral 24hr Helpline",
                  contact: "0151 643 9766",
                  body: "Free, any time, day or night. Run by Wirral Women and Children's Aid. For someone who is frightened or in crisis.",
                },
                {
                  name: "Wirral Domestic Abuse Hub",
                  contact: "itsneverokwirral.org · dahub@wirral.gov.uk",
                  body: "The place to go for help with domestic abuse in Wirral. They give advice and connect people with the right support.",
                },
                {
                  name: "The Lighthouse Centre",
                  contact: "0151 644 4839",
                  body: "Drop-in, Monday to Thursday, 9:30am to 3pm. Emotional support, safety planning and advocacy for women and children.",
                },
                {
                  name: "Tomorrow's Women Wirral",
                  contact: "0151 647 7907",
                  body: "A women-only community. Free courses help women build confidence and understand what domestic abuse is, in a safe space. After a number of courses, women can get one-to-one support. A gentle first step for someone who is isolated or unsure.",
                },
                {
                  name: "Wirral Women and Children's Aid",
                  contact: "0151 643 9766",
                  body: "Refuge (safe housing), outreach, therapy and practical advice for women and children.",
                },
                {
                  name: "Paul Lavelle Foundation",
                  contact: "0151 651 3777",
                  body: "Therapeutic and legal support for men experiencing domestic abuse. Not a crisis line.",
                },
              ],
            },
            {
              name: "Liverpool & Merseyside",
              services: [
                {
                  name: "Liverpool Domestic Abuse Service (LDAS)",
                  contact: "0800 084 2744 (free) · 0151 263 7474",
                  body: "A women-only charity supporting women and girls in Liverpool. Monday to Thursday 9am to 5pm, Friday 9am to 3pm.",
                },
                {
                  name: "Merseyside Domestic Violence Service (MDVS)",
                  contact: "0151 709 8770",
                  body: "Advice, support and programmes for women, girls and families across Merseyside.",
                },
                {
                  name: "South Liverpool Domestic Abuse Services (SLDAS)",
                  contact: "0800 083 7114 (free) · 0151 494 1777",
                  body: "Free face-to-face and phone support for women, plus therapeutic programmes and the Freedom Programme.",
                },
                {
                  name: "The First Step",
                  contact: "0151 548 3333",
                  body: "Emotional and practical support for anyone affected by domestic abuse across Merseyside.",
                },
              ],
            },
            {
              name: "Cheshire West",
              services: [
                {
                  name: "DAIPS (Cheshire West and Chester Council)",
                  contact: "0300 123 7047, option 2",
                  body: "The council's specialist service for anyone aged 16 and over. Advocates assess the situation and make a safety plan. Office hours.",
                },
                {
                  name: "Emergency Out of Hours, Cheshire West",
                  contact: "01244 977277",
                  body: "For urgent concerns outside office hours and on bank holidays.",
                },
                {
                  name: "Cheshire Without Abuse (CWA)",
                  contact: "03333 449505",
                  body: "A helpline, refuge, crisis support and recovery programmes across Cheshire.",
                },
                {
                  name: "Tomorrow's Women Chester",
                  contact: "01244 906 494",
                  body: "A women-only community. Free courses help women build confidence and understand what domestic abuse is, in a safe space. After a number of courses, women can get one-to-one support. A gentle first step for someone who is isolated or unsure.",
                },
                {
                  name: "Women's Housing Action Group (WHAG)",
                  contact: "chesterreferrals@whag.info",
                  body: "Refuge and community support for women and children. Referrals are made through DAIPS.",
                },
              ],
            },
          ],
        },
        {
          kind: "note",
          body: "**Matching the service to the person:** someone in danger or very frightened needs a 24-hour helpline, or 999. Someone who seems isolated, or isn't sure it “counts”, might find a women's centre like Tomorrow's Women an easier first step.",
        },
      ],
    },
    {
      type: "quiz",
      navTitle: "Knowledge check",
      kicker: "Knowledge check · Section 04",
      title: "Quick Check",
      questions: [
        {
          q: "As a salon professional, what is your legal position?",
          opts: [
            "You must report all suspected abuse to the police",
            "No legal duty to report abuse of an adult, but if you're worried about a child, share your concern with children's services",
            "You could be prosecuted for not reporting",
          ],
          a: 1,
          fb: "You have no legal duty to report abuse of an adult. If you're worried about a child, share your concern with children's services or the NSPCC. You don't have to be certain.",
        },
        {
          q: "Someone is in immediate danger but can't speak on the phone. What do they do?",
          opts: [
            "Text a friend",
            "Dial 999 from a mobile, then press 55 when prompted",
            "Wait until it's safe to call",
          ],
          a: 1,
          fb: "From a mobile, call 999 and press 55 when prompted. It tells the operator it's a real emergency and puts them through to the police. It works on mobiles only, and doesn't share their location.",
        },
        {
          q: "Which number is the first to share with someone experiencing abuse in England?",
          opts: [
            "0808 2000 247, the National Domestic Abuse Helpline",
            "The local council switchboard",
            "Your salon's landline",
          ],
          a: 0,
          fb: "0808 2000 247: free, 24/7, run by Refuge. It's also at the top of every page of this training.",
        },
      ],
    },
    {
      type: "survey",
      navTitle: "One last thing",
      phase: "post",
      kicker: "Before you go",
      title: "One Last Thing!",
      intro:
        "Please rate yourself on the same questions as before. Your answers help us measure the impact of this training. Thank you!",
    },
    {
      type: "finish",
      navTitle: "Thank you",
      kicker: "Together, we can make a difference",
      title: "Thank You",
      blocks: [
        {
          kind: "quote",
          text: "Sometimes the bravest thing a victim does isn't leaving. It's telling. And that's not gossip. That's the start of someone getting their power back.",
          cite: "Mel, survivor",
        },
        {
          kind: "card",
          align: "center",
          body: "For questions or to find out more about our training:\n**info@itsnotgossip.org** · **itsnotgossip.org**",
        },
      ],
    },
  ],
};
