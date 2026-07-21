# Contributing to this Portfolio

Thank you for your interest in contributing! This is a personal portfolio repository, so while open-source collaboration isn't the primary goal, suggestions, bug reports, and optimizations are always welcome.

## Submitting an Issue
If you spot a bug (e.g., a responsive design flaw, an accessibility issue, or a broken link), please feel free to open an Issue. 
- Provide a clear title and description.
- Include browser/OS information if it's a visual bug.

## Pull Requests
If you'd like to submit a PR to improve the architecture or fix a bug:
1. Fork the repository.
2. Create a feature branch (`git checkout -b fix/accessibility-issue`).
3. Commit your changes utilizing semantic commit messages (e.g., `fix: resolve contrast issue in footer`).
4. Ensure the build passes (`npm run build`).
5. Open a Pull Request with a clear description of the problem and your solution.

## Code Style
- **TypeScript:** Strict typing is enforced. Avoid `any`.
- **Formatting:** Ensure your code matches the existing formatting conventions (Prettier is recommended).
- **Tailwind CSS:** Rely on the design tokens and variables defined in `tailwind.config.ts` rather than hardcoding random hex values.

Thank you!
