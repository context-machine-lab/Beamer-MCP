---
name: data-visualization-slides
description: Create presentation slides with rich data visualizations using LaTeX Beamer, TikZ, pgfplots, and graphicx. Use when the user wants to create slides with charts, graphs, diagrams, flowcharts, or visual data representations.
---

# Data Visualization Slides Generator

Create presentation slides with beautiful data visualizations using LaTeX Beamer with TikZ, pgfplots, and other visualization packages. This skill helps you build slides that effectively communicate data through visual means.

## When to Use

Use this skill when the user requests:
- Slides with charts, graphs, or plots
- Data-driven presentations
- Technical slides with diagrams
- Flowcharts or process visualizations
- Infographic-style slides
- Presentations where visual data communication is key

## Visualization Capabilities

### Built-in LaTeX Visualization Tools

1. **TikZ** - Vector graphics, diagrams, flowcharts
2. **pgfplots** - High-quality plots and charts
3. **Images** - Include external PNG/JPG/PDF figures
4. **Tables** - Professional data tables

## Workflow

1. **Create presentation** with appropriate theme
2. **Add slides with visualizations**:
   - Use `add_frame` for custom TikZ/pgfplots content
   - Use `add_image` for external graphics
   - Use `add_columns` to combine text + visualizations
3. **Compile and verify** visualizations render correctly

## Visualization Templates

### Line Plot with pgfplots

```latex
\\begin{frame}{Sales Growth Over Time}
  \\begin{center}
    \\begin{tikzpicture}
      \\begin{axis}[
        width=0.8\\textwidth,
        height=0.6\\textwidth,
        xlabel={Year},
        ylabel={Revenue (\\$M)},
        legend pos=north west,
        grid=major,
        title={Company Revenue Trend}
      ]
      \\addplot[color=blue,mark=*,thick] coordinates {
        (2019, 10)
        (2020, 15)
        (2021, 22)
        (2022, 28)
        (2023, 35)
        (2024, 42)
      };
      \\addplot[color=red,mark=square*,thick] coordinates {
        (2019, 8)
        (2020, 12)
        (2021, 18)
        (2022, 23)
        (2023, 29)
        (2024, 36)
      };
      \\legend{Product A, Product B}
      \\end{axis}
    \\end{tikzpicture}
  \\end{center}
\\end{frame}
```

### Bar Chart

```latex
\\begin{frame}{Market Share Comparison}
  \\begin{center}
    \\begin{tikzpicture}
      \\begin{axis}[
        ybar,
        width=0.8\\textwidth,
        height=0.6\\textwidth,
        xlabel={Company},
        ylabel={Market Share (\\%)},
        symbolic x coords={CompanyA,CompanyB,CompanyC,CompanyD},
        xtick=data,
        nodes near coords,
        ymin=0,ymax=40
      ]
      \\addplot[fill=blue!60] coordinates {
        (CompanyA,35)
        (CompanyB,28)
        (CompanyC,22)
        (CompanyD,15)
      };
      \\end{axis}
    \\end{tikzpicture}
  \\end{center}
\\end{frame}
```

### Pie Chart

```latex
\\begin{frame}{Budget Allocation}
  \\begin{center}
    \\begin{tikzpicture}[scale=1.5]
      % Define colors
      \\definecolor{color1}{RGB}{51,102,204}
      \\definecolor{color2}{RGB}{220,57,18}
      \\definecolor{color3}{RGB}{255,153,0}
      \\definecolor{color4}{RGB}{16,150,24}

      % Draw pie slices
      \\fill[color1] (0,0) -- (0:1) arc (0:126:1) -- cycle;
      \\fill[color2] (0,0) -- (126:1) arc (126:198:1) -- cycle;
      \\fill[color3] (0,0) -- (198:1) arc (198:306:1) -- cycle;
      \\fill[color4] (0,0) -- (306:1) arc (306:360:1) -- cycle;

      % Add labels
      \\node at (63:1.4) {\\large Research 35\\%};
      \\node at (162:1.4) {\\large Development 20\\%};
      \\node at (252:1.4) {\\large Marketing 30\\%};
      \\node at (333:1.4) {\\large Operations 15\\%};
    \\end{tikzpicture}
  \\end{center}
\\end{frame}
```

### Flowchart/Process Diagram

