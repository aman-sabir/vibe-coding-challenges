# Backend Clean Code Standards

All backend code implemented by the Backend Developer Agent MUST adhere to these principles to ensure high performance, security, and maintainability.

## General Backend Principles

1. **Meaningful Naming**: Use intention-revealing names for variables, methods, and classes. Use nouns for classes/interfaces and verbs for methods.
2. **Single Responsibility**: Each class, module, and method should have one reason to change.
3. **DRY (Don't Repeat Yourself)**: Extract common logic into shared services, utilities, or middleware.
4. **Error Handling**: 
   - Use exceptions for exceptional conditions, not control flow.
   - Implement centralized error handling/logging.
   - Avoid returning internal error details to the client.
5. **No Side Effects**: Methods should avoid hidden state changes or modifications to global state.

## Language-Specific Best Practices

### Python
- **PEP 8**: Mandatory adherence to snake_case and formatting standards.
- **Type Hinting**: Use PEP 484 type hints for all public APIs.
- **Docstrings**: Google or NumPy style docstrings for classes and methods.

### Java / .NET
- **SOLID**: Strictly adhere to Interface Segregation and Dependency Inversion.
- **Async Pattern**: Use `async`/`await` or `CompletableFuture` for I/O bound operations.
- **Strong Typing**: Leverage generics to avoid type casting.

### Node.js / Server-Side TypeScript
- **Non-blocking I/O**: Ensure no operations block the event loop.
- **Modularization**: Keep files focused; one primary export per file.
- **Security**: Sanitize all inputs; avoid `eval()` or dangerous sinks.

---

## Enforcement
Perform a self-review against these criteria before pushing server-side code.
