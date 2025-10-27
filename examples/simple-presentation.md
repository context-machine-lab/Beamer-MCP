# Simple Presentation Example

This example shows how to create a basic Beamer presentation using the MCP server.

## Steps:

1. **Create Presentation**
```json
{
  "id": "my-presentation",
  "title": "Introduction to Machine Learning",
  "author": "John Doe",
  "date": "October 2025",
  "institute": "University of Technology",
  "theme": "Madrid",
  "colorTheme": "beaver"
}
```

2. **Add Title Slide**
The title slide is automatically created.

3. **Add Section**
```json
{
  "id": "my-presentation",
  "title": "Background"
}
```

4. **Add Slide with Content**
```json
{
  "id": "my-presentation",
  "title": "What is Machine Learning?",
  "content": "\\begin{itemize}\n  \\item Learning from data\n  \\item Making predictions\n  \\item Improving with experience\n\\end{itemize}"
}
```

5. **Add Slide with Columns**
```json
{
  "id": "my-presentation",
  "title": "Supervised vs Unsupervised",
  "columns": [
    {
      "width": "0.48\\textwidth",
      "content": "\\textbf{Supervised Learning}\n\\begin{itemize}\n  \\item Labeled data\n  \\item Classification\n  \\item Regression\n\\end{itemize}"
    },
    {
      "width": "0.48\\textwidth",
      "content": "\\textbf{Unsupervised Learning}\n\\begin{itemize}\n  \\item Unlabeled data\n  \\item Clustering\n  \\item Dimensionality reduction\n\\end{itemize}"
    }
  ]
}
```

6. **Save and Compile**
```json
{
  "id": "my-presentation",
  "filename": "ml-presentation"
}
```