```latex
\\begin{frame}{Data Processing Pipeline}
  \\begin{center}
    \\begin{tikzpicture}[
      node distance=2cm,
      box/.style={rectangle, draw, fill=blue!20, text width=3cm, text centered, rounded corners, minimum height=1cm},
      arrow/.style={->, >=stealth, thick}
    ]
      % Nodes
      \\node[box] (input) {Data Input};
      \\node[box, below of=input] (process) {Processing};
      \\node[box, below of=process] (analysis) {Analysis};
      \\node[box, below of=analysis] (output) {Output Results};

      % Arrows
      \\draw[arrow] (input) -- (process);
      \\draw[arrow] (process) -- (analysis);
      \\draw[arrow] (analysis) -- (output);
    \\end{tikzpicture}
  \\end{center}
\\end{frame}
```

### Scatter Plot

```latex
\\begin{frame}{Correlation Analysis}
  \\begin{center}
    \\begin{tikzpicture}
      \\begin{axis}[
        width=0.8\\textwidth,
        height=0.6\\textwidth,
        xlabel={Study Hours},
        ylabel={Test Score},
        grid=major,
        title={Study Time vs Performance}
      ]
      \\addplot[only marks, mark=*, mark size=2pt, color=blue] coordinates {
        (2, 65) (3, 70) (4, 75) (4.5, 78) (5, 80)
        (5.5, 82) (6, 85) (6.5, 87) (7, 90) (8, 92)
        (3.5, 72) (5, 79) (6, 84) (7.5, 91) (4, 74)
      };
      \\addplot[domain=2:8, samples=2, color=red, thick, dashed] {10*x + 45};
      \\end{axis}
    \\end{tikzpicture}
  \\end{center}
\\end{frame}
```

### Architecture Diagram

```latex
\\begin{frame}{System Architecture}
  \\begin{center}
    \\begin{tikzpicture}[scale=0.9]
      % Components
      \\node[draw, rectangle, fill=blue!20, minimum width=3cm, minimum height=1.5cm] (frontend) at (0,4) {Frontend\\\\React};
      \\node[draw, rectangle, fill=green!20, minimum width=3cm, minimum height=1.5cm] (backend) at (0,0) {Backend\\\\Node.js};
      \\node[draw, rectangle, fill=orange!20, minimum width=3cm, minimum height=1.5cm] (database) at (5,0) {Database\\\\PostgreSQL};
      \\node[draw, rectangle, fill=red!20, minimum width=3cm, minimum height=1.5cm] (cache) at (5,4) {Cache\\\\Redis};

      % Connections
      \\draw[->, thick] (frontend) -- (backend) node[midway, right] {API};
      \\draw[->, thick] (backend) -- (database) node[midway, above] {Queries};
      \\draw[->, thick] (frontend) -- (cache) node[midway, above] {Fast Access};
      \\draw[->, thick] (backend) -- (cache);
    \\end{tikzpicture}
  \\end{center}
\\end{frame}
```

### Timeline

```latex
\\begin{frame}{Project Timeline}
  \\begin{center}
    \\begin{tikzpicture}[scale=1.2]
      % Timeline axis
      \\draw[thick, ->] (0,0) -- (10,0) node[right] {Time};

      % Events
      \\foreach \\x/\\label/\\date in {1/Planning/Q1, 3/Development/Q2, 6/Testing/Q3, 9/Launch/Q4} {
        \\draw[thick] (\\x,0.1) -- (\\x,-0.1);
        \\node[above] at (\\x,0.1) {\\textbf{\\label}};
        \\node[below] at (\\x,-0.1) {\\date};
      }

      % Milestones
      \\foreach \\x in {1,3,6,9} {
        \\fill[blue] (\\x,0) circle (0.1);
      }
    \\end{tikzpicture}
  \\end{center}
\\end{frame}
```

### Comparison Table with Visual Elements

```latex
\\begin{frame}{Feature Comparison}
  \\begin{center}
    \\begin{tikzpicture}
      % Header
      \\node at (0,3) {\\textbf{Feature}};
      \\node at (3,3) {\\textbf{Plan A}};
      \\node at (6,3) {\\textbf{Plan B}};

      % Row 1
      \\node at (0,2) {Storage};
      \\node at (3,2) {100 GB};
      \\node at (6,2) {1 TB};

      % Row 2
      \\node at (0,1) {Users};
      \\node at (3,1) {5};
      \\node at (6,1) {Unlimited};

      % Row 3
      \\node at (0,0) {Support};
      \\node at (3,0) {Email};
      \\node at (6,0) {24/7 Phone};

      % Visual indicators (checkmarks)
      \\node[color=green, scale=2] at (3,-1) {\\checkmark};
      \\node[color=green, scale=2] at (6,-1) {\\checkmark\\checkmark};

      % Grid lines
      \\draw[gray, thin] (-1.5,2.5) -- (7.5,2.5);
      \\draw[gray, thin] (-1.5,1.5) -- (7.5,1.5);
      \\draw[gray, thin] (-1.5,0.5) -- (7.5,0.5);
    \\end{tikzpicture}
  \\end{center}
\\end{frame}
```

