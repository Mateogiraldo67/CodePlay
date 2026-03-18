# GHTFramework AI Skills Package

🤖 **AI Skills for Enterprise GHTFramework Development**

This package contains specialized skills for AI coding agents to generate enterprise-grade interfaces using the GHTFramework component library.

## Skills in This Package

### 🎯 `ght-framework-generator`
Enterprise HTML generator with comprehensive validation for GHTFramework components.

### 🎨 `ght-ui-advisor`
Expert UI/UX advisory providing design guidance and best practices.

## Installation

From the UI-UX monorepo root:

```bash
# Install all skills from this package
npx skills add https://github.com/GHTCorp/UI-UX

# Install specific skill
npx skills add https://github.com/GHTCorp/UI-UX --skill ght-framework-generator

# For local development
npx skills add ./
```

## Package Structure

```
packages/ght-skills/
├── skills/
│   ├── ght-framework-generator/
│   │   └── SKILL.md
│   └── ght-ui-advisor/
│       └── SKILL.md
├── package.json
└── README.md
```

## Dependencies

This skills package depends on:
- `packages/ght-framework/` - The core framework
- `packages/ght-docs/` - Component documentation
- `docs/components/` - Main documentation

## Development

To test skills locally:

```bash
# From this package directory
npx skills add ./ --list

# Validate skills work
npx skills add ./ --skill ght-framework-generator
```

## Integration with Monorepo

The skills automatically reference documentation from:
- `../../docs/components/` - Main component docs
- `../ght-docs/` - Package-level docs
- `../ght-framework/` - Framework source

---

Part of the GHTCorp UI-UX monorepo ecosystem.