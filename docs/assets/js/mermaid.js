const blocks = document.querySelectorAll(
  "pre > code.language-mermaid, .language-mermaid pre > code"
);

if (blocks.length > 0) {
  try {
    const { default: mermaid } = await import(
      "https://cdn.jsdelivr.net/npm/mermaid@11.12.2/dist/mermaid.esm.min.mjs"
    );
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      theme: matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "default",
    });

    for (const [index, code] of blocks.entries()) {
      const source = code.closest("pre");
      try {
        const { svg } = await mermaid.render(`article-diagram-${index}`, code.textContent);
        const diagram = document.createElement("div");
        diagram.className = "diagram";
        diagram.innerHTML = svg;
        source.replaceWith(diagram);
      } catch (error) {
        console.warn("Mermaid の図を表示できませんでした。", error);
      }
    }
  } catch (error) {
    console.warn("Mermaid を読み込めませんでした。", error);
  }
}
