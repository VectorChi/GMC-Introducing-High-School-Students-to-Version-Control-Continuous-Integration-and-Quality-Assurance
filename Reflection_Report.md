# Reflection Report (Model Answer, ~260 words)

*Share this with students as an example of the tone, depth, and length expected — not as text to copy.*

Git was the steepest part of the learning curve. Commands like `add`, `commit`, and `push` made sense quickly, but branching felt abstract until we actually diverged and had to merge back. The first real merge conflict was the turning point: seeing the `<<<<<<<` and `>>>>>>>` markers in a file we'd both edited made the abstract idea of "parallel history" concrete, and resolving it as a pair taught more about how Git actually works than any explanation could have. CI setup was more mechanical — the hardest part was debugging a YAML indentation error that silently skipped a step, which was a good early lesson that configuration is code too.

The CI pipeline changed how we worked almost immediately. Instead of discovering a broken test days later, or on someone else's machine, every push got checked automatically within a couple of minutes. That shrank the gap between introducing a bug and finding it, and it made pull requests trustworthy — a green check meant a reviewer could focus on design and logic instead of first verifying the code even ran.

Version control and QA together changed how we treated our own code. Writing a test before merging forced us to think about edge cases (empty input, missing items) that we'd have otherwise skipped. Peer review on pull requests caught naming and validation issues neither author noticed alone, and having a linter enforce style automatically removed a whole category of "nitpick" comments from reviews, leaving reviewers free to focus on substance. By the end, the repository's commit history was a readable record of how the project actually grew.
