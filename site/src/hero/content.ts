import type { Story } from './story';

export const product = {
  "name": "Harness Coordinator",
  "logo": "/identity/logo.svg",
  "harness": "Claude Code",
  "headline": [
    "See which sessions",
    "need your input."
  ],
  "intro": "Follow local agents in one place. Open a live terminal, answer a question or send a brief to the session that needs it.",
  "primary": {
    "label": "Install",
    "href": "#install"
  },
  "secondary": {
    "label": "Read docs",
    "href": "/docs"
  }
} as const;

export const stories = [
  {
    "key": "a",
    "index": 0,
    "title": "Lights out",
    "summary": "Codex tops the session list with a theme question.",
    "cues": [
      {
        "at": 0,
        "speaker": "Dev",
        "text": "Which shop session needs me?"
      },
      {
        "at": 3,
        "speaker": "Codex",
        "text": "I’m waiting on the theme. Light or dark?"
      },
      {
        "at": 5.4,
        "speaker": "Dev",
        "text": "Theme is first. Let’s go dark."
      },
      {
        "at": 8.6,
        "speaker": "Codex",
        "text": "Lights out in the theme preview!"
      },
      {
        "at": 11.1,
        "speaker": "Gemini",
        "text": "I can still see you."
      }
    ],
    "dialogue": [
      "Who needs me in the shop workspace?",
      "Codex is waiting for you to choose a theme.",
      "Can you show me the question in its live pane?",
      "Here it is. Codex wants to know if the preview should use light or dark mode."
    ]
  },
  {
    "key": "b",
    "index": 1,
    "title": "The handoff tube",
    "summary": "The storefront lead asks cart to test half-cent rounding.",
    "cues": [
      {
        "at": 0,
        "speaker": "Claude",
        "text": "Does the cart round half cents correctly?"
      },
      {
        "at": 2.9,
        "speaker": "Lead",
        "text": "Send the rounding test brief to cart?"
      },
      {
        "at": 5,
        "speaker": "Dev",
        "text": "Confirmed. Send it via Agent Bus."
      },
      {
        "at": 8.2,
        "speaker": "Codex",
        "text": "Cart here. I’ll check the total."
      },
      {
        "at": 11,
        "speaker": "Board",
        "text": "Brief sent. I asked for acknowledgment."
      }
    ],
    "dialogue": [
      "Can you draft a brief asking cart to test half-cent rounding?",
      "I’ve drafted the test request for cart. Shall I send it?",
      "Yes, send it and ask for confirmation.",
      "I sent the brief to cart and asked for an acknowledgment."
    ]
  },
  {
    "key": "c",
    "index": 2,
    "title": "Pane detective",
    "summary": "The operator enters 8080 in the live preview pane.",
    "cues": [
      {
        "at": 0,
        "speaker": "Dev",
        "text": "Why did my preview stop?"
      },
      {
        "at": 2.6,
        "speaker": "Board",
        "text": "Here’s the live preview pane."
      },
      {
        "at": 4.3,
        "speaker": "Claude",
        "text": "Which port should I use?"
      },
      {
        "at": 6,
        "speaker": "Dev",
        "text": "I’ll type 8080 right here."
      },
      {
        "at": 9,
        "speaker": "Claude",
        "text": "Preview running on port 8080."
      }
    ],
    "dialogue": [
      "What’s holding up the storefront preview?",
      "The preview is waiting for a port number. Which one should it use?",
      "Can you enter 8080 in that pane?",
      "The preview is running at http://localhost:8080."
    ]
  }
] as const satisfies readonly [Story, Story, Story];
