---
name: academic-paper
description: Create academic paper presentations and research reports using LaTeX Beamer with article-style layouts. Use when the user wants to create research paper presentations, literature reviews, or academic reports with structured content including abstracts, methods, results, and references.
---

# Academic Paper Presentation Generator

Create academic paper presentations using Beamer with a focus on scholarly content structure. This skill helps you build professional research presentations that follow academic conventions and effectively communicate research findings.

## When to Use

Use this skill when the user requests:
- Research paper presentations
- Thesis defense slides
- Literature review presentations
- Academic conference talks
- Journal club presentations
- Grant proposal presentations
- Research progress reports

## Academic Structure

### Standard Research Paper Format

1. **Title Slide** - Title, authors, affiliations
2. **Introduction** - Background, motivation, research question
3. **Literature Review** - Related work, theoretical framework
4. **Research Question/Hypothesis** - Clear statement of objectives
5. **Methodology** - Experimental design, data collection
6. **Results** - Findings with figures/tables
7. **Discussion** - Interpretation, implications
8. **Conclusions** - Summary, contributions, future work
9. **References** - Citations and bibliography

## Recommended Themes

For academic presentations, use professional, minimal themes:
- **Madrid** - Classic academic look
- **Berlin** - Clean and structured
- **Copenhagen** - Simple and elegant
- **default** - Traditional academic style

Avoid flashy color themes; stick with:
- **default** - Black/white/grey
- **seahorse** - Professional blue-grey
- **dove** - Minimal grey tones

## Workflow

1. **Create presentation** with academic theme
2. **Build sections** following research paper structure
3. **Add content** with emphasis on:
   - Clear hypotheses
   - Rigorous methodology
   - Data-driven results
   - Critical discussion
4. **Include visualizations** of data and findings
5. **Add references** slide

## Template Examples

### Title Slide

```latex
% Automatically created by create_presentation
% Customize with institution logo:
\\begin{frame}[plain]
  \\titlepage
  \\begin{center}
    % Optional logo
    % \\includegraphics[width=0.2\\textwidth]{university_logo.png}
  \\end{center}
\\end{frame}
```

### Introduction with Motivation

```latex
\\begin{frame}{Introduction: Background}
  \\begin{block}{Research Context}
    Current understanding of the problem domain
  \\end{block}

  \\vskip1ex

  \\begin{itemize}
    \\item \\textbf{Problem:} Clear statement of the research problem
    \\item \\textbf{Gap:} What is missing in current knowledge
    \\item \\textbf{Importance:} Why this research matters
  \\end{itemize}

  \\vskip2ex

  \\begin{alertblock}{Research Question}
    How does X affect Y under conditions Z?
  \\end{alertblock}
\\end{frame}
```

### Literature Review

```latex
\\begin{frame}{Related Work}
  \\begin{columns}[t]
    \\begin{column}{0.48\\textwidth}
      \\textbf{Theoretical Approaches}
      \\begin{itemize}
        \\item Smith et al. (2020): Theory A
        \\item Jones \\& Lee (2021): Framework B
        \\item Brown (2022): Model C
      \\end{itemize}
    \\end{column}

    \\begin{column}{0.48\\textwidth}
      \\textbf{Empirical Studies}
      \\begin{itemize}
        \\item Wilson et al. (2019): Study 1
        \\item Taylor (2021): Experiment 2
        \\item Davis et al. (2023): Meta-analysis
      \\end{itemize}
    \\end{column}
  \\end{columns}

  \\vskip2ex

  \\begin{exampleblock}{Research Gap}
    Previous work has not examined [specific aspect] leading to our investigation.
  \\end{exampleblock}
\\end{frame}
```

### Hypothesis Slide

```latex
\\begin{frame}{Research Hypotheses}
  \\Large
  \\begin{enumerate}
    \\item[\\textbf{H1:}] Increasing X will positively affect Y
      \\\\[1ex]
      {\\normalsize \\textit{Rationale:} Based on Theory A...}

    \\vskip2ex

    \\item[\\textbf{H2:}] The effect of X on Y will be moderated by Z
      \\\\[1ex]
      {\\normalsize \\textit{Rationale:} Previous research suggests...}

    \\vskip2ex

    \\item[\\textbf{H3:}] Condition A will show stronger effects than Condition B
      \\\\[1ex]
      {\\normalsize \\textit{Rationale:} We expect differences due to...}
  \\end{enumerate}
\\end{frame}
```

### Methodology

```latex
\\begin{frame}{Methodology}
  \\begin{block}{Research Design}
    \\textbf{Type:} Experimental / Observational / Mixed-methods
    \\\\
    \\textbf{Duration:} [Time period]
  \\end{block}

  \\begin{columns}[t]
    \\begin{column}{0.48\\textwidth}
      \\textbf{Participants}
      \\begin{itemize}
        \\item N = 250
        \\item Age: M=34.2, SD=8.1
        \\item Gender: 52\\% F, 48\\% M
        \\item Recruitment: Online panel
      \\end{itemize}
    \\end{column}

    \\begin{column}{0.48\\textwidth}
      \\textbf{Procedure}
      \\begin{enumerate}
        \\item Pre-test assessment
        \\item Intervention (4 weeks)
        \\item Post-test measurement
        \\item Follow-up (3 months)
      \\end{enumerate}
    \\end{column}
  \\end{columns}
\\end{frame}
```

