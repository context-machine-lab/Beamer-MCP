# Poster Example

This example shows how to create a research poster using beamerposter.

## Steps:

1. **Create Poster**
```json
{
  "id": "research-poster",
  "title": "Novel Approach to Deep Learning",
  "author": "Jane Smith, John Doe",
  "institute": "Research Institute",
  "size": "a0paper",
  "orientation": "portrait"
}
```

2. **Add Custom Frame with Columns**
```json
{
  "id": "research-poster",
  "content": "\\begin{frame}[t]\n\\begin{columns}[t]\n\\begin{column}{.48\\textwidth}\n  \\begin{block}{Introduction}\n    Our research focuses on...\n  \\end{block}\n  \n  \\begin{block}{Methods}\n    We employed the following techniques:\n    \\begin{itemize}\n      \\item Deep neural networks\n      \\item Transfer learning\n      \\item Data augmentation\n    \\end{itemize}\n  \\end{block}\n\\end{column}\n\n\\begin{column}{.48\\textwidth}\n  \\begin{block}{Results}\n    Our experiments showed...\n  \\end{block}\n  \n  \\begin{block}{Conclusion}\n    In conclusion, we demonstrated...\n  \\end{block}\n\\end{column}\n\\end{columns}\n\\end{frame}"
}
```

3. **Save and Compile**
```json
{
  "id": "research-poster",
  "filename": "research-poster"
}
```
