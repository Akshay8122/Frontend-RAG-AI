# RAG Frontend Application

A modern **Retrieval-Augmented Generation (RAG)** frontend built with Next.js 15, React 19, and TypeScript. This application allows users to upload documents and interact with them through an intelligent chatbot interface powered by RAG technology.

## 🚀 Features

- **📄 Document Upload**: Support for PDF, TXT, and DOCX files
- **💬 Interactive Chat Interface**: Modern, responsive chat UI with message history
- **🔍 Dual Query Modes**: 
  - **Precise Answer Mode**: Get direct answers using RAG
  - **Search Chunks Mode**: View relevant document chunks with similarity scores
- **🎨 Beautiful UI**: Modern gradient designs with dark mode support
- **⚡ Real-time Updates**: Instant feedback and typing indicators
- **📱 Responsive Design**: Works seamlessly on desktop and mobile devices

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **UI Library**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **HTTP Client**: Axios
- **File Handling**: React Dropzone, File Saver
- **Testing**: Vitest with React Testing Library

## 📋 Prerequisites

Before running this application, ensure you have:

- Node.js 18+ installed
- npm, yarn, pnpm, or bun package manager
- A RAG backend service running on `http://localhost:3006`

### Backend Requirements

The backend should expose these endpoints:

- `POST /upload` - Upload documents for indexing (`.pdf`, `.txt`, `.docx`, ≤10MB)
- `GET /answer?query=...` - Get AI-generated answers (RAG) with `sources: [{ text, score, filename }]`
- `GET /search?query=...` - Search for relevant document chunks

Errors are returned as JSON `{ "error": "..." }` and shown to the user as-is.
The backend's `CORS_ORIGIN` must include this app's origin (default `http://localhost:3000`).

## 🏁 Getting Started

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd rag-frontend
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

### Running the Development Server

Start the development server with Turbopack:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Building for Production

```bash
npm run build
npm run start
```

## 📁 Project Structure

```
rag-frontend/
├── app/
│   ├── components/
│   │   ├── __tests__/
│   │   │   └── UploadForm.test.tsx
│   │   ├── ChatBot.tsx         # Main chat interface
│   │   ├── ReportView.tsx      # Search/Query interface
│   │   └── UploadForm.tsx      # Document upload component
│   ├── favicon.ico
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── public/                     # Static assets
├── next.config.ts              # Next.js configuration
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript configuration
├── vitest.config.ts            # Vitest configuration
└── README.md
```

## 🎯 Usage Guide

### 1. Upload a Document

- Click on the file input in the Upload section
- Select a PDF, TXT, or DOCX file
- Click "Upload" to send it to the backend
- Wait for the success confirmation

### 2. Using the Chat Interface

The **ChatBot** component provides an intuitive chat experience:

- Type your question in the input field
- Press Enter or click the send button
- View AI-generated responses with source citations
- Clear chat history with the "Clear" button

### 3. Using the Search Interface

The **ReportView** component offers two modes:

- **Precise Answer Mode**: Get direct answers to your questions
- **Show Chunks Mode**: View relevant document excerpts with similarity scores

## 🔧 Configuration

### Backend URL

The backend URL is read from `NEXT_PUBLIC_BACKEND_URL` (default `http://localhost:3006`), defined in
`app/lib/api.ts`. Create `.env.local`:

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:3006
```

`NEXT_PUBLIC_*` values are inlined at build time — rebuild after changing it.

> **Known issue:** `next build` fails with "Module parse failed" if the project path contains an
> apostrophe (e.g. `Akshay's goal`) — a Next.js 15.4 bug in the favicon loader. `npm run dev` is
> unaffected. Build from a path without `'` until Next.js is upgraded.

### Supported File Types

Modify accepted file types in `UploadForm.tsx`:

```typescript
accept=".pdf,.txt,.docx,.md"
```

## 🧪 Testing

Run tests using Vitest:

```bash
npm run test
# or
yarn test
```

Test files are located in `app/components/__tests__/`.

## 🎨 Customization

### Styling

The application uses Tailwind CSS. Customize the theme in `globals.css`:

```css
:root {
  --background: #ffffff;
  --foreground: #171717;
}
```

### Components

All components are modular and can be customized:

- **ChatBot.tsx**: Modify chat UI, colors, and behavior
- **UploadForm.tsx**: Customize upload flow and validation
- **ReportView.tsx**: Adjust search modes and result display

## 📦 Dependencies

### Production Dependencies
- `next`: 15.4.6
- `react`: 19.1.0
- `react-dom`: 19.1.0
- `axios`: ^1.11.0
- `file-saver`: ^2.0.5
- `react-dropzone`: ^14.3.8

### Development Dependencies
- `typescript`: ^5
- `tailwindcss`: ^4.1.12
- `vitest`: ^3.2.4
- `@testing-library/react`: ^16.3.0
- `@vitejs/plugin-react`: ^5.0.2

## 🐛 Troubleshooting

### Upload Fails
- Ensure the backend is running on port 3006
- Check file size limits on the backend
- Verify file type is supported

### Chat Not Working
- Confirm a document has been uploaded first
- Check browser console for error messages
- Verify backend endpoints are accessible

### Styling Issues
- Clear browser cache
- Rebuild the project: `npm run build`
- Check Tailwind CSS configuration

## 🚀 Deployment

### Deploy on Vercel

The easiest way to deploy this Next.js app:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/rag-frontend)

### Environment Variables

Set these in your deployment platform:

```env
NEXT_PUBLIC_BACKEND_URL=https://your-backend-url.com
```

### Manual Deployment

1. Build the project:
```bash
npm run build
```

2. Deploy the `.next` folder to your hosting service

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary.

## 📞 Support

For issues, questions, or contributions, please open an issue in the repository.

## 🔗 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Vitest Documentation](https://vitest.dev)

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Powered by RAG technology

---
**Made with using Next.js and React**
