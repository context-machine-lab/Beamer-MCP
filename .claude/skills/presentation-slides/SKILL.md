---
name: presentation-slides
description: Create professional presentation slides using LaTeX Beamer with the MCP server. Use when the user wants to generate slide decks, presentations, talks, or lecture materials with beautiful themes and layouts.
---

# Presentation Slides Generator

Create professional presentation slides using the Beamer MCP server tools. This skill helps you build visually appealing slide decks with proper structure, themes, and content organization.

## When to Use

Use this skill when the user requests:
- Creating a presentation or slide deck
- Building slides for a talk, lecture, or conference
- Generating a structured presentation with sections
- Making a visually appealing slideshow

## Available Themes

### Presentation Themes
- **Madrid** - Professional with navigation bar (recommended default)
- **Berlin** - Minimalist with sidebar navigation
- **Copenhagen** - Clean with top navigation
- **Warsaw** - Formal with navigation elements
- **Singapore** - Simple and elegant
- **Boadilla** - Classic academic style

### Color Themes
- **dolphin** - Blue tones (professional)
- **orchid** - Purple/pink tones
- **crane** - Orange/yellow tones
- **seahorse** - Blue/grey tones
- **beaver** - Grey/red tones

## Workflow

1. **Create the presentation** using `create_presentation` with:
   - A unique ID (e.g., "ai-intro-2024")
   - Title, author, institute, date
   - Choose an appropriate theme and color theme

2. **Structure with sections** using `add_section` for major topics

3. **Add content slides** using:
   - `add_slide` for simple title + content slides
   - `add_columns` for side-by-side comparisons
   - `add_image` for slides with figures
   - `add_frame` for custom LaTeX content

4. **Save and compile** using `save_document` and `compile_latex`

## Best Practices

### Content Structure
- Start with a title slide (automatically created)
- Add a table of contents slide after title:
  ```latex
  \\begin{frame}{Outline}
    \\tableofcontents
  \\end{frame}
  ```
- Group related slides into sections
- End with a conclusion or thank you slide

### Visual Design
- Use bullet points (itemize) for key points
- Keep slides uncluttered - max 5-7 bullets per slide
- Use columns for comparisons or related content
- Add images to make slides more engaging
- Use blocks for emphasis:
  ```latex
  \\begin{block}{Title}
    Content here
  \\end{block}
  ```

### Content Tips
- Use `\\textbf{text}` for bold emphasis
- Use `\\textit{text}` for italic
- Use `\\alert{text}` to highlight important points
- Add pauses with `\\pause` for progressive revelation

## Example Usage

### Creating a Technical Presentation

```
User: Create a presentation about Machine Learning basics with 5 slides

Steps:
1. create_presentation
   - id: "ml-basics-intro"
   - title: "Introduction to Machine Learning"
   - author: "Your Name"
   - institute: "Your Institution"
   - theme: "Madrid"
   - colorTheme: "dolphin"

2. add_frame with table of contents
   - content: LaTeX for outline slide

3. add_section
   - title: "What is Machine Learning?"

4. add_slide
   - title: "Definition"
   - content: Itemize with key definitions

5. add_columns (for comparison)
   - title: "Types of ML"
   - columns: [
       {width: "0.48\\textwidth", content: "Supervised Learning..."},
       {width: "0.48\\textwidth", content: "Unsupervised Learning..."}
     ]

6. add_slide
   - title: "Applications"
   - content: Itemize with real-world examples

7. add_image (if available)
   - title: "ML Workflow"
   - imagePath: "/path/to/diagram.png"
   - width: "0.7\\textwidth"

8. add_slide
   - title: "Conclusion"
   - content: Summary points

9. save_document
   - filename: "ml_basics_intro"

10. compile_latex
    - filename: "ml_basics_intro"
```

## Template Examples

### Title + Bullet Points
```latex
\\begin{itemize}
  \\item First key point
  \\item Second important point
  \\item Third major concept
  \\item \\alert{Highlighted critical point}
\\end{itemize}
```

### Numbered List
```latex
\\begin{enumerate}
  \\item Step one
  \\item Step two
  \\item Step three
\\end{enumerate}
```

### Block Emphasis
```latex
\\begin{block}{Key Takeaway}
  This is the main point you want to emphasize
\\end{block}

\\begin{alertblock}{Warning}
  Important caveat or warning
\\end{alertblock}

\\begin{exampleblock}{Example}
  Concrete example to illustrate
\\end{exampleblock}
```

### Two-Column Layout
```latex
\\begin{columns}
  \\begin{column}{0.48\\textwidth}
    \\textbf{Advantages}
    \\begin{itemize}
      \\item Pro 1
      \\item Pro 2
    \\end{itemize}
  \\end{column}

  \\begin{column}{0.48\\textwidth}
    \\textbf{Disadvantages}
    \\begin{itemize}
      \\item Con 1
      \\item Con 2
    \\end{itemize}
  \\end{column}
\\end{columns}
```

## Output

The skill will:
1. Create a .tex file with your presentation
2. Compile it to a PDF using pdflatex
3. Return the location of both files
4. Report any compilation errors if they occur

Always verify the PDF was created successfully and check the output path.
