---
name: research-poster
description: Create professional research posters using LaTeX Beamer and beamerposter. Use when the user wants to generate academic conference posters, research presentations, or scientific posters with structured layouts.
---

# Research Poster Generator

Create professional research posters using the Beamer MCP server with beamerposter package. This skill helps you build visually appealing academic posters with proper structure and formatting.

## When to Use

Use this skill when the user requests:
- Creating a research poster for a conference
- Building an academic poster presentation
- Generating a scientific poster
- Making a poster for research dissemination

## Poster Specifications

### Standard Sizes
- **a0paper** - 841 × 1189 mm (recommended for most conferences)
- **a1paper** - 594 × 841 mm
- **a2paper** - 420 × 594 mm
- **custom** - Can specify custom dimensions

### Orientations
- **portrait** - Vertical layout (recommended for most content)
- **landscape** - Horizontal layout (good for wide figures/timelines)

## Workflow

1. **Create the poster** using `create_poster` with:
   - A unique ID (e.g., "neuroscience-poster-2024")
   - Title, author, institute
   - Size (usually "a0paper")
   - Orientation (usually "portrait")

2. **Add poster sections** using `add_frame` with custom column layouts:
   - Header with title/authors/logo
   - Multi-column content blocks
   - Results, figures, and conclusions

3. **Save and compile** using `save_document` and `compile_latex`

## Poster Structure

### Typical Layout (Portrait)

```
┌─────────────────────────────────────┐
│         TITLE & AUTHORS             │
├─────────────────────────────────────┤
│ ┌──────────┐ ┌──────────┐ ┌───────┐│
│ │Introduction│ │ Methods │ │Results││
│ └──────────┘ └──────────┘ └───────┘│
│ ┌──────────┐ ┌──────────┐ ┌───────┐│
│ │Discussion│ │Conclusion│ │  Refs ││
│ └──────────┘ └──────────┘ └───────┘│
└─────────────────────────────────────┘
```

### Best Practices

1. **Visual Hierarchy**
   - Large, readable title
   - Clear section headers
   - Logical flow (top to bottom, left to right)

2. **Content Balance**
   - 20% text, 40% figures, 40% white space
   - Use bullet points, not paragraphs
   - Large fonts (readable from 2 meters)

3. **Color Scheme**
   - Use institutional colors or theme colors
   - High contrast for readability
   - Consistent color usage

4. **Figures and Visualizations**
   - High-resolution images
   - Clear labels and captions
   - Self-explanatory graphics

## Example Usage

### Creating a Research Poster

```
User: Create a research poster about my climate change study

Steps:
1. create_poster
   - id: "climate-study-2024"
   - title: "Impact of Climate Change on Arctic Ecosystems"
   - author: "Dr. Jane Smith, Dr. John Doe"
   - institute: "University of Science"
   - size: "a0paper"
   - orientation: "portrait"

2. add_frame with header block
   - content: Custom LaTeX for title/authors/logo

3. add_frame with multi-column content
   - content: LaTeX columns for sections (see template below)

4. save_document
   - filename: "climate_poster"

5. compile_latex
   - filename: "climate_poster"
```

## Template Examples

### Header Block
```latex
\\begin{frame}[t]
  \\begin{beamercolorbox}[wd=\\textwidth,center,rounded=true,shadow=true]{headline}
    \\vskip1cm
    \\usebeamercolor{title in headline}{\\color{fg}\\textbf{\\Huge{IMPACT OF CLIMATE CHANGE ON ARCTIC ECOSYSTEMS}}}\\\\[1ex]
    \\usebeamercolor{author in headline}{\\color{fg}\\Large{Dr. Jane Smith\\textsuperscript{1}, Dr. John Doe\\textsuperscript{2}}}\\\\[0.5ex]
    \\usebeamercolor{institute in headline}{\\color{fg}\\large{\\textsuperscript{1}Department of Environmental Science, \\textsuperscript{2}Climate Research Institute}}
    \\vskip1cm
  \\end{beamercolorbox}
```