### Gantt Chart

```latex
\\begin{frame}{Project Schedule}
  \\begin{center}
    \\begin{tikzpicture}[x=0.5cm, y=0.8cm]
      % Tasks
      \\node[anchor=east] at (-0.5,4) {Task 1};
      \\node[anchor=east] at (-0.5,3) {Task 2};
      \\node[anchor=east] at (-0.5,2) {Task 3};
      \\node[anchor=east] at (-0.5,1) {Task 4};

      % Time axis
      \\foreach \\x in {1,...,12} {
        \\node at (\\x,5) {\\x};
      }
      \\node at (6.5,5.5) {Month};

      % Bars
      \\fill[blue!60] (1,3.7) rectangle (4,4.3);
      \\fill[green!60] (3,2.7) rectangle (7,3.3);
      \\fill[orange!60] (5,1.7) rectangle (9,2.3);
      \\fill[red!60] (8,0.7) rectangle (11,1.3);

      % Grid
      \\draw[gray, very thin] (0,0) grid (12,5);
    \\end{tikzpicture}
  \\end{center}
\\end{frame}
```

### Network Diagram

```latex
\\begin{frame}{Network Topology}
  \\begin{center}
    \\begin{tikzpicture}
      % Central node
      \\node[circle, draw, fill=yellow!30, minimum size=1.5cm] (center) at (0,0) {Router};

      % Surrounding nodes
      \\node[circle, draw, fill=blue!30] (n1) at (3,0) {PC1};
      \\node[circle, draw, fill=blue!30] (n2) at (2,2) {PC2};
      \\node[circle, draw, fill=blue!30] (n3) at (-2,2) {PC3};
      \\node[circle, draw, fill=blue!30] (n4) at (-3,0) {PC4};
      \\node[circle, draw, fill=green!30] (server) at (0,-2.5) {Server};

      % Connections
      \\draw[thick] (center) -- (n1);
      \\draw[thick] (center) -- (n2);
      \\draw[thick] (center) -- (n3);
      \\draw[thick] (center) -- (n4);
      \\draw[thick, red] (center) -- (server);
    \\end{tikzpicture}
  \\end{center}
\\end{frame}
```

## Best Practices

### Visualization Design
1. **Keep it simple** - One main message per visualization
2. **Use color purposefully** - Highlight important data
3. **Label clearly** - All axes, legends, and data points
4. **Choose appropriate scales** - Start y-axis at 0 for bar charts
5. **Consistent styling** - Use same colors/fonts throughout

### Data Presentation
1. **Show the data** - Don't hide it behind 3D effects
2. **Minimize chart junk** - Remove unnecessary elements
3. **Use appropriate chart types**:
   - Line: Trends over time
   - Bar: Comparisons between categories
   - Pie: Parts of a whole (use sparingly)
   - Scatter: Correlations
   - Flow: Processes and workflows

### Technical Tips
1. **TikZ compilation** - May take longer, be patient
2. **External graphics** - Ensure paths are correct
3. **Resolution** - Use vector formats (PDF/SVG) when possible
4. **Color blindness** - Avoid red-green combinations only

## Required Packages

Add to preamble (handled by MCP server):
```latex
\\usepackage{tikz}
\\usepackage{pgfplots}
\\usetikzlibrary{shapes,arrows,positioning,patterns}
\\pgfplotsset{compat=1.18}
```

## Example Usage

```
User: Create a presentation about our quarterly sales with charts

Steps:
1. create_presentation with appropriate theme
2. add_section "Q1-Q4 Performance"
3. add_frame with pgfplots line chart showing trends
4. add_frame with bar chart comparing products
5. add_columns with text + visualization
6. save and compile
```

## Troubleshooting

### Common Issues
- **TikZ errors**: Check syntax, closing braces
- **Missing packages**: Ensure full TeX Live installation
- **Compilation slow**: TikZ graphics take time
- **Positioning issues**: Adjust scale and coordinates

## Output

The skill creates visually rich presentations with:
- Professional data visualizations
- Consistent styling and theming
- Publication-quality graphics
- Interactive compilation workflow