### Measures and Variables

```latex
\\begin{frame}{Measures}
  \\small
  \\begin{table}
    \\centering
    \\begin{tabular}{lll}
      \\hline
      \\textbf{Variable} & \\textbf{Instrument} & \\textbf{Reliability} \\\\
      \\hline
      Dependent Variable & Scale XYZ (7-point) & $\\alpha$ = .89 \\\\
      Independent Variable & Experimental manipulation & -- \\\\
      Moderator & Questionnaire ABC & $\\alpha$ = .92 \\\\
      Control: Age & Self-report & -- \\\\
      Control: Experience & Years in field & -- \\\\
      \\hline
    \\end{tabular}
  \\end{table}

  \\vskip2ex

  \\begin{itemize}
    \\item All scales validated in prior research
    \\item Pilot tested with n=50
    \\item High internal consistency achieved
  \\end{itemize}
\\end{frame}
```

### Results with Statistics

```latex
\\begin{frame}{Results: Descriptive Statistics}
  \\begin{table}
    \\centering
    \\caption{Means, Standard Deviations, and Correlations}
    \\small
    \\begin{tabular}{lcccccc}
      \\hline
      \\textbf{Variable} & \\textbf{M} & \\textbf{SD} & \\textbf{1} & \\textbf{2} & \\textbf{3} \\\\
      \\hline
      1. Variable A & 4.23 & 1.12 & -- & & \\\\
      2. Variable B & 3.87 & 0.98 & .45** & -- & \\\\
      3. Variable C & 5.01 & 1.34 & .32** & .28* & -- \\\\
      \\hline
    \\end{tabular}
    \\\\[1ex]
    {\\tiny *p < .05, **p < .01}
  \\end{table}
\\end{frame}
```

### Results with Visualization

```latex
\\begin{frame}{Results: Main Effect}
  \\begin{columns}
    \\begin{column}{0.48\\textwidth}
      \\textbf{Statistical Test}
      \\begin{itemize}
        \\item One-way ANOVA
        \\item F(2, 247) = 15.32
        \\item p < .001
        \\item $\\eta^2$ = .11
      \\end{itemize}

      \\vskip2ex

      \\begin{alertblock}{Conclusion}
        Significant effect found
      \\end{alertblock}
    \\end{column}

    \\begin{column}{0.48\\textwidth}
      \\begin{center}
        \\includegraphics[width=\\textwidth]{results_plot.png}
        \\\\[1ex]
        {\\small \\textbf{Figure 1:} Group differences\\\\Error bars: 95\\% CI}
      \\end{center}
    \\end{column}
  \\end{columns}
\\end{frame}
```

### Hypothesis Testing Summary

```latex
\\begin{frame}{Hypothesis Testing Results}
  \\begin{table}
    \\centering
    \\begin{tabular}{lcl}
      \\hline
      \\textbf{Hypothesis} & \\textbf{Result} & \\textbf{Evidence} \\\\
      \\hline
      H1: X $\\rightarrow$ Y & \\textcolor{green}{\\checkmark} Supported & $\\beta$ = .34, p < .001 \\\\
      H2: Moderation by Z & \\textcolor{green}{\\checkmark} Supported & $\\Delta R^2$ = .08, p < .01 \\\\
      H3: Group difference & \\textcolor{red}{\\texttimes} Not supported & F = 2.14, p = .12 \\\\
      \\hline
    \\end{tabular}
  \\end{table}

  \\vskip2ex

  \\begin{block}{Summary}
    Strong support for main hypotheses; unexpected null finding for H3
  \\end{block}
\\end{frame}
```

### Discussion

```latex
\\begin{frame}{Discussion}
  \\begin{block}{Key Findings}
    \\begin{enumerate}
      \\item Finding 1: Interpretation and significance
      \\item Finding 2: Connection to theory
      \\item Finding 3: Practical implications
    \\end{enumerate}
  \\end{block}

  \\vskip1ex

  \\begin{columns}[t]
    \\begin{column}{0.48\\textwidth}
      \\textbf{Theoretical Contributions}
      \\begin{itemize}
        \\item Extends Theory X
        \\item Challenges assumption Y
        \\item New mechanism Z
      \\end{itemize}
    \\end{column}

    \\begin{column}{0.48\\textwidth}
      \\textbf{Practical Implications}
      \\begin{itemize}
        \\item For practitioners: ...
        \\item For policy makers: ...
        \\item For organizations: ...
      \\end{itemize}
    \\end{column}
  \\end{columns}
\\end{frame}
```

### Limitations