### Three-Column Layout
```latex
\\begin{columns}[t]
  % Left Column
  \\begin{column}{0.30\\textwidth}
    \\begin{block}{Introduction}
      \\large
      \\begin{itemize}
        \\item Climate change affects Arctic ecosystems
        \\item Temperature rise impacts wildlife
        \\item Urgent need for research
      \\end{itemize}
    \\end{block}

    \\begin{block}{Methods}
      \\large
      \\begin{itemize}
        \\item Data collection: 2020-2024
        \\item Sample size: 500 observations
        \\item Statistical analysis: ANOVA
      \\end{itemize}
    \\end{block}
  \\end{column}

  % Middle Column
  \\begin{column}{0.30\\textwidth}
    \\begin{block}{Results}
      \\large
      \\begin{itemize}
        \\item Temperature increased by 2.5°C
        \\item 30\\% decline in population
        \\item Significant habitat loss
      \\end{itemize}

      \\vskip1ex
      \\begin{center}
        \\includegraphics[width=0.9\\textwidth]{temperature_graph.png}
        \\\\{\\small Figure 1: Temperature trends}
      \\end{center}
    \\end{block}
  \\end{column}

  % Right Column
  \\begin{column}{0.30\\textwidth}
    \\begin{block}{Discussion}
      \\large
      \\begin{itemize}
        \\item Results align with predictions
        \\item Implications for conservation
        \\item Future research directions
      \\end{itemize}
    \\end{block}

    \\begin{block}{Conclusions}
      \\large
      \\begin{itemize}
        \\item Climate change significantly impacts Arctic ecosystems
        \\item Immediate action needed
        \\item Conservation strategies required
      \\end{itemize}
    \\end{block}

    \\begin{block}{References}
      \\small
      [1] Smith et al. (2023)\\\\
      [2] Doe et al. (2022)
    \\end{block}
  \\end{column}
\\end{columns}
\\end{frame}
```

### Block with Figure
```latex
\\begin{block}{Key Findings}
  \\large
  Our analysis reveals significant trends:

  \\vskip2ex
  \\begin{center}
    \\includegraphics[width=0.85\\textwidth]{main_figure.png}
    \\\\[1ex]
    {\\Large\\textbf{Figure 2:} Population decline over time}
  \\end{center}

  \\vskip2ex
  \\begin{itemize}
    \\item \\textbf{Key Finding 1:} Major observation
    \\item \\textbf{Key Finding 2:} Important result
    \\item \\textbf{Key Finding 3:} Critical discovery
  \\end{itemize}
\\end{block}
```

### Colored Alert Blocks
```latex
\\begin{alertblock}{Important}
  \\Large
  This is a critical finding that deserves attention!
\\end{alertblock}

\\vskip2ex

\\begin{exampleblock}{Highlight}
  \\Large
  Key contribution of this research
\\end{exampleblock}
```

## Typography Tips

### Font Sizes
- **Title**: `\\Huge` or `\\LARGE`
- **Section Headers**: `\\LARGE` or `\\Large`
- **Body Text**: `\\large` or `\\Large`
- **Captions**: `\\large` or `\\normalsize`

### Spacing
- Use `\\vskip` for vertical spacing (e.g., `\\vskip2ex`)
- Use `\\hspace` for horizontal spacing
- Add breathing room around blocks

## Common Packages to Include

The poster should include these packages (automatically handled by the MCP server):
- `beamerposter` - Poster functionality
- `graphicx` - Image inclusion
- `amsmath, amssymb` - Math symbols
- `tikz` - Custom graphics (optional)

## Quality Checklist

Before finalizing:
- [ ] Title visible from 3+ meters away
- [ ] Text readable from 2 meters away
- [ ] Logical flow of content
- [ ] High-resolution figures (300 DPI+)
- [ ] Consistent fonts and colors
- [ ] Proper attribution and references
- [ ] Contact information included
- [ ] Institutional branding (if required)

## Output

The skill will:
1. Create a .tex file with poster layout
2. Compile it to a PDF using pdflatex
3. Generate a full-size poster (e.g., A0)
4. Return file locations

Note: For actual printing, save the PDF and send to a professional poster printer.
