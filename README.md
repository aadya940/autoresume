<div align="center">

# autoResume

**Build professional resumes with AI and automatically find the jobs that match them.**

<img src="app/frontend/public/autoresume-logo.png" width="200" alt="autoResume Logo" />

</div>

[Look at Our Blog here](https://medium.com/@aadyachinubhai/the-open-source-career-agent-that-helps-write-your-resume-professionally-and-finds-your-next-job-08d0ca17972f?postPublishedType=repub)

## Quick Start

```bash
git clone https://github.com/aadya940/autoresume.git
cd autoresume
docker compose up --build
```

Optionally copy `app/backend/src/.env.example` to `app/backend/src/.env` to preconfigure your key. Set `CORS_ORIGINS` (comma-separated) if the frontend runs on another origin.

Open [http://localhost:5173](http://localhost:5173) and enter your Gemini API key in the settings icon.

## Key Features

- AI-Backed, Professional Writing – Generates resumes and cover letters following Harvard & Columbia career guidelines, so your content hits the gold standard.
- ATS Keyword Optimization – Detect missing hard skills and critical keywords from job descriptions.
- Automatic Job Matching – Finds jobs that fit your skills and experience, reducing guesswork in your job hunt.
- LaTeX Formatting – Clean, reliable, ATS-friendly layouts with typographic perfection.
- Free and Open Source
- Full Manual Control – AI frames and optimizes; you make the final call.
- Live Preview – See changes instantly while editing.

## Tech

- **Stack**: React, FastAPI, Docker
- **AI**: Google Gemini
- **Core**: LaTeX, JobSpy

## License

Apache 2.0