```latex
\\begin{frame}{Limitations \\& Future Research}
  \\begin{alertblock}{Study Limitations}
    \\begin{itemize}
      \\item Cross-sectional design limits causal inference
      \\item Self-report measures may introduce bias
      \\item Sample limited to [specific population]
      \\item Generalizability requires further testing
    \\end{itemize}
  \\end{alertblock}

  \\vskip2ex

  \\begin{exampleblock}{Future Directions}
    \\begin{enumerate}
      \\item Longitudinal study to establish causality
      \\item Experimental manipulation to test mechanisms
      \\item Cross-cultural replication
      \\item Alternative measurement approaches
    \\end{enumerate}
  \\end{exampleblock}
\\end{frame}
```

### Conclusions

```latex
\\begin{frame}{Conclusions}
  \\Large

  \\begin{enumerate}
    \\item \\textbf{Main Contribution:} [Key finding]
      \\\\[1ex]
      {\\normalsize Provides new evidence for...}

    \\vskip2ex

    \\item \\textbf{Theoretical Advance:} [Conceptual insight]
      \\\\[1ex]
      {\\normalsize Resolves debate between...}

    \\vskip2ex

    \\item \\textbf{Practical Impact:} [Application]
      \\\\[1ex]
      {\\normalsize Can be used to improve...}
  \\end{enumerate}

  \\vskip3ex

  \\begin{center}
    \\Large \\textbf{Thank You!}
    \\\\[1ex]
    \\normalsize Questions and Discussion
  \\end{center}
\\end{frame}
```

### References

```latex
\\begin{frame}[allowframebreaks]{References}
  \\scriptsize
  \\begin{thebibliography}{99}
    \\bibitem{smith2020}
    Smith, J., \\& Johnson, K. (2020).
    \\textit{Title of the paper}.
    Journal Name, 15(3), 234-256.

    \\bibitem{jones2021}
    Jones, A., Lee, B., \\& Wilson, C. (2021).
    \\textit{Another important study}.
    Academic Publisher.

    \\bibitem{brown2022}
    Brown, D. (2022).
    Research methodology in social sciences.
    \\textit{Methods Journal}, 8(2), 112-134.

    % More references...
  \\end{thebibliography}

  \\framebreak

  % Continuation if needed
  \\begin{thebibliography}{99}
    \\setcounter{enumiv}{3}

    \\bibitem{taylor2021}
    Taylor, E. (2021).
    Meta-analytic review of effects.
    \\textit{Review Journal}, 45(1), 78-95.

    % More references...
  \\end{thebibliography}
\\end{frame}
```

## Academic Best Practices

### Content Guidelines
1. **Clear structure** - Follow standard research format
2. **Rigorous methodology** - Detail experimental design
3. **Evidence-based** - Support claims with data
4. **Balanced discussion** - Address limitations
5. **Proper citations** - Credit all sources

### Visual Guidelines
1. **Professional appearance** - Conservative themes
2. **Readable fonts** - Large enough for audience
3. **Data visualization** - Clear, labeled figures
4. **Statistical notation** - Proper formatting (italics for statistics)
5. **Consistent formatting** - Uniform style throughout

### Presentation Tips
1. **Time management** - Plan ~1 minute per slide
2. **Key messages** - Highlight main findings
3. **Anticipate questions** - Prepare backup slides
4. **Practice delivery** - Rehearse transitions
5. **Engage audience** - Eye contact, clear speech

## Statistical Notation

Use proper formatting for statistics:
- Italicize: *M*, *SD*, *F*, *t*, *r*, *p*, *n*, *β*
- Greek letters: `$\\alpha$`, `$\\beta$`, `$\\eta^2$`
- Formatting: *F*(2, 247) = 15.32, *p* < .001

```latex
$M = 4.23$, $SD = 1.12$
$F(2, 247) = 15.32$, $p < .001$, $\\eta^2 = .11$
$\\beta = .34$, $t(248) = 5.67$, $p < .001$
```

## Example Usage

```
User: Create a thesis defense presentation about my psychology research

Steps:
1. create_presentation
   - theme: "Madrid"
   - colorTheme: "default"

2. add_section "Introduction"
3. add_frame - introduction with background
4. add_frame - research questions

5. add_section "Methodology"
6. add_frame - participants and design
7. add_frame - measures and procedure

8. add_section "Results"
9. add_frame - descriptive statistics
10. add_image - results visualization
11. add_frame - hypothesis testing

12. add_section "Discussion"
13. add_frame - interpretation
14. add_frame - limitations

15. add_frame - conclusions
16. add_frame - references

17. save_document and compile_latex
```

## Output Quality

Ensure your academic presentation:
- ✓ Follows scholarly conventions
- ✓ Presents clear research narrative
- ✓ Includes proper statistical reporting
- ✓ Has professional visual design
- ✓ Contains complete references
- ✓ Addresses limitations honestly
- ✓ Connects to broader literature

## Additional Resources

Consider including:
- Appendix slides with extra analyses
- Backup slides for anticipated questions
- Supplementary materials references
- Contact information for follow-up
- Acknowledgments (funding, collaborators)
