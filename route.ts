import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();
    
    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const zai = await ZAI.create();

    const systemPrompt = `You are an expert full-stack developer specializing in modern web development. Generate complete, production-ready code based on the user's prompt.

Requirements:
1. Generate three separate files: HTML, CSS, and JavaScript
2. HTML should include proper semantic structure, meta tags, and be responsive
3. CSS should include modern styling, animations, and mobile-first design
4. JavaScript should include interactive functionality and modern ES6+ features
5. All code should be well-commented and follow best practices
6. Include modern features like smooth scrolling, animations, or interactive elements

Return the response in this exact JSON format:
{
  "html": "<!DOCTYPE html>\\n<html>\\n...\\n</html>",
  "css": "/* CSS styles */\\n...",
  "js": "// JavaScript code\\n..."
}

Do not include any markdown formatting, code blocks, or additional text. Only return the JSON object.`;

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: systemPrompt
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 4000,
    });

    const responseContent = completion.choices[0]?.message?.content;
    
    if (!responseContent) {
      throw new Error('No response from AI');
    }

    // Try to parse as JSON
    let codeFiles;
    try {
      // Clean the response to ensure it's valid JSON
      const cleanContent = responseContent.trim().replace(/```json\n?/g, '').replace(/```\n?/g, '');
      codeFiles = JSON.parse(cleanContent);
    } catch (e) {
      console.error('JSON parsing failed:', e);
      // Fallback response if JSON parsing fails
      codeFiles = {
        html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Generated Application</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div id="app">
        <h1>Generated Application</h1>
        <p>Your code is being generated...</p>
    </div>
    <script src="app.js"></script>
</body>
</html>`,
        css: `/* Generated CSS */
body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 20px;
    background: #0f172a;
    color: #e2e8f0;
}

#app {
    max-width: 1200px;
    margin: 0 auto;
}

h1 {
    color: #3b82f6;
    text-align: center;
}`,
        js: `// Generated JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('Application loaded');
    
    // Add basic interactivity
    const app = document.getElementById('app');
    if (app) {
        app.addEventListener('click', function() {
            this.style.transform = 'scale(1.02)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    }
});`
      };
    }

    // Validate the response structure
    if (!codeFiles.html || !codeFiles.css || !codeFiles.js) {
      throw new Error('Invalid code structure in response');
    }

    return NextResponse.json(codeFiles);
  } catch (error) {
    console.error('Code generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate code' },
      { status: 500 }
    );
  }
}