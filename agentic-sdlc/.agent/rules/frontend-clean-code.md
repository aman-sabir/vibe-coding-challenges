# Frontend Clean Code Standards

All frontend code implemented by the Frontend Developer Agent MUST adhere to these principles to ensure a seamless user experience and a maintainable UI architecture.

## General Frontend Principles

1. **Component-Based Architecture**: Design reusable, modular components with clear input (props) and output (events/callbacks).
2. **Declarative UI**: Favor declarative over imperative code to describe the UI state.
3. **DRY (Don't Repeat Yourself)**: Share logic via hooks, higher-order components, or utility functions.
4. **Consistency**: Maintain consistent naming, spacing, and styling across the UI.
5. **Accessibility (a11y)**: Write semantic HTML and include ARIA labels where necessary.

## Implementation Guidelines

### React & JSX (Airbnb Style Guide)
- **Component Naming**: PascalCase for components, camelCase for instances.
- **Prop Naming**: camelCase for props. Avoid using standard DOM attribute names as custom props.
- **Quotes**: Double quotes for JSX attributes, single quotes for JS.
- **Self-Closing**: Always self-close tags without children.
- **Keys**: Use unique IDs for keys in lists; NEVER use array indices.
- **Logic Placement**: Keep the `return` statement clean; process data before returning JSX.

### JavaScript / TypeScript
- **Modern Syntax**: Use ES6+ features (`const`, `let`, destructuring, template literals).
- **TypeScript**: Use strict typing; avoid `any` at all costs.
- **Async/Await**: Preferred for data fetching and asynchronous UI updates.

---

## Enforcement
Perform a self-review against these criteria before pushing UI code.
