# CLAUDE.md - AI Assistant Guide for ATIS Project

> **Last Updated**: 2026-01-15
> **Status**: New Repository - Awaiting Initial Content

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Repository Status](#repository-status)
3. [Codebase Structure](#codebase-structure)
4. [Development Workflow](#development-workflow)
5. [Key Conventions](#key-conventions)
6. [Testing Strategy](#testing-strategy)
7. [Common Tasks](#common-tasks)
8. [Dependencies & Configuration](#dependencies--configuration)
9. [Deployment](#deployment)
10. [AI Assistant Guidelines](#ai-assistant-guidelines)

---

## 🎯 Project Overview

**Repository**: ATIS
**Owner**: dpereira-ship-it
**Current Branch**: `claude/claude-md-mkf89bsc47aq77do-2l8XO`

### Purpose
*To be documented once project scope is defined*

### Tech Stack
*To be documented based on initial implementation*

### Key Features
*To be documented as features are developed*

---

## 📊 Repository Status

**Current State**: Empty repository - no source files yet

**Git Configuration**:
- Remote: `http://local_proxy@127.0.0.1:38289/git/dpereira-ship-it/ATIS`
- Branch: `claude/claude-md-mkf89bsc47aq77do-2l8XO`
- Commits: 0

---

## 📁 Codebase Structure

*To be documented once directory structure is established*

### Recommended Structure (Template)

```
ATIS/
├── src/                    # Source code
│   ├── core/              # Core business logic
│   ├── utils/             # Utility functions
│   ├── api/               # API endpoints/clients
│   └── models/            # Data models
├── tests/                 # Test files
│   ├── unit/             # Unit tests
│   └── integration/      # Integration tests
├── docs/                  # Documentation
├── config/                # Configuration files
├── scripts/               # Build/deployment scripts
├── .github/               # GitHub workflows (if applicable)
├── README.md              # Project README
├── CLAUDE.md              # This file
└── [config files]         # package.json, requirements.txt, etc.
```

### Key Directories
*To be documented as structure evolves*

---

## 🔄 Development Workflow

### Branch Strategy

**Feature Branches**: Follow the pattern `claude/claude-md-<session-id>`
**Main Branch**: *To be determined*

### Git Workflow

1. **Create Branch**: `git checkout -b claude/feature-name-<session-id>`
2. **Make Changes**: Implement features/fixes
3. **Commit**: Use descriptive commit messages
4. **Push**: `git push -u origin <branch-name>`
5. **Pull Request**: Create PR when ready for review

### Commit Message Convention

*To be established - suggested format:*

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types**: feat, fix, docs, style, refactor, test, chore

**Example**:
```
feat(auth): add user authentication module

- Implement JWT token generation
- Add login/logout endpoints
- Create auth middleware

Closes #123
```

---

## 🎨 Key Conventions

### Code Style

*To be documented based on project language/framework*

**General Principles**:
- Write clear, self-documenting code
- Follow language-specific style guides
- Use meaningful variable and function names
- Keep functions small and focused
- Comment complex logic, not obvious code

### Naming Conventions

*To be established based on tech stack*

**Suggested**:
- **Variables**: camelCase or snake_case
- **Constants**: UPPER_SNAKE_CASE
- **Classes**: PascalCase
- **Files**: kebab-case or snake_case
- **Functions**: descriptive verbs (e.g., `getUserById`, `calculateTotal`)

### File Organization

*To be defined as project grows*

---

## 🧪 Testing Strategy

### Test Structure

*To be documented once testing framework is chosen*

### Running Tests

```bash
# To be added once test commands are established
```

### Coverage Goals

*To be defined (suggested: minimum 80% coverage for critical paths)*

---

## ⚙️ Common Tasks

### Setup Development Environment

```bash
# Clone repository
git clone <repository-url>
cd ATIS

# Install dependencies
# [To be added]

# Run application
# [To be added]
```

### Building the Project

```bash
# [To be added]
```

### Running the Application

```bash
# [To be added]
```

### Debugging

*To be documented with debugging best practices*

---

## 📦 Dependencies & Configuration

### Main Dependencies

*To be listed once dependencies are added*

### Configuration Files

*To be documented as configuration is added*

### Environment Variables

*To be listed if environment variables are used*

**Example Format**:
```
DATABASE_URL=<database-connection-string>
API_KEY=<api-key>
PORT=<port-number>
```

---

## 🚀 Deployment

### Prerequisites

*To be documented*

### Deployment Process

*To be documented once deployment strategy is established*

### Environment-Specific Configuration

*To be added for dev/staging/production environments*

---

## 🤖 AI Assistant Guidelines

### When Working on This Repository

#### 1. **Always Read Before Modifying**
- Never propose changes to code you haven't read
- Understand existing patterns before adding new code
- Check this CLAUDE.md file first for project-specific conventions

#### 2. **Code Quality Standards**
- Follow established conventions in this document
- Maintain consistency with existing code style
- Avoid over-engineering - implement only what's requested
- Don't add unnecessary abstractions or features

#### 3. **Security Considerations**
- Be vigilant about security vulnerabilities:
  - Command injection
  - SQL injection
  - XSS (Cross-Site Scripting)
  - Insecure authentication/authorization
  - Exposed secrets or credentials
- Never commit sensitive data (.env files, API keys, credentials)

#### 4. **Testing Requirements**
- Write tests for new functionality
- Ensure existing tests pass before committing
- Update tests when modifying existing code

#### 5. **Documentation**
- Update relevant documentation when making changes
- Keep CLAUDE.md synchronized with codebase evolution
- Document complex logic and non-obvious decisions
- Update API documentation if endpoints change

#### 6. **Git Practices**
- Work on designated feature branches
- Write clear, descriptive commit messages
- Keep commits atomic and focused
- Push to correct branch: `claude/claude-md-<session-id>`
- Use `git push -u origin <branch-name>` for pushing

#### 7. **Before Committing**
- Run tests
- Check for linting errors
- Verify no debug code remains
- Ensure no sensitive data is included
- Review git diff to confirm changes

#### 8. **Communication**
- Ask clarifying questions when requirements are unclear
- Explain significant architectural decisions
- Highlight potential issues or trade-offs
- Provide context for non-obvious implementations

### Project-Specific Considerations

*To be added as project-specific patterns and requirements emerge*

### Common Pitfalls to Avoid

*To be documented based on project experience*

---

## 📝 Maintenance Notes

### Version History

- **2026-01-15**: Initial CLAUDE.md created for empty repository
- *Future updates to be logged here*

### TODO: Documentation Updates Needed

- [ ] Add project purpose and scope
- [ ] Document tech stack and dependencies
- [ ] Define directory structure
- [ ] Establish coding conventions
- [ ] Set up testing framework and guidelines
- [ ] Add build and deployment instructions
- [ ] Document API endpoints (if applicable)
- [ ] Add troubleshooting guide
- [ ] Include performance considerations
- [ ] Add security best practices specific to the project

---

## 🔗 Additional Resources

### Related Documentation
*Links to be added as documentation grows*

### External References
*Relevant external documentation, APIs, frameworks*

### Team Contacts
*Team members or maintainers to contact for specific areas*

---

**Note to Future AI Assistants**: This repository is in its initial stages. As you work on this project, please update this CLAUDE.md file to reflect:
- Actual directory structure
- Established patterns and conventions
- Specific technologies and frameworks used
- Known issues or gotchas
- Project-specific best practices

Keep this document as a living guide that evolves with the codebase.
