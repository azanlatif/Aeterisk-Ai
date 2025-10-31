# **App Name**: Asterisk AI

## Core Features:

- Real-time Chat Interface: Provides an input box for users to type messages and receive responses from the Gemini API. Messages are displayed in real-time, with user messages on the right and AI responses on the left. Includes smooth scrolling and typing animation for AI responses.
- Chat History Storage: Stores chat history in Firestore with timestamps, messages, and mode types. Allows users to reload previous sessions for continuous conversations.
- Image Generation Mode: Enables users to switch to an 'Image Creation' mode where they can enter prompts for generating images using the Gemini API or other image models. Generated images are displayed in a grid view.
- AI Response Generation: Connects the application to the Gemini API, handles the prompt to generate the output and then display it.
- AI Image Generation Tool: Connects the application to the Gemini API's image generation endpoint based on textual prompts from users. This feature allows the tool to enhance user input when needed, generating images and showing them in a simple image grid.
- Theming: Light and dark mode switch with color themes resembling the ChatGPT aesthetic, smooth transition between themes. Remembers last theme preference. Dark theme uses colors like #0D0D0D, #1E1E1E, and accent #10A37F, while light theme utilizes #F7F7F8 with text color #2D2D2D.

## Style Guidelines:

- Primary color: Teal (#26A69A), echoing a sense of calm intelligence and innovation.
- Background color: Very light grayish-blue (#F0F4F7), almost white, maintaining a clean and modern look. 
- Accent color: Light green (#9CCC65), provides contrast and highlights key interactive elements.
- Body and headline font: 'Inter' (sans-serif) provides a modern, neutral, and objective look suitable for both headlines and body text.
- Responsive layout that adapts to mobile (top navbar with a hamburger menu) and desktop (left sidebar with menu items) views, centering the 'Asterisk' display in a subtle color (#808080) when no active chat is present.
- Subtle loader animations while waiting for AI response or image generation.